import { NextResponse } from "next/server";
import { validateCoupon } from "@/lib/pricing";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const subtotal = Number(body.subtotal || 0);
  const result = validateCoupon(body.code, subtotal);

  if (!result.valid) {
    return NextResponse.json({ valid: false, message: result.message }, { status: 400 });
  }

  return NextResponse.json({
    valid: true,
    coupon: result.coupon,
  });
}
