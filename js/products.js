// ============================================================
// products.js - Product listing: search, filter, sort, render
// ============================================================

let activeCategory = "all";
let activeSortBy   = "default";
let searchQuery    = "";

// ── Main render function ──
function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  let products = getProducts();

  // Filter by category
  if (activeCategory !== "all") {
    products = products.filter(p => p.category === activeCategory);
  }

  // Filter by search query
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (activeSortBy) {
    case "price-low":
      products.sort((a, b) => getDiscountedPrice(a.price, a.discount) - getDiscountedPrice(b.price, b.discount));
      break;
    case "price-high":
      products.sort((a, b) => getDiscountedPrice(b.price, b.discount) - getDiscountedPrice(a.price, a.discount));
      break;
    case "newest":
      products.sort((a, b) => b.id - a.id);
      break;
    case "rating":
      products.sort((a, b) => b.rating - a.rating);
      break;
  }

  // Update count
  const countEl = document.getElementById("product-count");
  if (countEl) countEl.textContent = `${products.length} produk`;

  // Show skeleton then render
  renderSkeletons(container, 8);
  setTimeout(() => {
    if (products.length === 0) {
      container.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-20 text-center">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">Produk tidak ditemukan</h3>
          <p class="text-gray-400 dark:text-gray-500 mb-6">Coba kata kunci atau filter yang berbeda</p>
          <button onclick="resetFilters()" class="bg-black text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
            Reset Filter
          </button>
        </div>
      `;
      return;
    }
    container.innerHTML = products.map(renderProductCard).join("");
  }, 500);
}

function resetFilters() {
  activeCategory = "all";
  activeSortBy   = "default";
  searchQuery    = "";
  document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active-category"));
  document.querySelector('[data-category="all"]')?.classList.add("active-category");
  const sortEl = document.getElementById("sort-select");
  if (sortEl) sortEl.value = "default";
  const searchEl = document.getElementById("search-input");
  if (searchEl) searchEl.value = "";
  renderProducts();
}

// ── Init product page ──
function initProductPage() {
  renderProducts();

  // Category filter buttons
  document.querySelectorAll(".category-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active-category"));
      btn.classList.add("active-category");
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  // Sort select
  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    activeSortBy = e.target.value;
    renderProducts();
  });

  // Search
  let searchTimeout;
  document.getElementById("search-input")?.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value;
      renderProducts();
    }, 300);
  });

  // Navbar search
  document.getElementById("nav-search-input")?.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      searchQuery = e.target.value;
      // Sync with product page if visible
      const pageSearch = document.getElementById("search-input");
      if (pageSearch) pageSearch.value = e.target.value;
      renderProducts();
    }, 300);
  });
}