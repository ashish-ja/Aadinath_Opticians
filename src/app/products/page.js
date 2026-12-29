import { Suspense } from "react";
import ProductsBrowser from "@/components/ProductsBrowser";

export const metadata = {
  title: "Eyewear & Frames — Aadinath Opticians",
  description:
    "Shop Men, Women, and Child eyeglasses in Cat Eye, Round, Rectangle, Aviator, Metal, and Plastic styles at Aadinath Opticians, Kota.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
          Loading products...
        </div>
      }
    >
      <ProductsBrowser />
    </Suspense>
  );
}
