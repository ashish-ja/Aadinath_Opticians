import { NextResponse } from "next/server";
import { getProductByIdOrSlug } from "@/lib/products";

export async function GET(_request, { params }) {
  const product = getProductByIdOrSlug(params.id);
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ product });
}
