// ============================================================
// data.js - Dummy product data & initial app data
// ============================================================

const PRODUCTS = [
  {
    id: 1,
    name: "Urban Oversized Hoodie",
    category: "hoodie",
    price: 459000,
    discount: 30,
    rating: 4.8,
    stock: 45,
    image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    description: "Hoodie oversized premium dengan bahan fleece tebal. Cocok untuk tampilan kasual sehari-hari maupun street style. Tersedia dalam berbagai ukuran.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 2,
    name: "Essential White Tee",
    category: "kaos",
    price: 189000,
    discount: 0,
    rating: 4.6,
    stock: 120,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    description: "Kaos putih basic premium dari bahan cotton combed 30s. Ringan, nyaman, dan serbaguna. Pilihan tepat untuk tampilan minimalis.",
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 3,
    name: "Vintage Denim Jacket",
    category: "jaket",
    price: 689000,
    discount: 20,
    rating: 4.9,
    stock: 28,
    image: "https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=600&q=80",
    description: "Jaket denim vintage wash premium dengan detail stitching berkualitas tinggi. Tampil edgy dan stylish dengan jaket iconic ini.",
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 4,
    name: "Slim Fit Chino Pants",
    category: "celana",
    price: 379000,
    discount: 15,
    rating: 4.5,
    stock: 60,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    description: "Celana chino slim fit dengan bahan stretch berkualitas. Sempurna untuk tampilan smart casual baik di kantor maupun weekend.",
    sizes: ["28", "30", "32", "34", "36"],
    isNew: false,
    isBestSeller: false
  },
  {
    id: 5,
    name: "Graphic Print Hoodie",
    category: "hoodie",
    price: 529000,
    discount: 25,
    rating: 4.7,
    stock: 33,
    image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80",
    description: "Hoodie dengan graphic print eksklusif. Bahan cotton fleece premium anti-pil. Desain unik yang mencerminkan karakter dan gaya hidup modern.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 6,
    name: "Striped Cotton Tee",
    category: "kaos",
    price: 229000,
    discount: 10,
    rating: 4.4,
    stock: 85,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&q=80",
    description: "Kaos stripe klasik dengan bahan cotton pique premium. Desain timeless yang cocok untuk berbagai kesempatan casual.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    isNew: false,
    isBestSeller: false
  },
  {
    id: 7,
    name: "Windbreaker Jacket",
    category: "jaket",
    price: 799000,
    discount: 0,
    rating: 4.8,
    stock: 20,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    description: "Jaket windbreaker lightweight dengan teknologi water-resistant. Ideal untuk aktivitas outdoor dan tampil sporty di kota.",
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    isBestSeller: false
  },
  {
    id: 8,
    name: "Cargo Wide Leg Pants",
    category: "celana",
    price: 449000,
    discount: 20,
    rating: 4.6,
    stock: 42,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    description: "Celana cargo wide leg dengan banyak kantong fungsional. Tampilan street style yang trendi dengan kenyamanan maksimal.",
    sizes: ["28", "30", "32", "34", "36", "38"],
    isNew: true,
    isBestSeller: true
  },
  {
    id: 9,
    name: "Zip-Up Tech Fleece",
    category: "hoodie",
    price: 589000,
    discount: 0,
    rating: 4.9,
    stock: 15,
    image: "https://images.unsplash.com/photo-1614975058789-41316d55eb2b?w=600&q=80",
    description: "Hoodie zip-up dengan teknologi fleece modern. Ultra ringan namun tetap hangat. Pilihan sempurna untuk tampilan sporty premium.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 10,
    name: "Vintage Wash Tee",
    category: "kaos",
    price: 259000,
    discount: 0,
    rating: 4.5,
    stock: 70,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    description: "Kaos vintage wash dengan efek faded yang unik. Setiap kaos memiliki karakter berbeda. Bahan heavyweight cotton premium.",
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    isBestSeller: false
  },
  {
    id: 11,
    name: "Leather Biker Jacket",
    category: "jaket",
    price: 1299000,
    discount: 35,
    rating: 4.9,
    stock: 10,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    description: "Jaket biker dari bahan PU leather premium berkualitas tinggi. Tampilan bold dan maskulin. Dilengkapi detail zipper dan buckle ikonik.",
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    isBestSeller: true
  },
  {
    id: 12,
    name: "Jogger Sweatpants",
    category: "celana",
    price: 329000,
    discount: 10,
    rating: 4.7,
    stock: 55,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    description: "Celana jogger sweatpants dari bahan fleece lembut. Sempurna untuk hari santai, olahraga ringan, atau tampil athleisure stylish.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false,
    isBestSeller: false
  }
];

// ── Initial dummy orders for admin stats ──
const DUMMY_ORDERS = [
  { id: "ORD001", userId: "user1", total: 1248000, status: "completed", date: "2025-01-10" },
  { id: "ORD002", userId: "user2", total: 689000, status: "completed", date: "2025-01-11" },
  { id: "ORD003", userId: "user3", total: 459000, status: "processing", date: "2025-01-12" },
  { id: "ORD004", userId: "user1", total: 2100000, status: "completed", date: "2025-01-13" },
  { id: "ORD005", userId: "user4", total: 379000, status: "cancelled", date: "2025-01-14" }
];

// ── Init LocalStorage with default data if empty ──
function initData() {
  if (!localStorage.getItem("fm_products")) {
    localStorage.setItem("fm_products", JSON.stringify(PRODUCTS));
  }
  if (!localStorage.getItem("fm_orders")) {
    localStorage.setItem("fm_orders", JSON.stringify(DUMMY_ORDERS));
  }
  if (!localStorage.getItem("fm_cart")) {
    localStorage.setItem("fm_cart", JSON.stringify([]));
  }
  if (!localStorage.getItem("fm_users")) {
    // Default admin account
    localStorage.setItem("fm_users", JSON.stringify([
      {
        id: "admin001",
        name: "Admin",
        email: "admin@fashionmarket.com",
        password: "admin123",
        role: "admin",
        createdAt: new Date().toISOString()
      }
    ]));
  }
}

// ── Getter helpers ──
function getProducts() {
  return JSON.parse(localStorage.getItem("fm_products")) || [];
}

function getUsers() {
  return JSON.parse(localStorage.getItem("fm_users")) || [];
}

function getCart() {
  return JSON.parse(localStorage.getItem("fm_cart")) || [];
}

function getOrders() {
  return JSON.parse(localStorage.getItem("fm_orders")) || [];
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("fm_session")) || null;
}

// ── Formatter ──
function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(price);
}

function getDiscountedPrice(price, discount) {
  return price - (price * discount / 100);
}

initData();