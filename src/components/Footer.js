"use client";

import Link from "next/link";
import { useState } from "react";
import { Glasses, Mail, MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Subscription failed." });
      } else {
        setStatus({ type: "success", text: data.message });
        setEmail("");
      }
    } catch {
      setStatus({ type: "error", text: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Glasses className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold text-white">
                Aadinath <span className="text-indigo-400">Opticians</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Trusted eyewear &amp; chasme ki dukaan in Kota—precision eye
              testing, prescription lenses, and stylish frames for Men, Women,
              and Children.
            </p>
            <p className="mt-3 flex items-start gap-2 text-xs text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <span>1-N-22, Vigyan Nagar, Kota, Rajasthan 324005</span>
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              100% Authentic Frames &amp; Lenses
            </div>
          </div>

          {/* Shop by Category & Shape */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Shop Eyewear
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="hover:text-white">
                  All Eyeglasses &amp; Frames
                </Link>
              </li>
              <li>
                <Link href="/products?audience=Men" className="hover:text-white">
                  Men&apos;s Eyewear
                </Link>
              </li>
              <li>
                <Link
                  href="/products?audience=Women"
                  className="hover:text-white"
                >
                  Women&apos;s Eyewear
                </Link>
              </li>
              <li>
                <Link
                  href="/products?audience=Child"
                  className="hover:text-white"
                >
                  Kids / Child Eyewear
                </Link>
              </li>
              <li>
                <Link
                  href="/products?shape=Cat+Eye"
                  className="hover:text-white"
                >
                  Cat Eye Frames
                </Link>
              </li>
              <li>
                <Link href="/products?shape=Round" className="hover:text-white">
                  Round Frames
                </Link>
              </li>
              <li>
                <Link
                  href="/products?material=Metal"
                  className="hover:text-white"
                >
                  Metal &amp; Plastic Frames
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Store &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/account" className="hover:text-white">
                  My Account &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white">
                  Checkout
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Visit Store &amp; Map (Kota)
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get 10% Off Your First Pair
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Subscribe for new frame arrivals and instant promo code access.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  aria-label="Newsletter email"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
              >
                {loading ? "..." : "Join"}
              </button>
            </form>
            {status.text && (
              <p
                className={`mt-2.5 flex items-start gap-1.5 text-xs ${
                  status.type === "error" ? "text-rose-400" : "text-emerald-400"
                }`}
              >
                {status.type === "success" && (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                )}
                <span>{status.text}</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aadinath Opticians • 1-N-22, Vigyan
            Nagar, Kota, Rajasthan.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {["UPI", "VISA", "MASTERCARD", "STRIPE", "COD"].map((badge) => (
              <span
                key={badge}
                className="rounded border border-slate-800 bg-slate-900 px-2.5 py-1 font-semibold tracking-wider text-slate-400"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
