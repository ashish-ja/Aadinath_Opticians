"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Package,
  Printer,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCurrency } from "@/lib/pricing";

export default function OrderConfirmationPage({ params }) {
  const { id } = params;
  const { getOrderById, hydrated } = useStore();
  const [verified, setVerified] = useState(false);

  const order = getOrderById(id);

  useEffect(() => {
    if (!order?.receiptToken) return;
    fetch("/api/orders/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ receiptToken: order.receiptToken }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.valid) setVerified(true);
      })
      .catch(() => {});
  }, [order?.receiptToken]);

  if (id === "stripe-success") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">
          Stripe Payment Successful!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for your purchase. Your order confirmation has been sent to
          your email.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-sm text-slate-500">
        Loading order receipt...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <Package className="mx-auto h-12 w-12 text-slate-300" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Order not found in this browser
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Order receipts are saved in your local browser session.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                {order.status}
              </p>
              <h1 className="mt-0.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                Thank you, {order.shipping.fullName}!
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Order <span className="font-mono font-semibold text-slate-800">{order.id}</span>{" "}
                placed on {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {verified && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Server Receipt
              </span>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Receipt
            </button>
          </div>
        </div>

        {/* Shipping & Payment Info */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shipping Destination
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {order.shipping.fullName}
            </p>
            <p className="text-sm text-slate-600">{order.shipping.address}</p>
            <p className="text-sm text-slate-600">
              {order.shipping.city}, {order.shipping.state}{" "}
              {order.shipping.postalCode}
            </p>
            <p className="text-sm text-slate-600">{order.shipping.country}</p>
            <p className="mt-2 text-xs text-slate-500">
              {order.shipping.email} • {order.shipping.phone}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Payment & Delivery
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {order.paymentSummary.method}
              {order.paymentSummary.brand
                ? ` (${order.paymentSummary.brand} •••• ${order.paymentSummary.last4})`
                : ""}
              {order.paymentSummary.handle
                ? ` (${order.paymentSummary.handle})`
                : ""}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              Payment Status: {order.paymentSummary.status}
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Delivery:{" "}
              <span className="font-medium text-slate-900">
                {order.shippingMethod === "express"
                  ? "Express Courier / Same-Day Kota (1–2 days)"
                  : "Standard Delivery (3–5 business days)"}
              </span>
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="mt-8">
          <h2 className="text-base font-bold text-slate-900">Items Ordered</h2>
          <ul className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {order.items.map((item) => (
              <li
                key={`${item.id}-${item.selectedOption}`}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl border border-slate-200 bg-slate-50 object-contain p-1.5"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.selectedOption} • Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Totals */}
        <dl className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>Subtotal</dt>
            <dd>{formatCurrency(order.totals.subtotal)}</dd>
          </div>
          {order.totals.discount > 0 && (
            <div className="flex justify-between text-emerald-600">
              <dt>Discount</dt>
              <dd>-{formatCurrency(order.totals.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <dt>Shipping</dt>
            <dd>
              {order.totals.shipping === 0
                ? "Free"
                : formatCurrency(order.totals.shipping)}
            </dd>
          </div>
          <div className="flex justify-between text-slate-600">
            <dt>Tax</dt>
            <dd>{formatCurrency(order.totals.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-slate-900">
            <dt>Total Paid</dt>
            <dd>{formatCurrency(order.totals.total)}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <Link
            href="/account"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Order History
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
