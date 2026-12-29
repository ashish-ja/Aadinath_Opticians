import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, signToken, verifyToken } from "@/lib/auth";

export async function PUT(request) {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;
  const session = verifyToken(token);
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = String(body.name || session.user.name).trim();
  if (name.length < 2) {
    return NextResponse.json(
      { error: "Name must be at least 2 characters." },
      { status: 400 }
    );
  }

  const updatedUser = {
    ...session.user,
    name,
    phone: String(body.phone ?? session.user.phone ?? "").trim(),
    address: String(body.address ?? session.user.address ?? "").trim(),
    city: String(body.city ?? session.user.city ?? "").trim(),
    state: String(body.state ?? session.user.state ?? "").trim(),
    postalCode: String(body.postalCode ?? session.user.postalCode ?? "").trim(),
    country: String(body.country ?? session.user.country ?? "India").trim(),
  };

  const nextToken = signToken({ user: updatedUser }, 60 * 60 * 24 * 7);
  const res = NextResponse.json({ user: updatedUser });
  res.cookies.set(SESSION_COOKIE_NAME, nextToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
