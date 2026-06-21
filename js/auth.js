// ============================================================
// auth.js - Authentication: register, login, logout, session
// ============================================================

// ── Register a new user ──
function registerUser(name, email, password) {
  const users = getUsers();

  // Check duplicate email
  if (users.find(u => u.email === email)) {
    return { success: false, message: "Email sudah terdaftar. Gunakan email lain." };
  }

  const newUser = {
    id: "user_" + Date.now(),
    name,
    email,
    password,
    role: "customer",
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem("fm_users", JSON.stringify(users));
  return { success: true, message: "Registrasi berhasil! Silakan login." };
}

// ── Login user ──
function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, message: "Email atau password salah." };
  }

  // Save session (exclude password)
  const session = { id: user.id, name: user.name, email: user.email, role: user.role };
  localStorage.setItem("fm_session", JSON.stringify(session));
  return { success: true, message: "Login berhasil!", user: session };
}

// ── Logout user ──
function logoutUser() {
  localStorage.removeItem("fm_session");
  window.location.href = "index.html";
}

// ── Guard: redirect if not logged in ──
function requireAuth() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

// ── Guard: redirect if not admin ──
function requireAdmin() {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

// ── Redirect if already logged in ──
function redirectIfLoggedIn() {
  const user = getCurrentUser();
  if (user) window.location.href = "index.html";
}

// ── Update navbar UI based on auth state ──
function updateNavAuth() {
  const user = getCurrentUser();
  const guestLinks = document.getElementById("nav-guest");
  const userMenu   = document.getElementById("nav-user");
  const userName   = document.getElementById("nav-username");
  const adminLink  = document.getElementById("nav-admin-link");

  if (user) {
    if (guestLinks) guestLinks.classList.add("hidden");
    if (userMenu)   userMenu.classList.remove("hidden");
    if (userName)   userName.textContent = user.name.split(" ")[0];
    if (adminLink && user.role === "admin") adminLink.classList.remove("hidden");
    else if (adminLink) adminLink.classList.add("hidden");
  } else {
    if (guestLinks) guestLinks.classList.remove("hidden");
    if (userMenu)   userMenu.classList.add("hidden");
  }
}