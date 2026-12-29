"use client";

import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCurrency } from "@/lib/pricing";

export default function ProductCard({ product }) {
  const { addToCart } = useStore();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-slate-50 p-6"
      >
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 z-10 rounded-full border border-slate-200 bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
          {product.material}
        </span>
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {product.audience} • {product.shape}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        <span
          className={`inline-block w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            product.inStock
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 text-base font-semibold text-slate-900 hover:text-indigo-600"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-slate-400 line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1, product.options?.[0])}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            {product.inStock ? "Add" : "Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
