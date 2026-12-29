"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  XCircle,
  Zap,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCurrency } from "@/lib/pricing";
import { STORE_CONFIG, buildProductWhatsAppUrl } from "@/lib/storeConfig";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailClient({ product, relatedProducts }) {
  const router = useRouter();
  const { addToCart, showToast } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOption, setSelectedOption] = useState(
    product.options?.[0] || "Frame Only"
  );
  const [quantity, setQuantity] = useState(1);
  const [productUrl, setProductUrl] = useState("");

  useEffect(() => {
    setProductUrl(window.location.href);
  }, []);

  // Reviews state
  const [reviews, setReviews] = useState(product.reviews || []);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const handleAdd = () => {
    addToCart(product, quantity, selectedOption);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedOption);
    router.push("/checkout");
  };

  const whatsappUrl = buildProductWhatsAppUrl({
    product,
    selectedOption,
    quantity,
    productUrl,
  });

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError("");
    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, rating, comment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewError(data.error || "Could not submit review.");
      } else {
        setReviews((prev) => [data.review, ...prev]);
        setAuthor("");
        setComment("");
        setRating(5);
        showToast("Thank you! Your review has been posted.");
      }
    } catch {
      setReviewError("Network error while posting review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const savings = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
      )
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/products" className="hover:text-slate-900">
          Products
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/products?audience=${encodeURIComponent(product.audience)}`}
          className="hover:text-slate-900"
        >
          {product.audience}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-slate-900">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                {product.badge}
              </span>
            )}
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={`${product.name} preview ${selectedImage + 1}`}
              className="h-full w-full rounded-2xl object-contain"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`h-20 w-20 overflow-hidden rounded-xl border bg-slate-50 p-2 transition ${
                    selectedImage === idx
                      ? "border-indigo-600 ring-2 ring-indigo-600/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {product.audience} • {product.shape} • {product.material}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-700">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating} •{" "}
              {product.reviewCount +
                (reviews.length - (product.reviews?.length || 0))}{" "}
              reviews
            </span>
          </div>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatCurrency(product.compareAtPrice)}
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  Save {savings}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {product.description}
          </p>

          {/* Availability: In Stock / Out of Stock only (no exact numeric counts) */}
          <div className="mt-5 flex items-center gap-2 text-sm">
            {product.inStock ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="font-semibold text-emerald-700">In Stock</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-500" />
                <span className="font-semibold text-rose-600">Out of Stock</span>
              </>
            )}
          </div>

          {/* Option Selector */}
          {product.options?.length > 0 && (
            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-900">
                {product.optionsLabel || "Option"}:{" "}
                <span className="font-normal text-slate-600">
                  {selectedOption}
                </span>
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                      selectedOption === opt
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart + Buy Now + Chat on WhatsApp */}
          <div className="mt-8 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border border-slate-300 bg-white">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(STORE_CONFIG.maxQtyPerItem, q + 1)
                    )
                  }
                  className="p-3 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <ShoppingCart className="h-4 w-4" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleBuyNow}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Zap className="h-4 w-4" />
                Buy Now
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp with Product Details
            </a>
          </div>

          {/* Guarantees */}
          <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-xs text-slate-600">
              <Truck className="h-4 w-4 text-indigo-600" />
              Free delivery over ₹999
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-600">
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              Free eye test &amp; fitting at Vigyan Nagar, Kota
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-8">
            <h2 className="text-base font-bold text-slate-900">
              Technical Specifications
            </h2>
            <dl className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <dt className="text-slate-500">{spec.label}</dt>
                  <dd className="font-medium text-slate-900">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 border-t border-slate-200 pt-12">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Share your experience with {product.name}.
            </p>

            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                Write a Review
              </h3>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Aarav Jain"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Rating
                </label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Star{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Comment
                </label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What did you like most?"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              {reviewError && (
                <p className="text-xs font-medium text-rose-600">
                  {reviewError}
                </p>
              )}
              <button
                type="submit"
                disabled={submittingReview}
                className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 disabled:opacity-60"
              >
                {submittingReview ? "Submitting..." : "Post Review"}
              </button>
            </form>
          </div>

          <div className="space-y-4 lg:col-span-2">
            {reviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                No written reviews yet. Be the first to share your thoughts!
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">
                      {rev.author}
                    </span>
                    <span className="text-xs text-slate-400">{rev.date}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm text-slate-600">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            You May Also Like
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
