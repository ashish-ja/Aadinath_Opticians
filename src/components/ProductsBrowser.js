"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  AUDIENCES,
  MATERIALS,
  SHAPES,
  filterAndSortProducts,
} from "@/lib/products";

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-1200", label: "Under ₹1,200", min: 0, max: 1199 },
  { id: "1200-1800", label: "₹1,200 – ₹1,800", min: 1200, max: 1800 },
  { id: "over-1800", label: "Over ₹1,800", min: 1801, max: Infinity },
];

export default function ProductsBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [audience, setAudience] = useState(
    searchParams.get("audience") || searchParams.get("category") || "All"
  );
  const [shape, setShape] = useState(searchParams.get("shape") || "All");
  const [material, setMaterial] = useState(
    searchParams.get("material") || "All"
  );
  const [priceRange, setPriceRange] = useState("all");
  const [sort, setSort] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Sync URL query param updates
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setAudience(
      searchParams.get("audience") || searchParams.get("category") || "All"
    );
    setShape(searchParams.get("shape") || "All");
    setMaterial(searchParams.get("material") || "All");
  }, [searchParams]);

  const syncUrl = ({ nextQuery, nextAudience, nextShape, nextMaterial }) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextAudience !== "All") params.set("audience", nextAudience);
    if (nextShape !== "All") params.set("shape", nextShape);
    if (nextMaterial !== "All") params.set("material", nextMaterial);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const selectedRange =
    PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0];

  const products = filterAndSortProducts({
    query,
    audience,
    shape,
    material,
    minPrice: selectedRange.min,
    maxPrice: selectedRange.max,
    sort,
    inStockOnly,
  });

  const resetFilters = () => {
    setQuery("");
    setAudience("All");
    setShape("All");
    setMaterial("All");
    setPriceRange("all");
    setSort("featured");
    setInStockOnly(false);
    router.replace("/products", { scroll: false });
  };

  const hasActiveFilter =
    query ||
    audience !== "All" ||
    shape !== "All" ||
    material !== "All" ||
    priceRange !== "all" ||
    inStockOnly;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {audience === "All" ? "All Eyewear & Frames" : `${audience}'s Eyewear`}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Showing {products.length} frame{products.length === 1 ? "" : "s"}
            {shape !== "All" ? ` • ${shape}` : ""}
            {material !== "All" ? ` • ${material}` : ""}
            {query ? ` matching "${query}"` : ""}
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frame, shape, material..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
              aria-label="Filter products by keyword"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Multi-Facet Filter Bar: Audience + Shape + Material */}
      <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-6">
          {/* Audience */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              For:
            </span>
            {AUDIENCES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setAudience(item);
                  syncUrl({
                    nextQuery: query,
                    nextAudience: item,
                    nextShape: shape,
                    nextMaterial: material,
                  });
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                  audience === item
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item === "Child" ? "Child / Kids" : item}
              </button>
            ))}
          </div>

          {/* Shape */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Shape:
            </span>
            {SHAPES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setShape(item);
                  syncUrl({
                    nextQuery: query,
                    nextAudience: audience,
                    nextShape: item,
                    nextMaterial: material,
                  });
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                  shape === item
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Material */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Material:
            </span>
            {MATERIALS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setMaterial(item);
                  syncUrl({
                    nextQuery: query,
                    nextAudience: audience,
                    nextShape: shape,
                    nextMaterial: item,
                  });
                }}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                  material === item
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Stock */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Price:</span>
            </div>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
              aria-label="Filter by price range"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              In stock only
            </label>
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              <X className="h-3.5 w-3.5" />
              Clear All Filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-base font-semibold text-slate-900">
            No frames matched your filters
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your shape, material, or price filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
