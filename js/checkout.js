// ============================================================
// checkout.js - Checkout form + Stripe integration
// ============================================================

function initCheckout() {
  const cart = getCartItems();

  if (cart.length === 0) {
    window.location.href = "index.html";
    return;
  }

  renderCheckoutSummary();
  setupCheckoutForm();
}

// ── Render order summary sidebar ──
function renderCheckoutSummary() {
  const summaryEl = document.getElementById("checkout-summary");
  if (!summaryEl) return;

  const cart = getCartItems();
  const { subtotal, shipping, total } = getCartTotals();

  summaryEl.innerHTML = `
    <div class="space-y-3 mb-6">
      ${cart.map(item => `
        <div class="flex items-center gap-3">
          <img src="${item.image}" alt="${item.name}"
               class="w-14 h-14 object-cover rounded-xl flex-shrink-0"
               onerror="this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&q=60'">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-900 dark:text-white truncate">${item.name}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">Ukuran: ${item.size} × ${item.quantity}</p>
          </div>
          <p class="text-sm font-bold text-gray-900 dark:text-white">${formatPrice(item.price * item.quantity)}</p>
        </div>
      `).join("")}
    </div>
    <div class="border-t border-gray-200 dark:border-gray-600 pt-4 space-y-2">
      <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Subtotal</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Ongkos Kirim</span>
        <span>${shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
      </div>
      <div class="flex justify-between text-base font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-600">
        <span>Total</span>
        <span>${formatPrice(total)}</span>
      </div>
    </div>
  `;
}

// ── Form validation and Stripe checkout ──
function setupCheckoutForm() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name     = document.getElementById("co-name").value.trim();
    const phone    = document.getElementById("co-phone").value.trim();
    const address  = document.getElementById("co-address").value.trim();
    const city     = document.getElementById("co-city").value.trim();
    const province = document.getElementById("co-province").value.trim();
    const postcode = document.getElementById("co-postcode").value.trim();

    if (!name || !phone || !address || !city || !province || !postcode) {
      showToast("Lengkapi semua field terlebih dahulu.", "error");
      return;
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      showToast("Nomor telepon tidak valid.", "error");
      return;
    }
    if (!/^\d{5}$/.test(postcode)) {
      showToast("Kode pos harus 5 digit.", "error");
      return;
    }

    // Save shipping info
    const shippingInfo = { name, phone, address, city, province, postcode };
    localStorage.setItem("fm_shipping", JSON.stringify(shippingInfo));

    // Simulate Stripe redirect
    const btn = form.querySelector('button[type="submit"]');
    setButtonLoading(btn, true);

    await new Promise(r => setTimeout(r, 1500));

    // Save order to localStorage before redirect
    const cart  = getCartItems();
    const { total } = getCartTotals();
    const orders = getOrders();
    const newOrder = {
      id: "ORD" + Date.now(),
      userId: getCurrentUser()?.id || "guest",
      items: cart,
      shipping: shippingInfo,
      total,
      status: "completed",
      date: new Date().toISOString().split("T")[0]
    };
    orders.push(newOrder);
    localStorage.setItem("fm_orders", JSON.stringify(orders));

    // Stripe test mode simulation
    // In production, replace with real Stripe session
    stripeCheckout(total);
  });
}

// ── Stripe Checkout Simulation ──
function stripeCheckout(totalAmount) {
  // STRIPE TEST MODE
  // In a real app you would:
  // 1. POST to your backend to create a Stripe Checkout Session
  // 2. Redirect to session.url
  // Here we simulate with a delay and redirect

  // Stripe test publishable key (dummy)
  const STRIPE_TEST_KEY = "pk_test_51234567890abcdefghijklmnopqrstuvwxyz";

  showToast("Menghubungkan ke Stripe...", "info");

  // Simulate Stripe redirect (90% success in test mode)
  setTimeout(() => {
    const succeed = Math.random() > 0.1;

    if (succeed) {
      clearCart();
      localStorage.removeItem("fm_shipping");
      window.location.href = "success.html";
    } else {
      window.location.href = "cancel.html";
    }
  }, 2000);

  /* --- REAL STRIPE IMPLEMENTATION ---
  const stripe = Stripe(STRIPE_TEST_KEY);

  // Your backend creates a session and returns the sessionId
  fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: getCartItems(),
      success_url: window.location.origin + '/success.html',
      cancel_url:  window.location.origin + '/cancel.html'
    })
  })
  .then(res => res.json())
  .then(session => stripe.redirectToCheckout({ sessionId: session.id }))
  .catch(err => showToast("Gagal menghubungkan ke Stripe.", "error"));
  ------------------------------------ */
}