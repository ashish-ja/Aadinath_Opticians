import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  DEMO_USER,
  SESSION_COOKIE_NAME,
  signToken,
  verifyPassword,
  verifyToken,
} from "@/lib/auth";
import { isValidEmail } from "@/lib/validation";

const REGISTERED_COOKIE = "verve_account_record";

function setSessionCookie(response, user) {
  const token = signToken({ user }, 60 * 60 * 24 * 7);
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters." },
      { status: 400 }
    );
  }

  // 1. Check built-in demo account
  if (email === DEMO_USER.email && password === "Demo1234!") {
    const res = NextResponse.json({ user: DEMO_USER });
    setSessionCookie(res, DEMO_USER);
    return res;
  }

  // 2. Check stateless signed registered-account cookie
  const cookieStore = cookies();
  const regToken = cookieStore.get(REGISTERED_COOKIE)?.value;
  const regData = verifyToken(regToken);

  if (
    regData &&
    regData.user?.email?.toLowerCase() === email &&
    verifyPassword(password, regData.passwordHash)
  ) {
    const res = NextResponse.json({ user: regData.user });
    setSessionCookie(res, regData.user);
    return res;
  }

  return NextResponse.json(
    {
      error:
        "Invalid email or password. Use the Demo Account (customer@aadinathopticians.demo / Demo1234!) or create a new account.",
    },
    { status: 401 }
  );
}
