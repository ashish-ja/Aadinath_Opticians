import { NextResponse } from "next/server";
import { hashPassword, SESSION_COOKIE_NAME, signToken } from "@/lib/auth";
import { isValidEmail } from "@/lib/validation";

const REGISTERED_COOKIE = "verve_account_record";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Full name must be at least 2 characters." },
      { status: 400 }
    );
  }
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

  const user = {
    id: `usr_${Date.now().toString(36)}`,
    name,
    email,
    phone: String(body.phone || "").trim(),
    address: String(body.address || "").trim(),
    city: String(body.city || "").trim(),
    state: String(body.state || "").trim(),
    postalCode: String(body.postalCode || "").trim(),
    country: String(body.country || "India").trim(),
  };

  const sessionToken = signToken({ user }, 60 * 60 * 24 * 7);
  const accountRecordToken = signToken(
    { user, passwordHash: hashPassword(password) },
    60 * 60 * 24 * 30
  );

  const res = NextResponse.json({ user }, { status: 201 });
  res.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  res.cookies.set(REGISTERED_COOKIE, accountRecordToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}
