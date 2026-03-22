import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import type { CartItem } from "@/utils/storage";
import { type ReactNode, createContext, useContext } from "react";

interface AppContextType {
  currentUser: { email: string } | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQty: (id: number, delta: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const cartHook = useCart();

  return (
    <AppContext.Provider value={{ ...auth, ...cartHook }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
