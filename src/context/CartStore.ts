import { create } from "zustand";

interface CartItem {
  _id: string;
  productId: {
    _id: string;
    name: string;
    price: number;
    image: string;
    stock: number;
  };
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  loading: boolean;
  setItems: (items: CartItem[]) => void;
  setLoading: (loading: boolean) => void;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  loading: false,

  setItems: (items) => set({ items }),
  setLoading: (loading) => set({ loading }),

  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        set({ items: data });
      }
    } catch (error) {
      console.error("Fetch cart error:", error);
    } finally {
      set({ loading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      if (res.ok) {
        await get().fetchCart();
      }
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  },

  updateQuantity: async (itemId, quantity) => {
    try {
      const res = await fetch(`/api/cart/${itemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      if (res.ok) {
        await get().fetchCart();
      }
    } catch (error) {
      console.error("Update quantity error:", error);
    }
  },

  removeItem: async (itemId) => {
    try {
      const res = await fetch(`/api/cart/${itemId}`, { method: "DELETE" });
      if (res.ok) {
        set({ items: get().items.filter((item) => item._id !== itemId) });
      }
    } catch (error) {
      console.error("Remove item error:", error);
    }
  },

  clearCart: () => set({ items: [] }),

  totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

  totalPrice: () =>
    get().items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0
    ),
}));
