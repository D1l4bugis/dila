// ============================================================
// cart.js - Cart: add, remove, update, render, badge
// ============================================================

function getCartItems() {
  return JSON.parse(localStorage.getItem("fm_cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("fm_cart", JSON.stringify(cart));
  updateCartBadge();
}

// ── Add product to cart ──
function addToCart(productId, size = "M", quantity = 1) {
  const products = getProducts();
  const product  = products.find(p => p.id === productId);
  if (!product) return;

  const cart     = getCartItems();
  const existing = cart.find(i => i.productId === productId && i.size === size);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      cartId: `${productId}_${size}_${Date.now()}`,
      productId,
      name: product.name,
      image: product.image,
      price: getDiscountedPrice(product.price, product.discount),
      originalPrice: product.price,
      discount: product.discount,
      size,
      quantity,
      category: product.category
    });
  }

  saveCart(cart);
  showToast(`${product.name} ditambahkan ke keranjang!`, "success");
  renderCart();
}

// ── Remove item from cart ──
function removeFromCart(cartId) {
  let cart = getCartItems();
  cart = cart.filter(i => i.cartId !== cartId);
  saveCart(cart);
  renderCart();
}

// ── Update item quantity ──
function updateQuantity(cartId, delta) {
  const cart = getCartItems();
  const item = cart.find(i => i.cartId === cartId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity < 1) {
    removeFromCart(cartId);
    return;
  }

  saveCart(cart);
  renderCart();
}

// ── Compute totals ──
function getCartTotals() {
  const cart     = getCartItems();
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 0 ? 25000 : 0;
  const total    = subtotal + shipping;
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  return { subtotal, shipping, total, itemCount };
}

// ── Update navbar badge ──
function updateCartBadge() {
  const { itemCount } = getCartTotals();
  const badges = document.querySelectorAll(".cart-badge");
  badges.forEach(b => {
    b.textContent = itemCount;
    b.style.display = itemCount > 0 ? "flex" : "none";
  });
}

// ── Render cart sidebar ──
function renderCart() {
  const cartSidebar = document.getElementById("cart-sidebar");
  if (!cartSidebar) return;

  const cart         = getCartItems();
  const cartItems    = document.getElementById("cart-items");
  const cartEmpty    = document.getElementById("cart-empty");
  const cartFooter   = document.getElementById("cart-footer");
  const subtotalEl   = document.getElementById("cart-subtotal");
  const shippingEl   = document.getElementById("cart-shipping");
  const totalEl      = document.getElementById("cart-total");

  const { subtotal, shipping, total } = getCartTotals();

  if (cart.length === 0) {
    if (cartEmpty)  cartEmpty.classList.remove("hidden");
    if (cartFooter) cartFooter.classList.add("hidden");
    if (cartItems)  cartItems.innerHTML = "";
    return;
  }

  if (cartEmpty)  cartEmpty.classList.add("hidden");
  if (cartFooter) cartFooter.classList.remove("hidden");

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = formatPrice(shipping);
  if (totalEl)    totalEl.textContent    = formatPrice(total);

  if (cartItems) {
    cartItems.innerHTML = cart.map(item => `
      <div class="flex gap-3 py-3 border-b border-gray-100 dark:border-gray-700 animate-fade-in">
        <img src="${item.image}" alt="${item.name}"
             class="w-18 h-18 object-cover rounded-xl flex-shrink-0"
             style="width:72px;height:72px;"
             onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&q=60'">
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-gray-900 dark:text-white truncate">${item.name}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Ukuran: ${item.size}</p>
          <p class="text-sm font-bold text-emerald-600 mt-1">${formatPrice(item.price)}</p>
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <button onclick="updateQuantity('${item.cartId}', -1)"
                      class="w-7 h-7 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold transition-colors">−</button>
              <span class="w-6 text-center text-sm font-semibold text-gray-900 dark:text-white">${item.quantity}</span>
              <button onclick="updateQuantity('${item.cartId}', 1)"
                      class="w-7 h-7 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold transition-colors">+</button>
            </div>
            <button onclick="removeFromCart('${item.cartId}')"
                    class="text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }

  updateCartBadge();
}

// ── Toggle cart sidebar ──
function toggleCart() {
  const sidebar  = document.getElementById("cart-sidebar");
  const overlay  = document.getElementById("cart-overlay");
  if (!sidebar) return;
  const isOpen = !sidebar.classList.contains("translate-x-full");
  if (isOpen) {
    sidebar.classList.add("translate-x-full");
    if (overlay) overlay.classList.add("opacity-0", "pointer-events-none");
  } else {
    renderCart();
    sidebar.classList.remove("translate-x-full");
    if (overlay) overlay.classList.remove("opacity-0", "pointer-events-none");
  }
}

// ── Clear cart ──
function clearCart() {
  saveCart([]);
  renderCart();
}