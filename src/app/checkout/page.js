"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
  Banknote,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  SHIPPING_METHODS,
  calculateOrderTotals,
  formatCurrency,
} from "@/lib/pricing";
import { STORE_CONFIG } from "@/lib/storeConfig";
import { detectCardBrand } from "@/lib/validation";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    couponCode,
    user,
    clearCart,
    saveOrder,
    showToast,
    hydrated,
  } = useStore();

  const [shippingMethod, setShippingMethod] = useState("standard");
  const [gatewayCaps, setGatewayCaps] = useState({
    razorpayEnabled: false,
    stripeEnabled: false,
  });
  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [shipping, setShipping] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [upiId, setUpiId] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [processing, setProcessing] = useState(false);

  // Detect live payment gateways enabled on Vercel server
  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then((data) => {
        const rzp = Boolean(data?.razorpayEnabled);
        const stripe = Boolean(data?.stripeEnabled);
        setGatewayCaps({ razorpayEnabled: rzp, stripeEnabled: stripe });
        if (rzp) setPaymentMethod("razorpay");
      })
      .catch(() => {});
  }, []);

  // Pre-fill user details if signed in
  useEffect(() => {
    if (user) {
      setShipping((prev) => ({
        fullName: prev.fullName || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
        address: prev.address || user.address || "",
        city: prev.city || user.city || "",
        state: prev.state || user.state || "",
        postalCode: prev.postalCode || user.postalCode || "",
        country: prev.country || user.country || "India",
      }));
    }
  }, [user]);

  const totals = calculateOrderTotals({
    items: cart,
    couponCode,
    shippingMethod,
  });

  const fillDemoShipping = () => {
    setShipping({
      fullName: "Aarav Jain",
      email: "customer@aadinathopticians.demo",
      phone: "+91 98290 12345",
      address: "1-N-22, Vigyan Nagar",
      city: "Kota",
      state: "Rajasthan",
      postalCode: "324005",
      country: "India",
    });
    setFieldErrors({});
  };

  const openRazorpayModal = async (data) => {
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      setSubmitError("Could not load Razorpay checkout SDK.");
      setProcessing(false);
      return;
    }

    const rzp = new window.Razorpay({
      key: data.keyId,
      amount: data.amount,
      currency: data.currency,
      name: STORE_CONFIG.name,
      description: `Eyewear Order ${data.orderDraft.id}`,
      order_id: data.razorpayOrderId,
      prefill: {
        name: shipping.fullName,
        email: shipping.email,
        contact: shipping.phone,
      },
      theme: { color: "#4f46e5" },
      handler: async (response) => {
        try {
          const verifyRes = await fetch("/api/checkout/razorpay-verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              draftToken: data.draftToken,
            }),
          });
          const verifyData = await verifyRes.json();
          if (!verifyRes.ok) {
            setSubmitError(
              verifyData.error || "Payment verification failed."
            );
            setProcessing(false);
            return;
          }
          saveOrder(verifyData.order, verifyData.receiptToken);
          clearCart();
          showToast(`Order ${verifyData.order.id} confirmed!`);
          router.push(`/orders/${verifyData.order.id}`);
        } catch {
          setSubmitError("Network error verifying Razorpay payment.");
          setProcessing(false);
        }
      },
      modal: {
        ondismiss: () => {
          setProcessing(false);
        },
      },
    });
    rzp.open();
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setSubmitError("");
    setProcessing(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            selectedOption: item.selectedOption,
          })),
          couponCode,
          shippingMethod,
          shipping,
          payment: {
            method: paymentMethod,
            card,
            upiId,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error || "Checkout validation failed.");
        setProcessing(false);
        return;
      }

      if (data.mode === "razorpay") {
        await openRazorpayModal(data);
        return;
      }

      if (data.mode === "stripe" && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      saveOrder(data.order, data.receiptToken);
      clearCart();
      showToast(`Order ${data.order.id} confirmed!`);
      router.push(`/orders/${data.order.id}`);
    } catch {
      setSubmitError("Network error while processing payment. Please try again.");
      setProcessing(false);
    }
  };

  if (hydrated && cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Add frames to your cart before checking out.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Browse Eyewear
        </Link>
      </div>
    );
  }

  const cardBrand = detectCardBrand(card.number);
  const directUpiLink = `upi://pay?pa=${encodeURIComponent(
    STORE_CONFIG.upiId
  )}&pn=${encodeURIComponent(STORE_CONFIG.name)}&am=${totals.total.toFixed(
    2
  )}&cu=INR&tn=${encodeURIComponent("Eyewear Order")}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Secure Checkout
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Add your delivery address and pay directly via UPI, Card, Razorpay,
            or Cash on Delivery.
          </p>
        </div>
        <button
          type="button"
          onClick={fillDemoShipping}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Auto-fill Demo Address (Kota)
        </button>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="font-semibold">Unable to complete checkout</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleCheckout} className="mt-8 grid gap-10 lg:grid-cols-3">
        {/* Left 2 Columns: Address + Delivery + Payment */}
        <div className="space-y-8 lg:col-span-2">
          {/* Step 1: Address */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              1. Customer &amp; Delivery Address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.fullName}
                  onChange={(e) =>
                    setShipping({ ...shipping, fullName: e.target.value })
                  }
                  placeholder="Aarav Jain"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={shipping.email}
                  onChange={(e) =>
                    setShipping({ ...shipping, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={shipping.phone}
                  onChange={(e) =>
                    setShipping({ ...shipping, phone: e.target.value })
                  }
                  placeholder="+91 98290 12345"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  House / Street Address *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.address}
                  onChange={(e) =>
                    setShipping({ ...shipping, address: e.target.value })
                  }
                  placeholder="1-N-22, Vigyan Nagar"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.address && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.address}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.city}
                  onChange={(e) =>
                    setShipping({ ...shipping, city: e.target.value })
                  }
                  placeholder="Kota"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.city && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.city}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.state}
                  onChange={(e) =>
                    setShipping({ ...shipping, state: e.target.value })
                  }
                  placeholder="Rajasthan"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.state && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.state}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.postalCode}
                  onChange={(e) =>
                    setShipping({ ...shipping, postalCode: e.target.value })
                  }
                  placeholder="324005"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.postalCode && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.postalCode}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Country *
                </label>
                <input
                  type="text"
                  required
                  value={shipping.country}
                  onChange={(e) =>
                    setShipping({ ...shipping, country: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                {fieldErrors.country && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.country}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Step 2: Shipping Method */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              2. Delivery Speed
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {Object.values(SHIPPING_METHODS).map((method) => {
                const isFree =
                  method.id === "standard" &&
                  (totals.subtotal >= method.freeThreshold ||
                    totals.appliedCoupon?.type === "shipping");
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start justify-between rounded-xl border p-4 transition ${
                      shippingMethod === method.id
                        ? "border-indigo-600 bg-indigo-50/60"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        checked={shippingMethod === method.id}
                        onChange={() => setShippingMethod(method.id)}
                        className="mt-1 text-indigo-600"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {method.id === "standard"
                            ? "Standard"
                            : "Express / Kota Same-Day"}
                        </p>
                        <p className="text-xs text-slate-500">{method.label}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-900">
                      {isFree ? "Free" : formatCurrency(method.baseCost)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Step 3: Payment Gateway */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                3. Payment Gateway
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                {gatewayCaps.razorpayEnabled
                  ? "Razorpay Live/Test Active"
                  : gatewayCaps.stripeEnabled
                    ? "Stripe Checkout Active"
                    : "Encrypted Payment Gateway"}
              </span>
            </div>

            {/* Payment Method Tabs */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {gatewayCaps.razorpayEnabled && (
                <button
                  type="button"
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`col-span-2 flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition sm:col-span-3 ${
                    paymentMethod === "razorpay"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Lock className="h-4 w-4" />
                  Razorpay (GPay / PhonePe / Paytm / Cards / NetBanking)
                </button>
              )}

              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  paymentMethod === "upi"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Smartphone className="h-4 w-4" />
                UPI / GPay
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  paymentMethod === "card"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <CreditCard className="h-4 w-4" />
                Card
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  paymentMethod === "cod"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Banknote className="h-4 w-4" />
                Cash on Delivery
              </button>

              {gatewayCaps.stripeEnabled && (
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe")}
                  className={`col-span-2 flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition sm:col-span-3 ${
                    paymentMethod === "stripe"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Lock className="h-4 w-4" />
                  Pay with Stripe Hosted Checkout
                </button>
              )}
            </div>

            {paymentMethod === "razorpay" && (
              <div className="mt-5 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-800">
                Click <strong>Pay {formatCurrency(totals.total)}</strong> below
                to open Razorpay&apos;s secure checkout popup for UPI, Cards,
                Wallets, or NetBanking.
              </div>
            )}

            {paymentMethod === "upi" && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs text-slate-700">
                  <div>
                    <p className="font-semibold text-slate-900">
                      Store UPI ID:{" "}
                      <span className="font-mono text-indigo-700">
                        {STORE_CONFIG.upiId}
                      </span>
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Pay directly on mobile via GPay, PhonePe, or Paytm, then
                      enter your UPI ID below to confirm your order.
                    </p>
                  </div>
                  <a
                    href={directUpiLink}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white hover:bg-indigo-700"
                  >
                    Open UPI App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Your UPI ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="aarav@okicici"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                  {fieldErrors.upiId && (
                    <p className="mt-1 text-xs text-rose-600">
                      {fieldErrors.upiId}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Card Inputs */}
            {paymentMethod === "card" && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                  <span>Test cards for instant verification:</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCard({
                          number: "4242 4242 4242 4242",
                          name: shipping.fullName || "Aarav Jain",
                          expiry: "12/29",
                          cvv: "424",
                        })
                      }
                      className="rounded-lg bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-200"
                    >
                      Fill Success Card (4242...)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCard({
                          number: "4000 0000 0000 0002",
                          name: shipping.fullName || "Aarav Jain",
                          expiry: "12/29",
                          cvv: "002",
                        })
                      }
                      className="rounded-lg bg-rose-100 px-2.5 py-1 font-semibold text-rose-800 hover:bg-rose-200"
                    >
                      Test Decline Card (...0002)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-700">
                      Card Number *
                    </label>
                    <span className="text-xs font-semibold text-indigo-600">
                      {card.number ? cardBrand : ""}
                    </span>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={card.number}
                    onChange={(e) =>
                      setCard({
                        ...card,
                        number: formatCardNumber(e.target.value),
                      })
                    }
                    placeholder="4242 4242 4242 4242"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm focus:border-indigo-500 focus:outline-none"
                  />
                  {fieldErrors.cardNumber && (
                    <p className="mt-1 text-xs text-rose-600">
                      {fieldErrors.cardNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Cardholder Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    placeholder="Aarav Jain"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                  />
                  {fieldErrors.cardName && (
                    <p className="mt-1 text-xs text-rose-600">
                      {fieldErrors.cardName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Expiry (MM/YY) *
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      required
                      value={card.expiry}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          expiry: formatExpiry(e.target.value),
                        })
                      }
                      placeholder="12/29"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.cardExpiry && (
                      <p className="mt-1 text-xs text-rose-600">
                        {fieldErrors.cardExpiry}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      CVV *
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      required
                      value={card.cvv}
                      onChange={(e) =>
                        setCard({
                          ...card,
                          cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                        })
                      }
                      placeholder="424"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm focus:border-indigo-500 focus:outline-none"
                    />
                    {fieldErrors.cardCvv && (
                      <p className="mt-1 text-xs text-rose-600">
                        {fieldErrors.cardCvv}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "cod" && (
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                <p>
                  Pay via cash or UPI scan when your eyewear order is delivered
                  to your address.
                </p>
              </div>
            )}

            {paymentMethod === "stripe" && (
              <div className="mt-5 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-800">
                You will be redirected to Stripe&apos;s secure hosted checkout to
                complete your payment.
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
          <ul className="mt-4 divide-y divide-slate-200">
            {cart.map((item) => (
              <li
                key={`${item.id}-${item.selectedOption}`}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-lg border border-slate-200 bg-white object-contain p-1"
                  />
                  <div>
                    <p className="font-medium text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.selectedOption} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd className="font-medium text-slate-900">
                {formatCurrency(totals.subtotal)}
              </dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <dt>Promo ({totals.appliedCoupon?.code})</dt>
                <dd className="font-medium">-{formatCurrency(totals.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <dt>Shipping</dt>
              <dd className="font-medium text-slate-900">
                {totals.shipping === 0
                  ? "Free"
                  : formatCurrency(totals.shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>GST (12%)</dt>
              <dd className="font-medium text-slate-900">
                {formatCurrency(totals.tax)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
              <dt>Total Due</dt>
              <dd>{formatCurrency(totals.total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={processing}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {processing
              ? "Processing Payment..."
              : `Pay ${formatCurrency(totals.total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Authoritative totals verified server-side before charging.
          </p>
        </aside>
      </form>
    </div>
  );
}
