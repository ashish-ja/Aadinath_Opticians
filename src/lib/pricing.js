export const COUPONS = {
  AADINATH10: {
    code: "AADINATH10",
    type: "percent",
    value: 10,
    minSubtotal: 1000,
    description: "10% off orders over ₹1,000",
  },
  SAVE250: {
    code: "SAVE250",
    type: "fixed",
    value: 250,
    minSubtotal: 2000,
    description: "₹250 off orders over ₹2,000",
  },
  FREESHIP: {
    code: "FREESHIP",
    type: "shipping",
    value: 0,
    minSubtotal: 0,
    description: "Free standard shipping on any order",
  },
};

export const SHIPPING_METHODS = {
  standard: {
    id: "standard",
    label: "Standard Delivery (3–5 business days)",
    baseCost: 79,
    freeThreshold: 999,
  },
  express: {
    id: "express",
    label: "Express Courier / Same-Day Kota (1–2 days)",
    baseCost: 149,
    freeThreshold: Infinity,
  },
};

export const TAX_RATE = 0.12;

export function validateCoupon(code, subtotal) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, message: "Please enter a promo code." };
  }
  const coupon = COUPONS[normalized];
  if (!coupon) {
    return {
      valid: false,
      message: "Invalid promo code. Try AADINATH10, SAVE250, or FREESHIP.",
    };
  }
  if (subtotal < coupon.minSubtotal) {
    return {
      valid: false,
      message: `${coupon.code} requires a minimum subtotal of ₹${coupon.minSubtotal.toLocaleString("en-IN")}.`,
    };
  }
  return { valid: true, coupon };
}

export function calculateOrderTotals({
  items = [],
  couponCode = "",
  shippingMethod = "standard",
}) {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  let discount = 0;
  let appliedCoupon = null;

  if (couponCode) {
    const check = validateCoupon(couponCode, subtotal);
    if (check.valid) {
      appliedCoupon = check.coupon;
      if (check.coupon.type === "percent") {
        discount = roundCurrency((subtotal * check.coupon.value) / 100);
      } else if (check.coupon.type === "fixed") {
        discount = Math.min(subtotal, check.coupon.value);
      }
    }
  }

  const method = SHIPPING_METHODS[shippingMethod] || SHIPPING_METHODS.standard;
  let shipping = 0;
  if (items.length > 0) {
    if (
      appliedCoupon?.type === "shipping" ||
      subtotal >= method.freeThreshold
    ) {
      shipping = 0;
    } else {
      shipping = method.baseCost;
    }
  }

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = roundCurrency(taxableAmount * TAX_RATE);
  const total = roundCurrency(taxableAmount + shipping + tax);

  return {
    subtotal: roundCurrency(subtotal),
    discount: roundCurrency(discount),
    shipping: roundCurrency(shipping),
    tax,
    total,
    appliedCoupon,
  };
}

export function roundCurrency(num) {
  return Math.round((Number(num) + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(num) {
  return `₹${Number(num || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
