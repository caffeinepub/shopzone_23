export interface User {
  email: string;
  password: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  address: {
    name: string;
    address: string;
    phone: string;
  };
}

const KEYS = {
  users: "shopzone_users",
  currentUser: "shopzone_currentUser",
  cart: "shopzone_cart",
  orders: "shopzone_orders",
};

// Users
export function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.users) || "[]");
  } catch {
    return [];
  }
}

export function saveUser(user: User): boolean {
  const users = getUsers();
  if (users.find((u) => u.email === user.email)) return false;
  users.push(user);
  localStorage.setItem(KEYS.users, JSON.stringify(users));
  return true;
}

export function validateUser(email: string, password: string): boolean {
  const users = getUsers();
  return !!users.find((u) => u.email === email && u.password === password);
}

// Current User
export function getCurrentUser(): { email: string } | null {
  try {
    return JSON.parse(localStorage.getItem(KEYS.currentUser) || "null");
  } catch {
    return null;
  }
}

export function setCurrentUser(user: { email: string } | null): void {
  if (user) {
    localStorage.setItem(KEYS.currentUser, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.currentUser);
  }
}

// Cart
export function getCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.cart) || "[]");
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  localStorage.setItem(KEYS.cart, JSON.stringify(cart));
}

export function addToCart(
  item: Omit<CartItem, "quantity">,
  quantity = 1,
): CartItem[] {
  const cart = getCart();
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...item, quantity });
  }
  saveCart(cart);
  return cart;
}

export function updateCartItemQty(id: number, delta: number): CartItem[] {
  const cart = getCart();
  const item = cart.find((c) => c.id === id);
  if (item) {
    item.quantity = Math.max(1, item.quantity + delta);
  }
  saveCart(cart);
  return cart;
}

export function removeFromCart(id: number): CartItem[] {
  const cart = getCart().filter((c) => c.id !== id);
  saveCart(cart);
  return cart;
}

export function clearCart(): void {
  localStorage.removeItem(KEYS.cart);
}

// Orders
export function getOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(KEYS.orders) || "[]");
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(KEYS.orders, JSON.stringify(orders));
}
