"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { calculateOrderTotals, formatCurrency } from "@/lib/pricing";

export default function CartPage() {
  const {
    cart,
    couponCode,
    setCouponCode,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(couponCode || "");
  const [promoFeedback, setPromoFeedback] = useState({ type: "", text: "" });
  const [checkingPromo, setCheckingPromo] = useState(false);

  const totals = calculateOrderTotals({
    items: cart,
    couponCode,
    shippingMethod: "standard",
  });

  const handleApplyPromo = async (e) => {
    e.preventDefault();
    setCheckingPromo(true);
    setPromoFeedback({ type: "", text: "" });
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoInput, subtotal: totals.subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPromoFeedback({ type: "error", text: data.message });
      } else {
        setCouponCode(data.coupon.code);
        setPromoInput(data.coupon.code);
        setPromoFeedback({
          type: "success",
          text: `Applied ${data.coupon.code}: ${data.coupon.description}`,
        });
        showToast(`Promo code ${data.coupon.code} applied!`);
      }
    } catch {
      setPromoFeedback({
        type: "error",
        text: "Could not verify promo code right now.",
      });
    } finally {
      setCheckingPromo(false);
    }
  };

  const handleRemovePromo = () => {
    setCouponCode("");
    setPromoInput("");
    setPromoFeedback({ type: "", text: "" });
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          Your shopping cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Looks like you haven&apos;t added anything yet. Browse our curated
          collection to find something great.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Explore Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your items, apply promo codes, and proceed to checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-medium text-rose-600 hover:text-rose-700"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* Items List */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div
              key={`${item.id}-${item.selectedOption}`}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <Link
                href={`/products/${item.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="flex flex-1 flex-col gap-1">
                <Link
                  href={`/products/${item.slug}`}
                  className="text-base font-semibold text-slate-900 hover:text-indigo-600"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-slate-500">
                  Option: {item.selectedOption}
                </p>
                <p className="text-sm font-medium text-slate-700">
                  {formatCurrency(item.price)} each
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-xl border border-slate-200">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedOption,
                        item.quantity - 1
                      )
                    }
                    className="p-2 text-slate-600 hover:bg-slate-100"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.selectedOption,
                        item.quantity + 1
                      )
                    }
                    className="p-2 text-slate-600 hover:bg-slate-100"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <span className="w-20 text-right text-base font-bold text-slate-900">
                  {formatCurrency(item.price * item.quantity)}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id, item.selectedOption)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

          {/* Promo Form */}
          <form onSubmit={handleApplyPromo} className="mt-4">
            <label className="text-xs font-semibold text-slate-700">
              Promo Code (try AADINATH10, SAVE250, FREESHIP)
            </label>
            <div className="mt-1.5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm uppercase focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={checkingPromo}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600 disabled:opacity-60"
              >
                Apply
              </button>
            </div>
            {promoFeedback.text && (
              <p
                className={`mt-2 text-xs font-medium ${
                  promoFeedback.type === "error"
                    ? "text-rose-600"
                    : "text-emerald-600"
                }`}
              >
                {promoFeedback.text}
              </p>
            )}
            {totals.appliedCoupon && (
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                <span>{totals.appliedCoupon.code} active</span>
                <button
                  type="button"
                  onClick={handleRemovePromo}
                  aria-label="Remove promo code"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </form>

          <dl className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd className="font-medium text-slate-900">
                {formatCurrency(totals.subtotal)}
              </dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <dt>Discount ({totals.appliedCoupon?.code})</dt>
                <dd className="font-medium">-{formatCurrency(totals.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <dt>Estimated Shipping</dt>
              <dd className="font-medium text-slate-900">
                {totals.shipping === 0
                  ? "Free"
                  : formatCurrency(totals.shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Estimated GST (12%)</dt>
              <dd className="font-medium text-slate-900">
                {formatCurrency(totals.tax)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
              <dt>Total</dt>
              <dd>{formatCurrency(totals.total)}</dd>
            </div>
          </dl>

          <Link
            href="/checkout"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/products"
            className="mt-3 block text-center text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
