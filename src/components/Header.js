"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Glasses,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Frames" },
  { href: "/products?audience=Men", label: "Men" },
  { href: "/products?audience=Women", label: "Women" },
  { href: "/products?audience=Unisex", label: "Unisex" },
  { href: "/products?audience=Child", label: "Kids" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, user, setCartDrawerOpen } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setMobileOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      {/* Announcement Bar */}
      <div className="bg-slate-900 px-4 py-2 text-center text-xs font-medium text-slate-100">
        <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          Free delivery over ₹999 • Use code{" "}
          <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-semibold text-white">
            AADINATH10
          </span>{" "}
          for 10% off • Store: 1-N-22, Vigyan Nagar, Kota
        </span>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Glasses className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Aadinath <span className="text-indigo-600">Opticians</span>
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-500 sm:block">
                Vigyan Nagar • Kota
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.split("?")[0]) &&
                  !link.href.includes("?");
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-indigo-600"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form
            onSubmit={handleSearch}
            className="hidden items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-indigo-500 focus-within:bg-white sm:flex"
          >
            <Search className="mr-2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search cat eye, round, metal..."
              className="w-40 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none md:w-52"
              aria-label="Search eyewear frames"
            />
          </form>

          <Link
            href="/account"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <User className="h-4 w-4 text-slate-600" />
            <span className="hidden sm:inline">
              {user ? user.name.split(" ")[0] : "Account"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            className="relative inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-indigo-600"
            aria-label={`Open shopping cart (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-500 px-1.5 text-xs font-bold text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="mb-3 flex items-center gap-2">
            <div className="flex flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <Search className="mr-2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search cat eye, round, metal..."
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white"
            >
              Go
            </button>
          </form>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              View Full Cart ({cartCount})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
