import crypto from "crypto";
import { NextResponse } from "next/server";
import { signToken, verifyToken } from "@/lib/auth";

export async function POST(request) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return NextResponse.json(
      { error: "Razorpay secret is not configured." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    draftToken,
  } = body;

  const verifiedDraft = verifyToken(draftToken);
  if (
    !verifiedDraft ||
    verifiedDraft.razorpayOrderId !== razorpay_order_id ||
    !verifiedDraft.orderDraft
  ) {
    return NextResponse.json(
      { error: "Order draft expired or invalid." },
      { status: 400 }
    );
  }

  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const sigBuf = Buffer.from(String(razorpay_signature || ""));
  const expBuf = Buffer.from(expectedSignature);
  if (
    sigBuf.length !== expBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expBuf)
  ) {
    return NextResponse.json(
      { error: "Razorpay signature verification failed." },
      { status: 400 }
    );
  }

  const order = {
    ...verifiedDraft.orderDraft,
    status: "Confirmed & Paid",
    paymentSummary: {
      method: "Razorpay",
      handle: razorpay_payment_id,
      status: "Paid",
    },
  };

  const receiptToken = signToken(
    {
      orderId: order.id,
      total: order.totals.total,
      email: order.shipping.email,
      status: order.status,
    },
    60 * 60 * 24 * 30
  );

  return NextResponse.json({ order, receiptToken }, { status: 201 });
}
