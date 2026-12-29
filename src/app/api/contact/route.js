import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/validation";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (subject.length < 3) errors.subject = "Please enter a subject.";
  if (message.length < 10)
    errors.message = "Message must be at least 10 characters long.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Please fix the form errors.", fieldErrors: errors },
      { status: 400 }
    );
  }

  const ticketId = `ADN-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      ok: true,
      ticketId,
      message:
        "Thank you for contacting Aadinath Opticians (Vigyan Nagar, Kota). Our optical specialist will reply shortly.",
    },
    { status: 201 }
  );
}
