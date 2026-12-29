import { NextResponse } from "next/server";
import { getProductByIdOrSlug } from "@/lib/products";
import { calculateOrderTotals } from "@/lib/pricing";
import { STORE_CONFIG } from "@/lib/storeConfig";
import {
  detectCardBrand,
  validatePaymentInput,
  validateShippingDetails,
} from "@/lib/validation";
import { signToken } from "@/lib/auth";

function getBaseUrl(request) {
  const origin = request.headers.get("origin");
  if (origin) return origin;
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return NextResponse.json(
      { error: "Your cart is empty." },
      { status: 400 }
    );
  }

  // 1. Validate shipping / user details
  const shippingCheck = validateShippingDetails(body.shipping || {});
  if (!shippingCheck.valid) {
    return NextResponse.json(
      {
        error: "Please fix the highlighted shipping details.",
        fieldErrors: shippingCheck.errors,
      },
      { status: 400 }
    );
  }

  // 2. Verify every cart item against authoritative catalog & boolean availability
  const verifiedItems = [];
  for (const item of rawItems) {
    const product = getProductByIdOrSlug(item.productId || item.id);
    const quantity = Number(item.quantity);
    if (!product) {
      return NextResponse.json(
        { error: `Frame "${item.name || item.productId}" is no longer available.` },
        { status: 400 }
      );
    }
    if (!product.inStock) {
      return NextResponse.json(
        { error: `${product.name} is currently Out of Stock.` },
        { status: 400 }
      );
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > STORE_CONFIG.maxQtyPerItem) {
      return NextResponse.json(
        {
          error: `Please choose between 1 and ${STORE_CONFIG.maxQtyPerItem} units for ${product.name}.`,
        },
        { status: 400 }
      );
    }

    verifiedItems.push({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity,
      selectedOption: item.selectedOption || product.options[0] || "Frame Only",
      image: product.images[0],
    });
  }

  // 3. Recompute authoritative order totals server-side
  const shippingMethod = body.shippingMethod === "express" ? "express" : "standard";
  const couponCode = String(body.couponCode || "").trim();
  const totals = calculateOrderTotals({
    items: verifiedItems,
    couponCode,
    shippingMethod,
  });

  const payment = body.payment || {};
  const paymentMethod = payment.method || "card";

  const shippingNormalized = {
    fullName: body.shipping.fullName.trim(),
    email: body.shipping.email.trim(),
    phone: body.shipping.phone.trim(),
    address: body.shipping.address.trim(),
    city: body.shipping.city.trim(),
    state: body.shipping.state.trim(),
    postalCode: body.shipping.postalCode.trim(),
    country: body.shipping.country.trim(),
  };

  const orderId = `ADN-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  // 4A. Razorpay Order Creation (if RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET are set)
  if (paymentMethod === "razorpay") {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Razorpay is not configured on this server (missing RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET). Please choose UPI, Card, or Cash on Delivery.",
        },
        { status: 400 }
      );
    }

    const amountPaise = Math.round(totals.total * 100);
    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt: orderId,
        notes: {
          customerName: shippingNormalized.fullName,
          customerEmail: shippingNormalized.email,
        },
      }),
    });

    const rzpData = await rzpRes.json();
    if (!rzpRes.ok) {
      return NextResponse.json(
        { error: rzpData.error?.description || "Razorpay order creation failed." },
        { status: 502 }
      );
    }

    const orderDraft = {
      id: orderId,
      createdAt: new Date().toISOString(),
      shippingMethod,
      shipping: shippingNormalized,
      items: verifiedItems,
      totals,
    };

    const draftToken = signToken(
      { razorpayOrderId: rzpData.id, orderDraft },
      60 * 30
    );

    return NextResponse.json({
      mode: "razorpay",
      keyId,
      razorpayOrderId: rzpData.id,
      amount: amountPaise,
      currency: "INR",
      orderDraft,
      draftToken,
    });
  }

  // 4B. Optional live Stripe Checkout Session if STRIPE_SECRET_KEY is configured
  if (paymentMethod === "stripe") {
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured on this server (missing STRIPE_SECRET_KEY). Please select Card, UPI, or Cash on Delivery.",
        },
        { status: 400 }
      );
    }

    const baseUrl = getBaseUrl(request);
    const params = new URLSearchParams();
    params.append("mode", "payment");
    params.append(
      "success_url",
      `${baseUrl}/orders/stripe-success?session_id={CHECKOUT_SESSION_ID}`
    );
    params.append("cancel_url", `${baseUrl}/checkout?cancelled=true`);
    params.append("customer_email", shippingNormalized.email);

    verifiedItems.forEach((item, idx) => {
      params.append(`line_items[${idx}][price_data][currency]`, "inr");
      params.append(
        `line_items[${idx}][price_data][product_data][name]`,
        `${item.name} (${item.selectedOption})`
      );
      params.append(
        `line_items[${idx}][price_data][unit_amount]`,
        String(Math.round(item.price * 100))
      );
      params.append(`line_items[${idx}][quantity]`, String(item.quantity));
    });

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const stripeData = await stripeRes.json();
    if (!stripeRes.ok) {
      return NextResponse.json(
        { error: stripeData.error?.message || "Stripe checkout failed." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      mode: "stripe",
      checkoutUrl: stripeData.url,
      sessionId: stripeData.id,
    });
  }

  // 5. Built-in Card / UPI / COD Gateway Validation
  const paymentCheck = validatePaymentInput({
    method: paymentMethod,
    card: payment.card,
    upiId: payment.upiId,
  });

  if (!paymentCheck.valid) {
    return NextResponse.json(
      {
        error: "Please check your payment details.",
        fieldErrors: paymentCheck.errors,
      },
      { status: 400 }
    );
  }

  // Test decline card support for QA verification
  const cleanCardDigits = String(payment.card?.number || "").replace(/\D/g, "");
  if (paymentMethod === "card" && cleanCardDigits === "4000000000000002") {
    return NextResponse.json(
      {
        error:
          "Payment declined by issuing bank (test decline card detected). Please try another card.",
        fieldErrors: { cardNumber: "Card was declined." },
      },
      { status: 402 }
    );
  }

  const paymentSummary =
    paymentMethod === "card"
      ? {
          method: "Card",
          brand: detectCardBrand(cleanCardDigits),
          last4: cleanCardDigits.slice(-4),
          status: "Paid",
        }
      : paymentMethod === "upi"
        ? {
            method: "UPI / Wallet",
            handle: String(payment.upiId).trim(),
            status: "Paid",
          }
        : {
            method: "Cash on Delivery",
            status: "Pending Collection",
          };

  const order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    status: paymentMethod === "cod" ? "Confirmed (COD)" : "Confirmed & Paid",
    shippingMethod,
    shipping: shippingNormalized,
    items: verifiedItems,
    totals,
    paymentSummary,
  };

  const receiptToken = signToken(
    {
      orderId: order.id,
      total: order.totals.total,
      email: order.shipping.email,
      status: order.status,
    },
    60 * 60 * 24 * 30
  );

  return NextResponse.json(
    {
      mode: "vervepay",
      order,
      receiptToken,
    },
    { status: 201 }
  );
}
