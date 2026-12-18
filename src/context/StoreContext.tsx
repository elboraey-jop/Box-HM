"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SNEAKER_PRODUCTS, type SneakerProduct } from "@/data/products";
import { getShippingCost, STORE_INFO } from "@/data/store";

export type PaymentMethod = "cod" | "vodafone-cash" | "instapay";
export type OrderStatus = "received" | "inspecting" | "shipping" | "delivered";

export interface CartItem {
  product: SneakerProduct;
  size: number;
  qty: number;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  altPhone?: string;
  governorate: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  items: {
    productId: string;
    nameEn: string;
    image: string;
    size: number;
    qty: number;
    price: number;
  }[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  promoCode?: string;
}

export interface DemoUser {
  name: string;
  phone: string;
  governorate: string;
}

interface PlaceOrderPayload {
  customerName: string;
  customerPhone: string;
  altPhone?: string;
  governorate: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: PaymentMethod;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  promoCode: string;
  promoApplied: boolean;
  promoError: string;
  applyPromo: (code: string) => void;
  removePromo: () => void;
  addToCart: (product: SneakerProduct, size: number, qty?: number) => void;
  removeFromCart: (productId: string, size: number) => void;
  updateQty: (productId: string, size: number, qty: number) => void;
  updateItemSize: (productId: string, oldSize: number, newSize: number) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  orders: DemoOrder[];
  placeOrder: (payload: PlaceOrderPayload) => DemoOrder;
  findOrders: (query: string) => DemoOrder[];
  user: DemoUser | null;
  loginDemo: (name: string, phone: string, governorate?: string) => void;
  logoutDemo: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = "sprint_cart_v3";
const WISHLIST_KEY = "sprint_wishlist_v3";
const ORDERS_KEY = "sprint_orders_v3";
const USER_KEY = "sprint_user_v3";

const SEEDED_ORDER: DemoOrder = {
  id: "SPR-1042",
  createdAt: "2026-12-12 · 04:15 PM",
  status: "shipping",
  customerName: "أحمد محمود",
  customerPhone: "01012345678",
  governorate: "الغربية",
  city: "طنطا",
  address: "شارع البحر أمام مستشفى الجامعة",
  paymentMethod: "cod",
  items: [
    {
      productId: SNEAKER_PRODUCTS[0].id,
      nameEn: SNEAKER_PRODUCTS[0].nameEn,
      image: SNEAKER_PRODUCTS[0].image,
      size: 43,
      qty: 1,
      price: SNEAKER_PRODUCTS[0].price,
    },
  ],
  subtotal: SNEAKER_PRODUCTS[0].price,
  discountAmount: 0,
  shippingFee: 50,
  total: SNEAKER_PRODUCTS[0].price + 50,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([
    "jordan-travis-mocha",
    "adidas-campus-black",
  ]);
  const [orders, setOrders] = useState<DemoOrder[]>([SEEDED_ORDER]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) {
        const parsed = JSON.parse(c) as CartItem[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const w = localStorage.getItem(WISHLIST_KEY);
      if (w) {
        const parsed = JSON.parse(w) as string[];
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
      const o = localStorage.getItem(ORDERS_KEY);
      if (o) {
        const parsed = JSON.parse(o) as DemoOrder[];
        if (Array.isArray(parsed) && parsed.length > 0) setOrders(parsed);
      }
      const u = localStorage.getItem(USER_KEY);
      if (u) {
        setUser(JSON.parse(u) as DemoUser);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
  }, [cart, wishlist, orders, user, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const addToCart = (product: SneakerProduct, size: number, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], qty: updated[idx].qty + qty };
        return updated;
      }
      return [...prev, { product, size, qty }];
    });
    showToast(`تمت إضافة ${product.nameEn} (EU ${size}) للسلة`);
  };

  const removeFromCart = (productId: string, size: number) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const updateQty = (productId: string, size: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size
          ? { ...item, qty }
          : item
      )
    );
  };

  const updateItemSize = (
    productId: string,
    oldSize: number,
    newSize: number
  ) => {
    if (oldSize === newSize) return;
    setCart((prev) => {
      const target = prev.find(
        (i) => i.product.id === productId && i.size === oldSize
      );
      if (!target) return prev;
      const existingNew = prev.find(
        (i) => i.product.id === productId && i.size === newSize
      );
      if (existingNew) {
        return prev
          .filter((i) => !(i.product.id === productId && i.size === oldSize))
          .map((i) =>
            i.product.id === productId && i.size === newSize
              ? { ...i, qty: i.qty + target.qty }
              : i
          );
      }
      return prev.map((i) =>
        i.product.id === productId && i.size === oldSize
          ? { ...i, size: newSize }
          : i
      );
    });
    showToast(`تم تغيير المقاس إلى EU ${newSize}`);
  };

  const clearCart = () => {
    setCart([]);
    setPromoApplied(false);
    setPromoCode("");
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? "تمت الإزالة من المفضلة" : "تمت الإضافة للمفضلة");
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const applyPromo = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setPromoError("اكتب كود الخصم الأول");
      return;
    }
    if (clean === STORE_INFO.promoCode) {
      setPromoCode(clean);
      setPromoApplied(true);
      setPromoError("");
      showToast(`تم تفعيل خصم ${STORE_INFO.promoDiscountPercent}% بنجاح`);
    } else {
      setPromoError("الكود غير صحيح — جرّب SPRINT10");
      setPromoApplied(false);
    }
  };

  const removePromo = () => {
    setPromoApplied(false);
    setPromoCode("");
    setPromoError("");
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!promoApplied) return 0;
    return Math.round((subtotal * STORE_INFO.promoDiscountPercent) / 100);
  }, [promoApplied, subtotal]);

  const afterDiscount = Math.max(0, subtotal - discountAmount);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return getShippingCost("القاهرة", afterDiscount);
  }, [cart.length, afterDiscount]);

  const total = afterDiscount + shippingFee;

  const placeOrder = (payload: PlaceOrderPayload): DemoOrder => {
    const computedShipping = getShippingCost(
      payload.governorate,
      afterDiscount
    );
    const newOrder: DemoOrder = {
      id: `SPR-${Math.floor(1100 + Math.random() * 8800)}`,
      createdAt: "الآن — تم التأكيد",
      status: "received",
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      altPhone: payload.altPhone,
      governorate: payload.governorate,
      city: payload.city,
      address: payload.address,
      notes: payload.notes,
      paymentMethod: payload.paymentMethod,
      items: cart.map((item) => ({
        productId: item.product.id,
        nameEn: item.product.nameEn,
        image: item.product.image,
        size: item.size,
        qty: item.qty,
        price: item.product.price,
      })),
      subtotal,
      discountAmount,
      shippingFee: computedShipping,
      total: afterDiscount + computedShipping,
      promoCode: promoApplied ? promoCode : undefined,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const findOrders = (query: string): DemoOrder[] => {
    const q = query.trim().toUpperCase();
    if (!q) return [];
    return orders.filter(
      (o) =>
        o.id.toUpperCase() === q ||
        o.id.toUpperCase().includes(q) ||
        o.customerPhone.replace(/\s+/g, "").includes(query.trim())
    );
  };

  const loginDemo = (name: string, phone: string, governorate = "الغربية") => {
    setUser({ name: name.trim(), phone: phone.trim(), governorate });
    showToast(`أهلاً بيك يا ${name.trim()} في Sprint`);
  };

  const logoutDemo = () => {
    setUser(null);
    showToast("تم تسجيل الخروج");
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        promoCode,
        promoApplied,
        promoError,
        applyPromo,
        removePromo,
        addToCart,
        removeFromCart,
        updateQty,
        updateItemSize,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        placeOrder,
        findOrders,
        user,
        loginDemo,
        logoutDemo,
        cartOpen,
        setCartOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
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
