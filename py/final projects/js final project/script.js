// ============================================
// CONFIGURATION
// ============================================
// IMPORTANT: Update this URL to match your backend server address
// Examples:
//   - Local: "http://localhost:3000/api"
//   - Remote: "https://api.yourserver.com/api"
// The server MUST have CORS enabled to accept requests from this frontend
const API_BASE_URL = "http://localhost:3000/api";

let authToken = localStorage.getItem("authToken");
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

// ============================================
// STATE & VARIABLES
// ============================================
let cart = [];
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;
let categories = [];
let brands = [];

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Show notification toast
 */
function showNotification(message, type = "info") {
  const notification = document.getElementById("notification");
  notification.textContent = message;
  notification.className = `notification show ${type}`;

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

/**
 * Update server connection status
 */
function updateServerStatus(isConnected, message = "") {
  const serverStatus = document.getElementById("serverStatus");
  if (isConnected) {
    serverStatus.style.display = "none";
  } else {
    document.getElementById("serverStatusText").textContent =
      message || `Cannot reach server at ${API_BASE_URL}`;
    serverStatus.style.display = "flex";
  }
}

/**
 * Format price
 */
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/**
 * Generate star rating
 */
function generateStars(rating) {
  if (!rating) return "★★★★★";
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  return "★".repeat(fullStars) + "☆".repeat(emptyStars);
}

/**
 * Make API request
 */
async function apiRequest(endpoint, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (authToken) {
    headers["Authorization"] = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      logout();
      showNotification("Session expired. Please log in again.", "error");
      return null;
    }

    if (response.status === 0 || !response.ok) {
      const contentType = response.headers.get("content-type");
      let errorMessage = "Server connection failed";

      try {
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          errorMessage = data.message || data.error || errorMessage;
        } else {
          const text = await response.text();
          if (text) {
            errorMessage = text.substring(0, 100);
          }
        }
      } catch (e) {
        console.error("Error parsing response:", e);
      }

      showNotification(errorMessage, "error");
      console.error(
        `API Error [${response.status}]: ${endpoint}`,
        errorMessage,
      );
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Connection Error:", error);

    let errorMsg = "Failed to connect to server";
    if (error instanceof TypeError) {
      if (error.message.includes("Failed to fetch")) {
        errorMsg = `Cannot reach server at ${API_BASE_URL}. Please check your backend is running.`;
        updateServerStatus(false, errorMsg);
      } else if (error.message.includes("CORS")) {
        errorMsg =
          "CORS error: Backend may not allow requests from this domain";
        updateServerStatus(false, errorMsg);
      }
    }

    showNotification(errorMsg, "error");
    return null;
  }
}

// ============================================
// PRODUCT FUNCTIONS
// ============================================

/**
 * Load all products
 */
async function loadProducts(pageIndex = 0) {
  const loadingSpinner = document.getElementById("loadingSpinner");
  loadingSpinner.style.display = "flex";

  const data = await apiRequest(
    `/shop/products/all?page_index=${pageIndex}&page_size=${productsPerPage}`,
  );

  if (data && data.content) {
    allProducts = data.content;
    filteredProducts = [...allProducts];
    renderProducts();
    updateServerStatus(true);
  } else {
    updateServerStatus(false);
  }

  loadingSpinner.style.display = "none";
}

/**
 * Load categories
 */
async function loadCategories() {
  const data = await apiRequest("/shop/products/categories");

  if (data) {
    categories = data;
    renderCategories();
  }
}

/**
 * Load brands
 */
async function loadBrands() {
  const data = await apiRequest("/shop/products/brands");

  if (data) {
    brands = data;
    renderBrands();
  }
}

/**
 * Search products
 */
async function searchProducts(keywords, filters = {}) {
  const params = new URLSearchParams({
    page_index: 0,
    page_size: productsPerPage,
    keywords: keywords || "",
    ...filters,
  });

  const data = await apiRequest(`/shop/products/search?${params}`);

  if (data && data.content) {
    filteredProducts = data.content;
    renderProducts();
  }
}

/**
 * Get products by category
 */
async function getProductsByCategory(categoryId) {
  const data = await apiRequest(
    `/shop/products/category/${categoryId}?page_index=0&page_size=${productsPerPage}`,
  );

  if (data && data.content) {
    filteredProducts = data.content;
    renderProducts();
  }
}

/**
 * Get products by brand
 */
async function getProductsByBrand(brandName) {
  const data = await apiRequest(
    `/shop/products/brand/${brandName}?page_index=0&page_size=${productsPerPage}`,
  );

  if (data && data.content) {
    filteredProducts = data.content;
    renderProducts();
  }
}

/**
 * Render products grid
 */
function renderProducts() {
  const productsList = document.getElementById("productsList");
  productsList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productsList.innerHTML =
      '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">No products found</div>';
    return;
  }

  filteredProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.thumbnail || "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23e2e8f0%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3ENo Image%3C/text%3E%3C/svg%3E"}" alt="${product.title}">
                ${product.stock <= 10 ? `<div class="product-badge">Limited</div>` : ""}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category || "Uncategorized"}</div>
                <div class="product-name">${product.title}</div>
                <div class="product-rating">${generateStars(product.rating)} (${product.rating?.toFixed(1) || "0"})</div>
                <div class="product-price">${formatPrice(product.price || 0)}</div>
                <div class="product-stock">${product.stock} in stock</div>
                <div class="product-actions">
                    <button class="btn add-to-cart-btn" onclick="addToCart('${product.id}', '${product.title}', ${product.price}, '${product.thumbnail}')">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn view-details-btn" onclick="showProductDetail('${product.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `;
    productsList.appendChild(productCard);
  });
}

/**
 * Render categories
 */
function renderCategories() {
  const categoriesList = document.getElementById("categoriesList");
  categoriesList.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "filter-list-btn";
    button.textContent = category.name || category;
    button.onclick = () => {
      document
        .querySelectorAll("#categoriesList button")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      getProductsByCategory(category.id || category);
    };
    categoriesList.appendChild(button);
  });
}

/**
 * Render brands
 */
function renderBrands() {
  const brandsList = document.getElementById("brandsList");
  brandsList.innerHTML = "";

  brands.forEach((brand) => {
    const button = document.createElement("button");
    button.className = "filter-list-btn";
    button.textContent = brand;
    button.onclick = () => {
      document
        .querySelectorAll("#brandsList button")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      getProductsByBrand(brand);
    };
    brandsList.appendChild(button);
  });
}

/**
 * Show product detail modal
 */
async function showProductDetail(productId) {
  const data = await apiRequest(`/shop/products/id/${productId}`);

  if (!data) return;

  const modal = document.getElementById("productModal");
  const detailContent = document.getElementById("productDetail");

  detailContent.innerHTML = `
        <div class="detail-image">
            <img src="${data.thumbnail || "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect fill=%22%23e2e8f0%22 width=%22400%22 height=%22400%22/%3E%3C/svg%3E"}" alt="${data.title}">
        </div>
        <div class="detail-content">
            <div class="detail-category">${data.category || "Uncategorized"}</div>
            <h2>${data.title}</h2>
            <div class="detail-rating">${generateStars(data.rating)} (${data.rating?.toFixed(1) || "0"} rating)</div>
            <div class="detail-price">${formatPrice(data.price || 0)}</div>
            <div class="detail-stock">${data.stock} items in stock</div>
            <p class="detail-description">${data.description || "No description available"}</p>
            
            <div class="detail-specs">
                ${data.brand ? `<div class="detail-specs-row"><span>Brand:</span><strong>${data.brand}</strong></div>` : ""}
                ${data.warranty ? `<div class="detail-specs-row"><span>Warranty:</span><strong>${data.warranty} months</strong></div>` : ""}
                ${data.issueDate ? `<div class="detail-specs-row"><span>Issue Date:</span><strong>${new Date(data.issueDate).toLocaleDateString()}</strong></div>` : ""}
            </div>

            <div class="detail-quantity">
                <label for="detailQuantity">Quantity:</label>
                <input type="number" id="detailQuantity" value="1" min="1" max="${data.stock}">
            </div>

            <div class="detail-actions">
                <button class="btn btn-primary" onclick="addToCart('${data.id}', '${data.title}', ${data.price}, '${data.thumbnail}', document.getElementById('detailQuantity').value)">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn btn-secondary" onclick="closeModal('productModal')">
                    Close
                </button>
            </div>
        </div>
    `;

  modal.classList.add("active");
}

// ============================================
// SHOPPING CART FUNCTIONS
// ============================================

/**
 * Add product to cart
 */
async function addToCart(productId, title, price, thumbnail, quantity = 1) {
  const qty = parseInt(quantity) || 1;

  const data = await apiRequest("/shop/cart/product", {
    method: "POST",
    body: JSON.stringify({
      id: productId,
      quantity: qty,
    }),
  });

  if (data) {
    // Add to local cart
    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity += qty;
    } else {
      cart.push({
        id: productId,
        title,
        price,
        thumbnail,
        quantity: qty,
      });
    }

    updateCartUI();
    showNotification(`${title} added to cart!`, "success");
  }
}

/**
 * Update cart UI
 */
function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.thumbnail}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.title}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', -1)">−</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart('${item.id}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `,
    )
    .join("");

  updateCartSummary();
}

/**
 * Update cart quantity
 */
function updateCartQuantity(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }
}

/**
 * Remove item from cart
 */
async function removeFromCart(productId) {
  await apiRequest("/shop/cart/product", {
    method: "DELETE",
    body: JSON.stringify({ id: productId }),
  });

  cart = cart.filter((item) => item.id !== productId);
  updateCartUI();
  showNotification("Item removed from cart", "info");
}

/**
 * Update cart summary
 */
function updateCartSummary() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("tax").textContent = formatPrice(tax);
  document.getElementById("total").textContent = formatPrice(total);
}

/**
 * Checkout
 */
async function checkout() {
  if (cart.length === 0) {
    showNotification("Cart is empty", "error");
    return;
  }

  if (!authToken) {
    showNotification("Please log in to checkout", "error");
    openAuthModal();
    return;
  }

  const data = await apiRequest("/shop/cart/checkout", {
    method: "POST",
  });

  if (data) {
    cart = [];
    updateCartUI();
    closeModal("cartModal");
    showNotification("Order placed successfully!", "success");
  }
}

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

/**
 * Open auth modal
 */
function openAuthModal() {
  const authForm = document.getElementById("authForm");
  authForm.innerHTML = `
        <div class="form-tabs">
            <button class="form-tab active" onclick="switchAuthTab('login')">Sign In</button>
            <button class="form-tab" onclick="switchAuthTab('signup')">Sign Up</button>
        </div>

        <div id="loginForm" class="form-content active">
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="loginEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="loginPassword" required>
                </div>
                <button type="submit" class="btn btn-primary">Sign In</button>
            </form>
        </div>

        <div id="signupForm" class="form-content">
            <form onsubmit="handleSignup(event)">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" id="signupFirstName" required>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" id="signupLastName" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="signupEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="signupPassword" required>
                </div>
                <div class="form-group">
                    <label>Age</label>
                    <input type="number" id="signupAge" min="13" required>
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="signupPhone">
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" id="signupAddress">
                </div>
                <div class="form-group">
                    <label>Gender</label>
                    <select id="signupGender">
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>
                <button type="submit" class="btn btn-primary">Create Account</button>
            </form>
        </div>
    `;

  document.getElementById("authModal").classList.add("active");
}

/**
 * Switch auth tab
 */
function switchAuthTab(tab) {
  document
    .querySelectorAll(".form-tab")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .querySelectorAll(".form-content")
    .forEach((content) => content.classList.remove("active"));

  event.target.classList.add("active");
  document.getElementById(tab + "Form").classList.add("active");
}

/**
 * Handle login
 */
async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const data = await apiRequest("/auth/sign_in", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (data && data.token) {
    authToken = data.token;
    localStorage.setItem("authToken", authToken);

    // Fetch user profile
    const userProfile = await apiRequest("/auth");
    if (userProfile) {
      currentUser = userProfile;
      localStorage.setItem("currentUser", JSON.stringify(userProfile));
    }

    updateAuthUI();
    closeModal("authModal");
    showNotification("Logged in successfully!", "success");
  }
}

/**
 * Handle signup
 */
async function handleSignup(e) {
  e.preventDefault();

  const formData = {
    firstName: document.getElementById("signupFirstName").value,
    lastName: document.getElementById("signupLastName").value,
    email: document.getElementById("signupEmail").value,
    password: document.getElementById("signupPassword").value,
    age: parseInt(document.getElementById("signupAge").value),
    phone: document.getElementById("signupPhone").value,
    address: document.getElementById("signupAddress").value,
    gender: document.getElementById("signupGender").value,
  };

  const data = await apiRequest("/auth/sign_up", {
    method: "POST",
    body: JSON.stringify(formData),
  });

  if (data && data.token) {
    authToken = data.token;
    localStorage.setItem("authToken", authToken);
    currentUser = data.user;
    localStorage.setItem("currentUser", JSON.stringify(data.user));

    updateAuthUI();
    closeModal("authModal");
    showNotification("Account created successfully!", "success");
  }
}

/**
 * Logout
 */
function logout() {
  authToken = null;
  currentUser = null;
  localStorage.removeItem("authToken");
  localStorage.removeItem("currentUser");
  updateAuthUI();
  showNotification("Logged out", "info");
}

/**
 * Update auth UI
 */
function updateAuthUI() {
  const userBtn = document.getElementById("userBtn");
  const authMenu = document.getElementById("authMenu");
  const logoutBtn = document.getElementById("logoutBtn");
  const profileBtn = document.getElementById("profileBtn");

  if (authToken && currentUser) {
    authMenu.style.display = "none";
    logoutBtn.style.display = "block";
    profileBtn.style.display = "block";
    userBtn.innerHTML = '<i class="fas fa-user-circle"></i>';
    userBtn.style.color = "#2563eb";
  } else {
    authMenu.style.display = "flex";
    logoutBtn.style.display = "none";
    profileBtn.style.display = "none";
    userBtn.innerHTML = '<i class="fas fa-user"></i>';
    userBtn.style.color = "inherit";
  }
}

// ============================================
// MODAL FUNCTIONS
// ============================================

/**
 * Close modal
 */
function closeModal(modalId) {
  document.getElementById(modalId).classList.remove("active");
}

/**
 * Close modal when clicking outside
 */
function setupModalClickHandlers() {
  ["cartModal", "productModal", "authModal"].forEach((modalId) => {
    const modal = document.getElementById(modalId);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modalId);
      }
    });
  });
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Modal handlers
  setupModalClickHandlers();

  document
    .getElementById("closeCartBtn")
    .addEventListener("click", () => closeModal("cartModal"));
  document
    .getElementById("closeProductBtn")
    .addEventListener("click", () => closeModal("productModal"));
  document
    .getElementById("closeAuthBtn")
    .addEventListener("click", () => closeModal("authModal"));

  // Cart button
  document.getElementById("cartBtn").addEventListener("click", () => {
    document.getElementById("cartModal").classList.add("active");
  });

  // User menu dropdown
  const userBtn = document.getElementById("userBtn");
  const userMenu = document.getElementById("userMenu");

  userBtn.addEventListener("click", () => {
    userMenu.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".user-btn") && !e.target.closest(".user-menu")) {
      userMenu.classList.remove("active");
    }
  });

  // Auth buttons
  document.getElementById("loginBtn").addEventListener("click", openAuthModal);
  document.getElementById("signupBtn").addEventListener("click", openAuthModal);
  document.getElementById("logoutBtn").addEventListener("click", logout);

  // Checkout button
  document.getElementById("checkoutBtn").addEventListener("click", checkout);

  // Search
  document.getElementById("searchBtn").addEventListener("click", () => {
    const keywords = document.getElementById("searchInput").value;
    if (keywords.trim()) {
      searchProducts(keywords);
    }
  });

  document.getElementById("searchInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const keywords = document.getElementById("searchInput").value;
      if (keywords.trim()) {
        searchProducts(keywords);
      }
    }
  });

  // Sort by
  document.getElementById("sortBy").addEventListener("change", (e) => {
    const sortValue = e.target.value;
    if (!sortValue) return;

    let sortBy = "title";
    let sortDirection = "asc";

    if (sortValue === "price-asc") {
      sortBy = "price";
      sortDirection = "asc";
    } else if (sortValue === "price-desc") {
      sortBy = "price";
      sortDirection = "desc";
    } else if (sortValue === "rating") {
      sortBy = "rating";
      sortDirection = "desc";
    } else if (sortValue === "newest") {
      sortBy = "issue_date";
      sortDirection = "desc";
    }

    searchProducts(document.getElementById("searchInput").value, {
      sort_by: sortBy,
      sort_direction: sortDirection,
    });
  });

  // Price range filter
  document.getElementById("priceRange").addEventListener("change", (e) => {
    const maxPrice = e.target.value;
    document.getElementById("maxPrice").textContent =
      "$" + parseInt(maxPrice).toLocaleString();

    filteredProducts = allProducts.filter(
      (product) => product.price <= maxPrice,
    );
    renderProducts();
  });

  // Clear filters
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    document.getElementById("sortBy").value = "";
    document.getElementById("priceRange").value = 10000;
    document.getElementById("maxPrice").textContent = "$10,000";
    document
      .querySelectorAll(".filter-list button.active")
      .forEach((btn) => btn.classList.remove("active"));
    document
      .querySelectorAll('.filter-list input[type="checkbox"]')
      .forEach((input) => (input.checked = false));

    filteredProducts = [...allProducts];
    renderProducts();
  });

  // Initial load
  updateAuthUI();

  // Display API configuration info
  console.log("ShopHub Store Initialized");
  console.log(`API Base URL: ${API_BASE_URL}`);
  console.log("If you see connection errors, please:");
  console.log("1. Ensure your backend server is running at:", API_BASE_URL);
  console.log(
    "2. Update API_BASE_URL in script.js if server is at different address",
  );
  console.log("3. Ensure backend has CORS enabled for your domain");

  // Load data with fallback
  Promise.all([loadProducts(), loadCategories(), loadBrands()]).catch(
    (error) => {
      console.error("Error loading initial data:", error);
    },
  );
});

// Export functions for inline onclick handlers
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.checkout = checkout;
window.showProductDetail = showProductDetail;
window.closeModal = closeModal;
window.openAuthModal = openAuthModal;
window.switchAuthTab = switchAuthTab;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.logout = logout;
window.getProductsByCategory = getProductsByCategory;
window.getProductsByBrand = getProductsByBrand;
window.searchProducts = searchProducts;
