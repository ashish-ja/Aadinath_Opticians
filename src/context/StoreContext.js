"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { calculateOrderTotals } from "@/lib/pricing";
import { STORE_CONFIG } from "@/lib/storeConfig";

const StoreContext = createContext(null);

const CART_STORAGE_KEY = "verve_cart_v1";
const ORDERS_STORAGE_KEY = "verve_orders_v1";
const COUPON_STORAGE_KEY = "verve_coupon_v1";

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Hydrate localStorage state safely on client
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) setCouponCode(savedCoupon);
    } catch {
      // Ignore storage read errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(COUPON_STORAGE_KEY, couponCode);
    } catch {
      // Ignore storage write errors
    }
  }, [couponCode, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders, hydrated]);

  // Load authenticated user session from server cookie
  const refreshUser = async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      }
    } catch {
      setUser(null);
    } finally {
      setAuthLoaded(true);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const addToCart = (product, quantity = 1, selectedOption = null) => {
    if (!product.inStock) {
      showToast(`${product.name} is currently Out of Stock.`, "error");
      return;
    }
    const option = selectedOption || product.options?.[0] || "Frame Only";
    const qtyToAdd = Math.max(1, Number(quantity) || 1);

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.selectedOption === option
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        const nextQty = Math.min(
          STORE_CONFIG.maxQtyPerItem,
          updated[existingIndex].quantity + qtyToAdd
        );
        updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || "/products/cateye-plastic.svg",
          inStock: product.inStock,
          selectedOption: option,
          quantity: Math.min(STORE_CONFIG.maxQtyPerItem, qtyToAdd),
        },
      ];
    });

    showToast(`Added "${product.name}" to your cart.`);
  };

  const updateQuantity = (productId, selectedOption, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId, selectedOption);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId && item.selectedOption === selectedOption) {
          return {
            ...item,
            quantity: Math.min(STORE_CONFIG.maxQtyPerItem, nextQuantity),
          };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId, selectedOption) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.id === productId && item.selectedOption === selectedOption)
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode("");
  };

  const saveOrder = (order, receiptToken) => {
    const entry = { ...order, receiptToken };
    setOrders((prev) => [entry, ...prev]);
  };

  const getOrderById = (orderId) => {
    return orders.find((o) => o.id === orderId) || null;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totals = calculateOrderTotals({
    items: cart,
    couponCode,
    shippingMethod: "standard",
  });

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        totals,
        couponCode,
        setCouponCode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        orders,
        saveOrder,
        getOrderById,
        user,
        setUser,
        authLoaded,
        refreshUser,
        cartDrawerOpen,
        setCartDrawerOpen,
        toast,
        showToast,
        hydrated,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium shadow-lg transition-all ${
            toast.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-slate-900 text-white"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{toast.message}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
