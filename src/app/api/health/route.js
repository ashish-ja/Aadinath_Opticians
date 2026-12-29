import { NextResponse } from "next/server";

export async function GET() {
  const razorpayEnabled = Boolean(
    process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
  const stripeEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

  return NextResponse.json({
    ok: true,
    service: "aadinath-opticians-api",
    razorpayEnabled,
    stripeEnabled,
    paymentMode: razorpayEnabled
      ? "razorpay"
      : stripeEnabled
        ? "stripe"
        : "vervepay-demo",
    timestamp: new Date().toISOString(),
  });
}
