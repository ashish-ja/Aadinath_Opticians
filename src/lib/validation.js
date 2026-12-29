const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || "").trim());
}

export function luhnCheck(cardNumber) {
  const digits = String(cardNumber || "").replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function detectCardBrand(cardNumber) {
  const digits = String(cardNumber || "").replace(/\D/g, "");
  if (/^4/.test(digits)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  if (/^6(?:011|5)/.test(digits)) return "Discover";
  return "Card";
}

export function validateExpiry(expiry) {
  const match = String(expiry || "").trim().match(/^(\d{2})\s*\/\s*(\d{2,4})$/);
  if (!match) return false;
  const month = parseInt(match[1], 10);
  let year = parseInt(match[2], 10);
  if (year < 100) year += 2000;
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  return year > currentYear || (year === currentYear && month >= currentMonth);
}

export function validateShippingDetails(details = {}) {
  const errors = {};
  if (!String(details.fullName || "").trim() || details.fullName.trim().length < 2) {
    errors.fullName = "Full name is required (at least 2 characters).";
  }
  if (!isValidEmail(details.email)) {
    errors.email = "Please enter a valid email address.";
  }
  const phoneDigits = String(details.phone || "").replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }
  if (!String(details.address || "").trim() || details.address.trim().length < 5) {
    errors.address = "Street address is required.";
  }
  if (!String(details.city || "").trim()) {
    errors.city = "City is required.";
  }
  if (!String(details.state || "").trim()) {
    errors.state = "State / Province is required.";
  }
  if (!String(details.postalCode || "").trim() || details.postalCode.trim().length < 3) {
    errors.postalCode = "Valid postal / ZIP code is required.";
  }
  if (!String(details.country || "").trim()) {
    errors.country = "Country is required.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePaymentInput({ method = "card", card = {}, upiId = "" }) {
  const errors = {};

  if (method === "card") {
    const cleanNum = String(card.number || "").replace(/\D/g, "");
    if (!luhnCheck(cleanNum)) {
      errors.cardNumber = "Enter a valid card number.";
    }
    if (!String(card.name || "").trim() || card.name.trim().length < 2) {
      errors.cardName = "Cardholder name is required.";
    }
    if (!validateExpiry(card.expiry)) {
      errors.cardExpiry = "Enter a valid future expiry (MM/YY).";
    }
    const cvv = String(card.cvv || "").trim();
    if (!/^\d{3,4}$/.test(cvv)) {
      errors.cardCvv = "Enter a 3 or 4 digit security code.";
    }
  } else if (method === "upi") {
    if (!/^[\w.-]{2,}@[\w.-]{2,}$/.test(String(upiId || "").trim())) {
      errors.upiId = "Enter a valid UPI / Wallet ID (e.g., alex@okbank).";
    }
  } else if (method !== "cod") {
    errors.method = "Unsupported payment method.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
