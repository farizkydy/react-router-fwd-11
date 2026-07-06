// Mock backend in-memory untuk aplikasi latihan React Routing.
// Tidak ada server nyata — semua data ada di memori modul ini.
// Delay artifisial mensimulasikan latency jaringan supaya caching
// (branch 04) terasa bedanya di Network tab.

const NETWORK_DELAY = 400; // ms

function delay(ms = NETWORK_DELAY) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ----------------------------- Data -----------------------------

const PRODUCTS = [
  { id: "p-01", name: "Keyboard Mekanik 75%", price: 850000, category: "keyboard", emoji: "⌨️", description: "Layout 75%, hot-swappable, RGB per-key." },
  { id: "p-02", name: "Keyboard TKL Wireless", price: 1200000, category: "keyboard", emoji: "⌨️", description: "Bluetooth & 2.4G, battery 4000mAh." },
  { id: "p-03", name: "Mouse Optik 26K DPI", price: 620000, category: "mouse", emoji: "🖱️", description: "Sensor presisi, 8 tombol programmable." },
  { id: "p-04", name: "Mouse Pad XL", price: 95000, category: "mouse", emoji: "🖱️", description: "Permukaan kain, anti-slip, 90x40cm." },
  { id: "p-05", name: "Monitor 27\" 144Hz", price: 3100000, category: "monitor", emoji: "🖥️", description: "IPS 2K, adaptive-sync, bezel tipis." },
  { id: "p-06", name: "Headset Stereo USB", price: 480000, category: "audio", emoji: "🎧", description: "Mic noise-cancelling, surround 7.1." },
];

const ORDERS = [
  { id: "ORD-1001", date: "2026-06-21", status: "paid", total: 1470000, items: [{ productId: "p-01", name: "Keyboard Mekanik 75%", qty: 1, price: 850000 }, { productId: "p-04", name: "Mouse Pad XL", qty: 1, price: 95000 }] },
  { id: "ORD-1002", date: "2026-06-25", status: "pending", total: 3100000, items: [{ productId: "p-05", name: "Monitor 27\" 144Hz", qty: 1, price: 3100000 }] },
  { id: "ORD-1003", date: "2026-07-01", status: "paid", total: 1100000, items: [{ productId: "p-03", name: "Mouse Optik 26K DPI", qty: 1, price: 620000 }, { productId: "p-06", name: "Headset Stereo USB", qty: 1, price: 480000 }] },
  { id: "ORD-1004", date: "2026-07-04", status: "cancelled", total: 1200000, items: [{ productId: "p-02", name: "Keyboard TKL Wireless", qty: 1, price: 1200000 }] },
];

// ----------------------------- Users (mock DB) -----------------------------
// Dipakai untuk autentikasi di branch 02 (mock) & branch 03 (real).

const USERS = {
  "admin@shop.test": { password: "admin123", user: { id: "u-1", name: "Andi Admin", email: "admin@shop.test", role: "admin" } },
  "editor@shop.test": { password: "editor123", user: { id: "u-2", name: "Eka Editor", email: "editor@shop.test", role: "editor" } },
  "user@shop.test": { password: "user123", user: { id: "u-3", name: "Umar User", email: "user@shop.test", role: "user" } },
};

// ----------------------------- Products -----------------------------

export async function fetchProducts() {
  await delay();
  return PRODUCTS;
}

export async function fetchProduct(id) {
  await delay();
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`Produk "${id}" tidak ditemukan`);
  return product;
}

// ----------------------------- Orders -----------------------------

export async function fetchOrders() {
  await delay();
  return ORDERS;
}

export async function fetchOrder(id) {
  await delay();
  const order = ORDERS.find((o) => o.id === id);
  if (!order) throw new Error(`Order "${id}" tidak ditemukan`);
  return order;
}

// ----------------------------- Auth -----------------------------
// Token format: mock-token-<role>-<timestamp>

export async function loginApi({ email, password }) {
  await delay();
  const entry = USERS[String(email).toLowerCase()];
  if (!entry || entry.password !== password) {
    throw new Error("Email atau password salah");
  }
  const token = `mock-token-${entry.user.role}-${Date.now()}`;
  return { token, user: entry.user };
}

export async function fetchProfileApi(token) {
  await delay();
  if (!token || !token.startsWith("mock-token-")) {
    throw new Error("Token tidak valid");
  }
  const role = token.split("-")[2];
  const user = Object.values(USERS).find((e) => e.user.role === role)?.user;
  if (!user) throw new Error("Token tidak valid");
  return user;
}

// ----------------------------- Util -----------------------------

export function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
