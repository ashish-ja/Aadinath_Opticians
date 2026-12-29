import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ valid: false, error: "Invalid JSON." }, { status: 400 });
  }

  const verified = verifyToken(body.receiptToken);
  if (!verified) {
    return NextResponse.json(
      { valid: false, error: "Order receipt signature could not be verified." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    valid: true,
    verified,
  });
}
