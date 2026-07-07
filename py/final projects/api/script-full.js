// ============ CONFIG & STATE ============
let config = {
  apiBaseUrl: "",
  requestTimeout: 10000,
  maxRetries: 3,
};

let appState = {
  user: null,
  isDarkMode: localStorage.getItem("darkMode") === "true",
  stats: {
    totalRequests: 0,
    successRequests: 0,
    failedRequests: 0,
    responseTimes: [],
  },
};

const CART_API = "/shop/cart/product";
const REQUEST_TIMEOUT = 10000;
const MAX_RETRIES = 3;

// ============ CART STATE MANAGEMENT ============
const cartState = {
  items: [],
  lastUpdated: null,

  load() {
    const saved = localStorage.getItem("cartState");
    if (saved) {
      try {
        this.items = JSON.parse(saved);
        console.log("✓ Cart state loaded from localStorage:", this.items);
      } catch (e) {
        console.error("Error loading cart state:", e);
      }
    }
  },

  save() {
    try {
      localStorage.setItem("cartState", JSON.stringify(this.items));
      this.lastUpdated = new Date().toLocaleString();
      console.log("✓ Cart state saved to localStorage");
      updateCartDisplay();
      updateStatistics();
    } catch (e) {
      console.error("Error saving cart state:", e);
    }
  },

  addItem(id, quantity, price) {
    const existing = this.items.find((item) => item.id === id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ id, quantity, price: price || 0 });
    }
    this.save();
  },

  updateItem(id, quantity) {
    const item = this.items.find((item) => item.id === id);
    if (item) {
      item.quantity = quantity;
      this.save();
    }
  },

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this.save();
  },

  clear() {
    this.items = [];
    this.save();
  },

  getTotalPrice() {
    return this.items.reduce(
      (sum, item) => sum + (item.price * item.quantity || 0),
      0,
    );
  },

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },
};

// ============ NOTIFICATION SYSTEM ============
function showNotification(message, type = "info", duration = 3000) {
  const container = document.getElementById("notificationContainer");
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;
  notification.textContent = message;

  container.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, duration);
}

// ============ DARK MODE ============
function initDarkMode() {
  const darkModeBtn = document.getElementById("darkModeBtn");
  const htmlElement = document.documentElement;

  if (appState.isDarkMode) {
    document.body.classList.add("dark-mode");
    htmlElement.style.colorScheme = "dark";
  }

  darkModeBtn.addEventListener("click", () => {
    appState.isDarkMode = !appState.isDarkMode;
    localStorage.setItem("darkMode", appState.isDarkMode);

    if (appState.isDarkMode) {
      document.body.classList.add("dark-mode");
      htmlElement.style.colorScheme = "dark";
      darkModeBtn.textContent = "☀️";
    } else {
      document.body.classList.remove("dark-mode");
      htmlElement.style.colorScheme = "light";
      darkModeBtn.textContent = "🌙";
    }
  });
}

// ============ AUTHENTICATION ============
function initAuthentication() {
  const authModal = document.getElementById("authModal");
  const loginBtn = document.getElementById("loginBtn");
  const closeAuth = document.querySelector(".close");
  const loginForm = document.getElementById("loginForm");
  const userInfo = document.getElementById("userInfo");
  const logoutBtn = document.getElementById("logoutBtn");

  // Check if user is logged in
  const savedUser = localStorage.getItem("currentUser");
  if (savedUser) {
    setUserLoggedIn(JSON.parse(savedUser));
  }

  loginBtn.addEventListener("click", () => {
    authModal.classList.remove("hidden");
  });

  closeAuth.addEventListener("click", () => {
    authModal.classList.add("hidden");
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const user = {
      email: email,
      loginTime: new Date().toLocaleString(),
    };

    localStorage.setItem("currentUser", JSON.stringify(user));
    setUserLoggedIn(user);
    authModal.classList.add("hidden");
    loginForm.reset();
    showNotification(`✅ Welcome ${email}!`, "success");
  });

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    appState.user = null;
    userInfo.classList.add("hidden");
    loginBtn.classList.remove("hidden");
    showNotification("👋 You've been logged out", "info");
  });

  function setUserLoggedIn(user) {
    appState.user = user;
    const userInfoSpan = document.getElementById("userName");
    userInfoSpan.textContent = `👤 ${user.email}`;
    userInfo.classList.remove("hidden");
    loginBtn.classList.add("hidden");
  }
}

// ============ SETTINGS ============
function initSettings() {
  const settingsBtn = document.getElementById("settingsBtn");
  const settingsPanel = document.getElementById("settingsPanel");
  const closeSettings = document.getElementById("closeSettings");
  const saveSettings = document.getElementById("saveSettings");
  const apiUrlInput = document.getElementById("apiUrl");
  const timeoutInput = document.getElementById("timeoutInput");
  const retriesInput = document.getElementById("retriesInput");

  // Load saved settings
  const savedConfig = localStorage.getItem("appConfig");
  if (savedConfig) {
    config = JSON.parse(savedConfig);
    apiUrlInput.value = config.apiBaseUrl;
    timeoutInput.value = config.requestTimeout;
    retriesInput.value = config.maxRetries;
  }

  settingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("hidden");
  });

  closeSettings.addEventListener("click", () => {
    settingsPanel.classList.add("hidden");
  });

  saveSettings.addEventListener("click", () => {
    config.apiBaseUrl = apiUrlInput.value;
    config.requestTimeout = parseInt(timeoutInput.value);
    config.maxRetries = parseInt(retriesInput.value);

    localStorage.setItem("appConfig", JSON.stringify(config));
    settingsPanel.classList.add("hidden");
    showNotification("✅ Settings saved!", "success");
  });
}

// ============ TAB SWITCHING ============
function initTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabName = btn.getAttribute("data-tab");
      tabButtons.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((tc) => tc.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(tabName).classList.remove("hidden");
    });
  });
}

// ============ SEARCH ============
function initSearch() {
  const searchInput = document.getElementById("searchInput");

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();

    if (query.length === 0) {
      updateCartDisplay();
      return;
    }

    const filtered = cartState.items.filter((item) =>
      item.id.toLowerCase().includes(query),
    );

    const cartDisplay = document.getElementById("cartDisplay");
    cartDisplay.innerHTML = "";

    if (filtered.length === 0) {
      cartDisplay.innerHTML = "<p>No products found</p>";
      return;
    }

    filtered.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <div>
          <strong>${item.id}</strong> - Qty: ${item.quantity} - Price: $${(item.price * item.quantity).toFixed(2)}
        </div>
      `;
      cartDisplay.appendChild(cartItem);
    });
  });
}

// ============ EXPORT DATA ============
function initExport() {
  const exportBtn = document.getElementById("exportBtn");

  exportBtn.addEventListener("click", () => {
    const data = {
      timestamp: new Date().toISOString(),
      cartItems: cartState.items,
      totalPrice: cartState.getTotalPrice(),
      totalItems: cartState.getTotalItems(),
      statistics: appState.stats,
    };

    // Export as JSON
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, `cart-export-${Date.now()}.json`, "application/json");

    // Also export as CSV
    const csv = convertToCSV(cartState.items);
    downloadFile(csv, `cart-export-${Date.now()}.csv`, "text/csv");

    showNotification("✅ Data exported successfully!", "success");
  });
}

function convertToCSV(items) {
  const headers = ["Product ID", "Quantity", "Price", "Total"];
  const rows = items.map((item) => [
    item.id,
    item.quantity,
    item.price,
    (item.price * item.quantity).toFixed(2),
  ]);

  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
  return csv;
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}

// ============ CART DISPLAY ============
function updateCartDisplay() {
  const cartDisplay = document.getElementById("cartDisplay");
  const totalItems = document.getElementById("totalItems");
  const totalPrice = document.getElementById("totalPrice");
  const lastUpdated = document.getElementById("lastUpdated");

  totalItems.textContent = cartState.getTotalItems();
  totalPrice.textContent = `$${cartState.getTotalPrice().toFixed(2)}`;
  lastUpdated.textContent = cartState.lastUpdated || "Never";

  cartDisplay.innerHTML = "";

  if (cartState.items.length === 0) {
    cartDisplay.innerHTML =
      '<p style="text-align: center; color: #999;">Your cart is empty</p>';
    return;
  }

  cartState.items.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
      <div>
        <strong>${item.id}</strong><br>
        Quantity: ${item.quantity} | Price: $${(item.price * item.quantity).toFixed(2)}
      </div>
    `;
    cartDisplay.appendChild(cartItem);
  });
}

// ============ GET METHOD - Language Errors ============
const API_ENDPOINT = "/lang/errors";
const fetchBtn = document.getElementById("fetchBtn");
const loadingEl = document.getElementById("loading");
const errorMsgEl = document.getElementById("errorMsg");
const resultsEl = document.getElementById("results");

fetchBtn.addEventListener("click", fetchErrors);

async function fetchErrors() {
  resultsEl.innerHTML = "";
  errorMsgEl.classList.add("hidden");
  loadingEl.classList.remove("hidden");
  fetchBtn.disabled = true;

  const startTime = Date.now();

  try {
    const response = await fetch(API_ENDPOINT);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    loadingEl.classList.add("hidden");
    displayResults(data);
    recordRequestStats(true, Date.now() - startTime);
    showNotification("✅ Errors fetched successfully!", "success");
  } catch (error) {
    loadingEl.classList.add("hidden");
    errorMsgEl.classList.remove("hidden");
    errorMsgEl.textContent = `Error: ${error.message}`;
    console.error("Fetch error:", error);
    recordRequestStats(false, Date.now() - startTime);
    showNotification(`❌ Error: ${error.message}`, "error");
  } finally {
    fetchBtn.disabled = false;
  }
}

function displayResults(data) {
  if (!data || data.length === 0) {
    resultsEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📭</div>
        <div class="empty-state-text">No errors found</div>
      </div>
    `;
    return;
  }

  data.forEach((item, index) => {
    const itemEl = document.createElement("div");
    itemEl.className = "error-item";

    if (typeof item === "object" && item !== null) {
      itemEl.innerHTML = Object.entries(item)
        .map(
          ([key, value]) => `
            <div class="error-key">${key}</div>
            <div class="error-value">${formatValue(value)}</div>
          `,
        )
        .join("");
    } else {
      itemEl.innerHTML = `
        <div class="error-key">Error #${index + 1}</div>
        <div class="error-value">${formatValue(item)}</div>
      `;
    }

    resultsEl.appendChild(itemEl);
  });
}

function formatValue(value) {
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }
  return String(value);
}

// ============ SHOPPING CART METHODS (POST/PATCH/DELETE) ============
// POST - Add Product to Cart
const addProductForm = document.getElementById("addProductForm");
addProductForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const productId = document.getElementById("productId").value.trim();
  const quantity = parseInt(document.getElementById("quantity").value);
  const price = parseFloat(document.getElementById("price").value) || 0;

  if (!productId) {
    showNotification("❌ Product ID cannot be empty", "error");
    return;
  }
  if (quantity < 1) {
    showNotification("❌ Quantity must be at least 1", "error");
    return;
  }

  await cartRequestWithRetry("POST", { id: productId, quantity }, 0);
  cartState.addItem(productId, quantity, price);
  addProductForm.reset();
});

// PATCH - Update Product Quantity
const updateProductForm = document.getElementById("updateProductForm");
updateProductForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const productId = document.getElementById("updateProductId").value.trim();
  const quantity = parseInt(document.getElementById("updateQuantity").value);

  if (!productId) {
    showNotification("❌ Product ID cannot be empty", "error");
    return;
  }
  if (quantity < 1) {
    showNotification("❌ Quantity must be at least 1", "error");
    return;
  }

  await cartRequestWithRetry("PATCH", { id: productId, quantity }, 0);
  cartState.updateItem(productId, quantity);
  updateProductForm.reset();
});

// DELETE - Remove Product from Cart
const deleteProductForm = document.getElementById("deleteProductForm");
deleteProductForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const productId = document.getElementById("deleteProductId").value.trim();

  if (!productId) {
    showNotification("❌ Product ID cannot be empty", "error");
    return;
  }

  await cartRequestWithRetry("DELETE", { id: productId }, 0);
  cartState.removeItem(productId);
  deleteProductForm.reset();
});

// Fetch with timeout
function fetchWithTimeout(url, options = {}, timeout = REQUEST_TIMEOUT) {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Request timeout")), timeout),
    ),
  ]);
}

// Cart request with retry logic
async function cartRequestWithRetry(method, data, retryCount = 0) {
  try {
    await cartRequest(method, data);
  } catch (error) {
    if (retryCount < MAX_RETRIES) {
      console.warn(
        `⚠️ Retrying... (Attempt ${retryCount + 2}/${MAX_RETRIES + 1})`,
        error.message,
      );
      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * (retryCount + 1)),
      );
      return cartRequestWithRetry(method, data, retryCount + 1);
    } else {
      throw error;
    }
  }
}

// Generic cart request handler
async function cartRequest(method, data) {
  const cartLoading = document.getElementById("cartLoading");
  const cartError = document.getElementById("cartError");
  const cartSuccess = document.getElementById("cartSuccess");
  const cartResponse = document.getElementById("cartResponse");

  cartError.classList.add("hidden");
  cartSuccess.classList.add("hidden");
  cartResponse.innerHTML = "";
  cartLoading.classList.remove("hidden");

  const startTime = Date.now();
  console.log(`📡 ${method} Request to ${CART_API}`, data);

  try {
    const response = await fetchWithTimeout(CART_API, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();
    const responseTime = Date.now() - startTime;
    console.log(`📥 ${method} Response (${response.status}):`, responseData);

    cartLoading.classList.add("hidden");

    if (!response.ok) {
      const errorMessage =
        responseData.message || `HTTP ${response.status}: Request failed`;
      throw new Error(errorMessage);
    }

    const messages = {
      POST: `✅ Product added successfully!`,
      PATCH: `✅ Quantity updated successfully!`,
      DELETE: `✅ Product removed successfully!`,
    };

    showNotification(messages[method] || "✅ Request successful!", "success");
    cartSuccess.classList.remove("hidden");
    cartSuccess.textContent = messages[method] || "✅ Request successful!";
    displayCartResponse(responseData, method);

    recordRequestStats(true, responseTime);
  } catch (error) {
    cartLoading.classList.add("hidden");

    let errorMsg = error.message;
    if (error.message === "Request timeout") {
      errorMsg = "⏱️ Request timed out. Please try again.";
    } else if (error instanceof TypeError) {
      errorMsg = "🌐 Network error. Please check your connection.";
    }

    showNotification(`❌ ${errorMsg}`, "error");
    cartError.classList.remove("hidden");
    cartError.textContent = `Error: ${errorMsg}`;
    console.error(`❌ ${method} Error:`, error);

    recordRequestStats(false, Date.now() - startTime);
  }
}

function displayCartResponse(data, method) {
  const cartResponse = document.getElementById("cartResponse");
  const responseEl = document.createElement("div");
  responseEl.className = "response-item";
  responseEl.innerHTML = `
    <div class="response-method">${method} Response - ${new Date().toLocaleTimeString()}</div>
    <div class="response-body">${JSON.stringify(data, null, 2)}</div>
  `;
  cartResponse.appendChild(responseEl);
}

// ============ PAYMENT ============
function initPayment() {
  const paymentForm = document.getElementById("paymentForm");
  const paymentAmount = document.getElementById("paymentAmount");
  const cardNumberInput = document.getElementById("cardNumber");
  const cardExpiryInput = document.getElementById("cardExpiry");

  // Format card number
  cardNumberInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\s/g, "");
    let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
    e.target.value = formattedValue;
  });

  // Format expiry
  cardExpiryInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }
    e.target.value = value;
  });

  // Update payment amount
  const updatePaymentAmount = () => {
    paymentAmount.textContent = `$${cartState.getTotalPrice().toFixed(2)}`;
  };

  updatePaymentAmount();
  cartState.load();

  paymentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const paymentLoading = document.getElementById("paymentLoading");
    const paymentError = document.getElementById("paymentError");
    const paymentSuccess = document.getElementById("paymentSuccess");

    paymentError.classList.add("hidden");
    paymentSuccess.classList.add("hidden");
    paymentLoading.classList.remove("hidden");

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    paymentLoading.classList.add("hidden");

    // Validate card
    const cardName = document.getElementById("cardName").value;
    const cardNumber = document
      .getElementById("cardNumber")
      .value.replace(/\s/g, "");
    const amount = cartState.getTotalPrice();

    if (cardNumber.length < 13) {
      paymentError.classList.remove("hidden");
      paymentError.textContent = "❌ Invalid card number";
      showNotification("❌ Invalid card number", "error");
      return;
    }

    if (amount === 0) {
      paymentError.classList.remove("hidden");
      paymentError.textContent = "❌ Cart is empty";
      showNotification("❌ Cart is empty", "error");
      return;
    }

    // Process payment
    paymentSuccess.classList.remove("hidden");
    paymentSuccess.textContent = `✅ Payment of $${amount.toFixed(2)} processed successfully for ${cardName}!`;
    showNotification(
      `✅ Payment processed! Amount: $${amount.toFixed(2)}`,
      "success",
    );

    cartState.clear();
    paymentForm.reset();
    updatePaymentAmount();
  });
}

// ============ CLEAR CART ============
function initClearCart() {
  const clearCartBtn = document.getElementById("clearCartBtn");
  clearCartBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear the cart?")) {
      cartState.clear();
      updateCartDisplay();
      showNotification("✅ Cart cleared!", "success");
    }
  });
}

// ============ STATISTICS ============
function recordRequestStats(success, responseTime) {
  appState.stats.totalRequests++;
  if (success) {
    appState.stats.successRequests++;
  } else {
    appState.stats.failedRequests++;
  }
  appState.stats.responseTimes.push(responseTime);

  localStorage.setItem("appStats", JSON.stringify(appState.stats));
  updateStatistics();
}

function updateStatistics() {
  const stats = appState.stats;

  document.getElementById("totalRequests").textContent = stats.totalRequests;
  document.getElementById("successRequests").textContent =
    stats.successRequests;
  document.getElementById("failedRequests").textContent = stats.failedRequests;

  const successRate =
    stats.totalRequests > 0
      ? ((stats.successRequests / stats.totalRequests) * 100).toFixed(1)
      : 0;
  document.getElementById("successRate").textContent = `${successRate}%`;

  const avgTime =
    stats.responseTimes.length > 0
      ? (
          stats.responseTimes.reduce((a, b) => a + b, 0) /
          stats.responseTimes.length
        ).toFixed(0)
      : 0;
  document.getElementById("avgResponseTime").textContent = `${avgTime}ms`;

  document.getElementById("productsCount").textContent = cartState.items.length;
}

function resetStats() {
  const resetStatsBtn = document.getElementById("resetStats");
  resetStatsBtn.addEventListener("click", () => {
    appState.stats = {
      totalRequests: 0,
      successRequests: 0,
      failedRequests: 0,
      responseTimes: [],
    };
    localStorage.setItem("appStats", JSON.stringify(appState.stats));
    updateStatistics();
    showNotification("✅ Statistics reset!", "success");
  });
}

// ============ LOAD SAVED STATS ============
function loadSavedStats() {
  const savedStats = localStorage.getItem("appStats");
  if (savedStats) {
    try {
      appState.stats = JSON.parse(savedStats);
    } catch (e) {
      console.error("Error loading stats:", e);
    }
  }
}

// ============ INITIALIZATION ============
document.addEventListener("DOMContentLoaded", () => {
  // Load all data
  cartState.load();
  loadSavedStats();

  // Initialize all features
  initDarkMode();
  initAuthentication();
  initSettings();
  initTabs();
  initSearch();
  initExport();
  initPayment();
  initClearCart();
  resetStats();

  // Update displays
  updateCartDisplay();
  updateStatistics();

  console.log("✅ App initialized successfully!");
  showNotification("🚀 Welcome to Professional Shopping Cart API!", "info");
});
