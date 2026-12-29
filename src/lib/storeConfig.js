export const STORE_CONFIG = {
  name: "Aadinath Opticians",
  subtitle: "Chasme Ki Dukaan • Vigyan Nagar, Kota",
  address: "1-N-22, Vigyan Nagar, Kota, Rajasthan 324005",
  phone: "+91 98290 12345",
  // Digits only with country code (e.g., 919829012345). Override in Vercel via NEXT_PUBLIC_WHATSAPP_NUMBER.
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919829012345"
  ).replace(/\D/g, ""),
  upiId: process.env.NEXT_PUBLIC_STORE_UPI_ID || "aadinathopticians@okicici",
  email: "care@aadinathopticians.demo",
  hours: "Mon–Sun, 10:00 AM – 8:30 PM IST",
  maxQtyPerItem: 10,
};

export function buildProductWhatsAppUrl({
  product,
  selectedOption,
  quantity = 1,
  productUrl = "",
}) {
  const lines = [
    `Hello ${STORE_CONFIG.name}! I would like to enquire about this frame:`,
    "",
    `*Product:* ${product.name}`,
    `*Category:* ${product.audience} | ${product.shape} | ${product.material}`,
    `*Lens Option:* ${selectedOption || product.options?.[0] || "Frame Only"}`,
    `*Quantity:* ${quantity}`,
    `*Price:* ₹${Number(product.price).toLocaleString("en-IN")}`,
    `*Availability:* ${product.inStock ? "In Stock" : "Out of Stock"}`,
  ];
  if (productUrl) {
    lines.push(`*Link:* ${productUrl}`);
  }
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`;
}
