// ============================================================
// admin.js - FashionMark Admin Dashboard
// ============================================================

let editingProductId = null;

// ============================================================
// INIT
// ============================================================

function initAdmin() {
  if (!requireAdmin()) return;

  initDarkModeAdmin();
  renderAdminStats();
  renderProductTable();
  setupAdminForm();
  setupAdminMenu();
}

// ============================================================
// MENU ACTIVE
// ============================================================

function setupAdminMenu() {
  const links = document.querySelectorAll("aside a");

  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => {
        l.classList.remove(
          "bg-black",
          "text-white",
          "dark:bg-white",
          "dark:text-black",
          "font-semibold"
        );
      });

      link.classList.add(
        "bg-black",
        "text-white",
        "dark:bg-white",
        "dark:text-black",
        "font-semibold"
      );
    });
  });
}

// ============================================================
// DARK MODE
// ============================================================

function initDarkModeAdmin() {
  const dark = localStorage.getItem("fm_dark");

  if (dark === "true") {
    document.documentElement.classList.add("dark");
  }
}

function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");

  localStorage.setItem(
    "fm_dark",
    document.documentElement.classList.contains("dark")
  );
}

// ============================================================
// STATS
// ============================================================

function renderAdminStats() {
  const products = getProducts();
  const users    = getUsers();
  const orders   = getOrders();

  const revenue = orders
    .filter(o => o.status === "completed")
    .reduce((sum, order) => sum + order.total, 0);

  setStatEl("stat-products", products.length);
  setStatEl("stat-users", users.length);
  setStatEl("stat-orders", orders.length);
  setStatEl("stat-revenue", formatPrice(revenue));
}

function setStatEl(id, value) {
  const el = document.getElementById(id);

  if (el) {
    el.textContent = value;
  }
}

// ============================================================
// PRODUCT TABLE
// ============================================================

function renderProductTable() {
  const tbody = document.getElementById("admin-product-tbody");

  if (!tbody) return;

  const products = getProducts();

  if (products.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-16 text-center text-gray-400">
          Belum ada produk
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = products.map(product => {

    const discountedPrice = getDiscountedPrice(
      product.price,
      product.discount
    );

    const categoryLabel = {
      hoodie: "Hoodie",
      kaos: "Kaos",
      jaket: "Jaket",
      celana: "Celana"
    }[product.category] || product.category;

    return `
      <tr class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">

        <!-- IMAGE -->
        <td class="px-5 py-4">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="w-14 h-14 object-cover rounded-2xl"
            onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&q=60'"
          >
        </td>

        <!-- NAME -->
        <td class="px-5 py-4">
          <h4 class="font-semibold text-sm">
            ${product.name}
          </h4>

          <p class="text-xs text-gray-400 mt-1">
            ${categoryLabel}
          </p>
        </td>

        <!-- PRICE -->
        <td class="px-5 py-4 text-sm">
          ${formatPrice(discountedPrice)}
        </td>

        <!-- DISCOUNT -->
        <td class="px-5 py-4">
          ${
            product.discount > 0
              ? `
                <span class="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold px-2 py-1 rounded-lg">
                  -${product.discount}%
                </span>
              `
              : `<span class="text-gray-400 text-xs">—</span>`
          }
        </td>

        <!-- STOCK -->
        <td class="px-5 py-4">
          <span class="
            text-sm font-bold
            ${
              product.stock > 10
                ? "text-emerald-500"
                : product.stock > 0
                ? "text-yellow-500"
                : "text-red-500"
            }
          ">
            ${product.stock}
          </span>
        </td>

        <!-- RATING -->
        <td class="px-5 py-4">
          <div class="flex items-center gap-1">
            ${renderStars(product.rating)}
          </div>
        </td>

        <!-- ACTION -->
        <td class="px-5 py-4">

          <div class="flex items-center justify-center gap-2">

            <!-- EDIT -->
            <button
              onclick="editProduct(${product.id})"
              class="p-2 rounded-xl text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
            >
              ✏️
            </button>

            <!-- DELETE -->
            <button
              onclick="deleteProduct(${product.id})"
              class="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
            >
              🗑️
            </button>

          </div>

        </td>

      </tr>
    `;
  }).join("");
}

// ============================================================
// STARS
// ============================================================

function renderStars(rating = 5) {
  let html = "";

  for (let i = 1; i <= 5; i++) {
    html += `
      <span class="${
        i <= Math.round(rating)
          ? "text-yellow-400"
          : "text-gray-300"
      }">
        ★
      </span>
    `;
  }

  return html;
}

// ============================================================
// MODAL
// ============================================================

function openProductModal_admin() {
  editingProductId = null;

  document.getElementById("admin-modal-title").textContent =
    "Tambah Produk";

  document.getElementById("admin-product-form").reset();

  document
    .getElementById("admin-product-modal")
    .classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

function closeAdminModal() {
  document
    .getElementById("admin-product-modal")
    .classList.add("hidden");

  document.body.style.overflow = "";
}

// ============================================================
// EDIT
// ============================================================

function editProduct(productId) {

  const products = getProducts();

  const product = products.find(p => p.id === productId);

  if (!product) return;

  editingProductId = productId;

  document.getElementById("admin-modal-title").textContent =
    "Edit Produk";

  document.getElementById("ap-name").value        = product.name;
  document.getElementById("ap-category").value    = product.category;
  document.getElementById("ap-price").value       = product.price;
  document.getElementById("ap-discount").value    = product.discount;
  document.getElementById("ap-stock").value       = product.stock;
  document.getElementById("ap-rating").value      = product.rating;
  document.getElementById("ap-image").value       = product.image;
  document.getElementById("ap-description").value = product.description;

  document
    .getElementById("admin-product-modal")
    .classList.remove("hidden");

  document.body.style.overflow = "hidden";
}

// ============================================================
// DELETE
// ============================================================

function deleteProduct(productId) {

  const confirmDelete = confirm(
    "Yakin ingin menghapus produk ini?"
  );

  if (!confirmDelete) return;

  let products = getProducts();

  products = products.filter(
    product => product.id !== productId
  );

  localStorage.setItem(
    "fm_products",
    JSON.stringify(products)
  );

  renderProductTable();
  renderAdminStats();

  showToast("Produk berhasil dihapus!", "success");
}

// ============================================================
// FORM SUBMIT
// ============================================================

function setupAdminForm() {

  const form = document.getElementById(
    "admin-product-form"
  );

  if (!form) return;

  form.addEventListener("submit", e => {

    e.preventDefault();

    const name        = document.getElementById("ap-name").value.trim();
    const category    = document.getElementById("ap-category").value;
    const price       = parseInt(document.getElementById("ap-price").value);
    const discount    = parseInt(document.getElementById("ap-discount").value) || 0;
    const stock       = parseInt(document.getElementById("ap-stock").value);
    const rating      = parseFloat(document.getElementById("ap-rating").value) || 5;
    const image       = document.getElementById("ap-image").value.trim();
    const description = document.getElementById("ap-description").value.trim();

    // VALIDATION
    if (
      !name ||
      !category ||
      !price ||
      stock < 0 ||
      !description
    ) {
      showToast("Lengkapi semua data produk.", "error");
      return;
    }

    let products = getProducts();

    // EDIT
    if (editingProductId) {

      const index = products.findIndex(
        p => p.id === editingProductId
      );

      if (index !== -1) {

        products[index] = {
          ...products[index],
          name,
          category,
          price,
          discount,
          stock,
          rating,
          image:
            image ||
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
          description
        };
      }

      showToast(
        "Produk berhasil diupdate!",
        "success"
      );

    } else {

      // ADD
      const newProduct = {
        id: Date.now(),

        name,
        category,
        price,
        discount,
        stock,
        rating,

        image:
          image ||
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",

        description,

        sizes: ["S", "M", "L", "XL"],

        isNew: true,
        isBestSeller: false
      };

      products.push(newProduct);

      showToast(
        "Produk berhasil ditambahkan!",
        "success"
      );
    }

    localStorage.setItem(
      "fm_products",
      JSON.stringify(products)
    );

    closeAdminModal();

    renderProductTable();
    renderAdminStats();
  });
}

// ============================================================
// LOGOUT
// ============================================================

function logoutAdmin() {
  logoutUser();
}