import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import { getAllProducts, getProductByIdOrSlug } from "@/lib/products";

export async function generateMetadata({ params }) {
  const product = getProductByIdOrSlug(params.id);
  if (!product) {
    return { title: "Frame Not Found — Aadinath Opticians" };
  }
  return {
    title: `${product.name} — Aadinath Opticians`,
    description: product.shortDescription,
  };
}

export default function SingleProductPage({ params }) {
  const product = getProductByIdOrSlug(params.id);
  if (!product) {
    notFound();
  }

  const relatedProducts = getAllProducts()
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <ProductDetailClient product={product} relatedProducts={relatedProducts} />
  );
}
