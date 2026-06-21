// ============================================================
// ui.js - Shared UI: toast, dark mode, navbar, search, modal
// ============================================================

// ── Toast Notification ──
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container") || createToastContainer();
  const colors = {
    success: "bg-emerald-500",
    error:   "bg-red-500",
    warning: "bg-yellow-500",
    info:    "bg-blue-500"
  };
  const icons = {
    success: "✓",
    error:   "✕",
    warning: "⚠",
    info:    "ℹ"
  };

  const toast = document.createElement("div");
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl text-white text-sm font-medium shadow-xl
    ${colors[type]} transform translate-x-full transition-all duration-300`;
  toast.innerHTML = `
    <span class="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold flex-shrink-0">${icons[type]}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.remove("translate-x-full"));
  });

  setTimeout(() => {
    toast.classList.add("translate-x-full", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const div = document.createElement("div");
  div.id = "toast-container";
  div.className = "fixed top-5 right-5 z-[9999] flex flex-col gap-2";
  document.body.appendChild(div);
  return div;
}

// ── Dark Mode ──
function initDarkMode() {
  const saved = localStorage.getItem("fm_darkmode");
  if (saved === "true" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
  }
  updateDarkModeToggle();
}

function toggleDarkMode() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("fm_darkmode", isDark);
  updateDarkModeToggle();
}

function updateDarkModeToggle() {
  const isDark = document.documentElement.classList.contains("dark");
  const toggles = document.querySelectorAll(".dark-mode-toggle");
  toggles.forEach(t => {
    t.innerHTML = isDark
      ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`
      : `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`;
  });
}

// ── Mobile Menu ──
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  if (!menu) return;
  menu.classList.toggle("hidden");
}

// ── Smooth scroll ──
function smoothScroll(target) {
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

// ── Loading button animation ──
function setButtonLoading(btn, loading, text = "Loading...") {
  if (loading) {
    btn.disabled = true;
    btn.dataset.original = btn.innerHTML;
    btn.innerHTML = `<svg class="animate-spin w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.original || text;
  }
}

// ── Star rating renderer ──
function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += `<svg class="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    } else {
      stars += `<svg class="w-3.5 h-3.5 text-gray-300 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    }
  }
  return `<div class="flex items-center gap-0.5">${stars}</div>`;
}

// ── Skeleton loader ──
function renderSkeletons(container, count = 8) {
  if (!container) return;
  container.innerHTML = Array(count).fill(0).map(() => `
    <div class="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div class="bg-gray-200 dark:bg-gray-700 h-64"></div>
      <div class="p-4 space-y-3">
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
        <div class="h-9 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
      </div>
    </div>
  `).join("");
}

// ── Product card renderer ──
function renderProductCard(product) {
  const discountedPrice = getDiscountedPrice(product.price, product.discount);
  const stockStatus = product.stock > 10
    ? `<span class="text-emerald-500 text-xs font-medium">● Tersedia</span>`
    : product.stock > 0
    ? `<span class="text-yellow-500 text-xs font-medium">● Stok terbatas</span>`
    : `<span class="text-red-500 text-xs font-medium">● Habis</span>`;

  return `
    <div class="product-card group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm
                hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
      <div class="relative overflow-hidden bg-gray-50 dark:bg-gray-700">
        <img src="${product.image}" alt="${product.name}"
             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
             onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=60'">

        <!-- Badges -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5">
          ${product.discount > 0 ? `<span class="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg">-${product.discount}%</span>` : ""}
          ${product.isNew ? `<span class="bg-black text-white text-xs font-bold px-2 py-0.5 rounded-lg">NEW</span>` : ""}
          ${product.isBestSeller ? `<span class="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg">BEST</span>` : ""}
        </div>

        <!-- Quick actions overlay -->
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <button onclick="openProductModal(${product.id})"
                  class="bg-white text-black text-sm font-semibold px-4 py-2 rounded-xl shadow-lg
                         hover:bg-gray-100 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
            Quick View
          </button>
        </div>
      </div>

      <div class="p-4">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">${product.name}</h3>
          ${stockStatus}
        </div>

        <div class="flex items-center gap-1 mb-2">
          ${renderStars(product.rating)}
          <span class="text-xs text-gray-500 dark:text-gray-400">(${product.rating})</span>
        </div>

        <div class="flex items-center gap-2 mb-3">
          <span class="text-base font-bold text-gray-900 dark:text-white">${formatPrice(discountedPrice)}</span>
          ${product.discount > 0 ? `<span class="text-xs text-gray-400 line-through">${formatPrice(product.price)}</span>` : ""}
        </div>

        <button onclick="addToCart(${product.id})"
                ${product.stock === 0 ? "disabled" : ""}
                class="w-full bg-black dark:bg-white text-white dark:text-black text-sm font-semibold py-2.5 rounded-xl
                       hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 active:scale-95
                       disabled:opacity-50 disabled:cursor-not-allowed">
          ${product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
        </button>
      </div>
    </div>
  `;
}

// ── Product Detail Modal ──
let currentProduct = null;

function openProductModal(productId) {
  const products = getProducts();
  const product  = products.find(p => p.id === productId);
  if (!product) return;
  currentProduct = product;

  const modal = document.getElementById("product-modal");
  if (!modal) return;

  const discountedPrice = getDiscountedPrice(product.price, product.discount);

  document.getElementById("modal-image").src = product.image;
  document.getElementById("modal-name").textContent = product.name;
  document.getElementById("modal-price").textContent = formatPrice(discountedPrice);
  document.getElementById("modal-description").textContent = product.description;
  document.getElementById("modal-stock").textContent = `Stok: ${product.stock}`;
  document.getElementById("modal-rating-stars").innerHTML = renderStars(product.rating);
  document.getElementById("modal-rating-num").textContent = `${product.rating} / 5`;

  const origPrice = document.getElementById("modal-original-price");
  if (product.discount > 0) {
    origPrice.textContent = formatPrice(product.price);
    origPrice.classList.remove("hidden");
    document.getElementById("modal-discount").textContent = `-${product.discount}%`;
    document.getElementById("modal-discount").classList.remove("hidden");
  } else {
    origPrice.classList.add("hidden");
    document.getElementById("modal-discount").classList.add("hidden");
  }

  // Render sizes
  const sizesEl = document.getElementById("modal-sizes");
  sizesEl.innerHTML = product.sizes.map(s => `
    <button onclick="selectModalSize(this, '${s}')"
            class="size-btn px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium
                   text-gray-700 dark:text-gray-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white
                   transition-colors">
      ${s}
    </button>
  `).join("");

  document.getElementById("modal-qty").value = 1;
  document.getElementById("modal-selected-size").value = "";

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function selectModalSize(btn, size) {
  document.querySelectorAll(".size-btn").forEach(b => {
    b.classList.remove("bg-black", "text-white", "border-black", "dark:bg-white", "dark:text-black");
  });
  btn.classList.add("bg-black", "text-white", "border-black");
  document.getElementById("modal-selected-size").value = size;
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function modalAddToCart() {
  if (!currentProduct) return;
  const size = document.getElementById("modal-selected-size").value || currentProduct.sizes[0];
  const qty  = parseInt(document.getElementById("modal-qty").value) || 1;
  addToCart(currentProduct.id, size, qty);
  closeProductModal();
  toggleCart();
}

function changeModalQty(delta) {
  const input = document.getElementById("modal-qty");
  const newVal = Math.max(1, parseInt(input.value) + delta);
  input.value = newVal;
}

// ── Global init ──
document.addEventListener("DOMContentLoaded", () => {
  initDarkMode();
  updateNavAuth();
  updateCartBadge();

  // Close modal on backdrop click
  document.getElementById("product-modal")?.addEventListener("click", function(e) {
    if (e.target === this) closeProductModal();
  });

  // Cart overlay click
  document.getElementById("cart-overlay")?.addEventListener("click", toggleCart);

  // User dropdown
  const userBtn = document.getElementById("user-dropdown-btn");
  const userDrop = document.getElementById("user-dropdown");
  userBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    userDrop?.classList.toggle("hidden");
  });
  document.addEventListener("click", () => userDrop?.classList.add("hidden"));
});