import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/validation";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      email,
      promoCode: "AADINATH10",
      message: "Subscribed! Use code AADINATH10 for 10% off orders over ₹1,000.",
    },
    { status: 201 }
  );
}
