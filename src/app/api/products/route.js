import { NextResponse } from "next/server";
import {
  AUDIENCES,
  MATERIALS,
  SHAPES,
  filterAndSortProducts,
} from "@/lib/products";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  const audience = searchParams.get("audience") || "All";
  const category = searchParams.get("category") || "All";
  const shape = searchParams.get("shape") || "All";
  const material = searchParams.get("material") || "All";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPriceParam = searchParams.get("maxPrice");
  const maxPrice = maxPriceParam ? Number(maxPriceParam) : Infinity;
  const sort = searchParams.get("sort") || "featured";
  const inStockOnly = searchParams.get("inStockOnly") === "true";

  const products = filterAndSortProducts({
    query,
    audience,
    category,
    shape,
    material,
    minPrice,
    maxPrice,
    sort,
    inStockOnly,
  });

  return NextResponse.json({
    products,
    audiences: AUDIENCES,
    shapes: SHAPES,
    materials: MATERIALS,
    total: products.length,
  });
}
