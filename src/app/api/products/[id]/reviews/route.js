import { NextResponse } from "next/server";
import { getProductByIdOrSlug } from "@/lib/products";

export async function POST(request, { params }) {
  const product = getProductByIdOrSlug(params.id);
  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const author = String(body.author || "").trim();
  const comment = String(body.comment || "").trim();
  const rating = Number(body.rating);

  if (author.length < 2) {
    return NextResponse.json(
      { error: "Please provide your name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "Rating must be a whole number between 1 and 5." },
      { status: 400 }
    );
  }
  if (comment.length < 5) {
    return NextResponse.json(
      { error: "Review comment must be at least 5 characters." },
      { status: 400 }
    );
  }

  const review = {
    id: `rev_${Date.now()}`,
    author,
    rating,
    comment,
    date: new Date().toISOString().slice(0, 10),
  };

  return NextResponse.json({ review }, { status: 201 });
}
