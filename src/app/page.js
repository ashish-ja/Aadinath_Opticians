import Link from "next/link";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Eye,
  Lock,
  MapPin,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

const AUDIENCE_CARDS = [
  {
    name: "Men",
    title: "Men's Frames",
    description: "Aviators, titanium rectangles, and classic round metal frames",
    href: "/products?audience=Men",
    image: "/products/aviator-metal.svg",
  },
  {
    name: "Women",
    title: "Women's Frames",
    description: "Sculpted cat-eye, acetate round, and slim gold metal eyewear",
    href: "/products?audience=Women",
    image: "/products/cateye-plastic.svg",
  },
  {
    name: "Child",
    title: "Kids / Child Frames",
    description: "180° bendable TR-90 plastic & safe polycarbonate school lenses",
    href: "/products?audience=Child",
    image: "/products/kids-round-plastic.svg",
  },
];

const STYLE_CHIPS = [
  {
    label: "Cat Eye Frames",
    sub: "Uplifted flattering silhouette",
    href: "/products?shape=Cat+Eye",
    image: "/products/cateye-metal.svg",
  },
  {
    label: "Round Frames",
    sub: "Timeless intellectual look",
    href: "/products?shape=Round",
    image: "/products/round-metal.svg",
  },
  {
    label: "Metal Frames",
    sub: "Stainless steel & titanium",
    href: "/products?material=Metal",
    image: "/products/rectangle-metal.svg",
  },
  {
    label: "Plastic Frames",
    sub: "Acetate & flexible TR-90",
    href: "/products?material=Plastic",
    image: "/products/rectangle-plastic.svg",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
              <MapPin className="h-3.5 w-3.5" />
              1-N-22, Vigyan Nagar, Kota, Rajasthan
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Clear vision,{" "}
              <span className="text-indigo-400">crafted for Kota.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Welcome to <strong>Aadinath Opticians</strong> — your trusted
              chasme ki dukaan in Vigyan Nagar. Explore prescription eyewear,
              blue-cut computer glasses, and sunglasses for Men, Women, and
              Children.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500"
              >
                Explore All Frames
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
              >
                Visit Store &amp; Map
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold uppercase tracking-wider text-indigo-400">
                  Signature Frame
                </span>
                <span>Women • Cat Eye • Plastic</span>
              </div>
              <div className="my-5 overflow-hidden rounded-2xl bg-slate-100 p-4">
                <img
                  src="/products/cateye-plastic.svg"
                  alt="Aadinath Rose Cat-Eye Frame"
                  className="mx-auto h-64 w-64 object-contain"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Aadinath Rose Cat-Eye Frame
                  </h2>
                  <p className="text-sm text-slate-400">
                    Frame Only or Blue-Cut Power Lens
                  </p>
                </div>
                <Link
                  href="/products/jaipur-rose-cateye-plastic"
                  className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-900 transition hover:bg-indigo-100"
                >
                  ₹1,499
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Eye,
              title: "Free Eye Testing",
              desc: "Visit 1-N-22, Vigyan Nagar for computerized checkup",
            },
            {
              icon: Truck,
              title: "Free Delivery ₹999+",
              desc: "Fast delivery across Kota & all over India",
            },
            {
              icon: ShieldCheck,
              title: "1-Year Lens Coating",
              desc: "Anti-glare, scratch-resistant & blue-cut protection",
            },
            {
              icon: Lock,
              title: "UPI, Card & COD",
              desc: "Flexible & secure checkout options",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by Audience: Men / Women / Child */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Curated eyewear collections for Men, Women, and Children.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 sm:inline-flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {AUDIENCE_CARDS.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="mb-4 flex h-44 items-center justify-center rounded-xl bg-slate-50 p-4">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-32 w-32 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Shop by Shape & Material */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-slate-900">
            Browse by Frame Shape &amp; Material
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STYLE_CHIPS.map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-indigo-300 hover:bg-white"
              >
                <img
                  src={chip.image}
                  alt={chip.label}
                  className="h-14 w-14 rounded-xl bg-white object-contain p-1.5"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {chip.label}
                  </p>
                  <p className="text-xs text-slate-500">{chip.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Popular Frames in Kota
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Top-rated eyeglasses &amp; frames ready for lens fitting.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Browse catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-indigo-600 p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div>
            <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Aadinath Special Offer
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Save ₹250 on orders over ₹2,000
            </h2>
            <p className="mt-2 max-w-xl text-sm text-indigo-100">
              Apply promo code{" "}
              <strong className="font-bold text-white">SAVE250</strong> in your
              shopping cart or use{" "}
              <strong className="font-bold text-white">AADINATH10</strong> for
              10% off orders over ₹1,000.
            </p>
          </div>
          <Link
            href="/products"
            className="shrink-0 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
          >
            Shop Eyewear
          </Link>
        </div>
      </section>
    </div>
  );
}
