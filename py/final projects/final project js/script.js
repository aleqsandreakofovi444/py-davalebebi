const API_BASE = "https://restaurant.stepprojects.ge/api";
const FALLBACK_IMG = "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80";
const CART_SESSION_INIT_KEY = "tastelab_cart_initialized_session_v2";

const state = {
  categories: [],
  allProducts: [],
  products: [],
  productById: new Map(),
  cart: [],
  filters: {
    categoryId: "",
    vegeterian: false,
    nuts: null,
    spiciness: 4,
    search: ""
  }
};

const el = {
  categorySelect: document.getElementById("categorySelect"),
  vegetarianCheck: document.getElementById("vegetarianCheck"),
  nutsFreeCheck: document.getElementById("nutsFreeCheck"),
  spicyRange: document.getElementById("spicyRange"),
  spicyValue: document.getElementById("spicyValue"),
  searchInput: document.getElementById("searchInput"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  productsGrid: document.getElementById("productsGrid"),
  productsCount: document.getElementById("productsCount"),
  productsEmpty: document.getElementById("productsEmpty"),
  cartList: document.getElementById("cartList"),
  cartEmpty: document.getElementById("cartEmpty"),
  cartTotal: document.getElementById("cartTotal"),
  status: document.getElementById("status")
};

function initCursorEffects() {
  const ring = document.querySelector(".cursor-ring");
  const glow = document.querySelector(".cursor-glow");
  if (!ring || !glow || window.matchMedia("(pointer: coarse)").matches) return;
  document.body.classList.add("custom-cursor-enabled");

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;

  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  });

  function animate() {
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    glow.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }

  animate();
}

function tr(key, params) {
  return window.I18N?.t ? window.I18N.t(key, params) : key;
}

function showStatus(message, isOk = true) {
  el.status.textContent = message;
  el.status.classList.add("show");
  el.status.classList.toggle("ok", isOk);
  setTimeout(() => el.status.classList.remove("show"), 1800);
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

function toPrice(value) {
  return `${Number(value || 0).toFixed(2)} ₾`;
}

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function normalizeBasketItem(raw) {
  const productId = toNumber(raw?.productId ?? raw?.product?.id ?? 0, 0);
  return {
    basketId: raw?.id ?? null,
    productId,
    quantity: toNumber(raw?.quantity, 1),
    price: toNumber(raw?.price ?? raw?.product?.price, 0),
    productName: raw?.product?.name || ""
  };
}

function getCategoryName(id) {
  return state.categories.find((c) => c.id === id)?.name || tr("category_unknown");
}

function buildCategorySelect() {
  const selected = state.filters.categoryId || el.categorySelect.value;
  el.categorySelect.innerHTML = "";

  const all = document.createElement("option");
  all.value = "";
  all.textContent = tr("filters_category_all");
  el.categorySelect.append(all);

  state.categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = String(category.id);
    option.textContent = category.name;
    el.categorySelect.append(option);
  });

  el.categorySelect.value = selected;
}

function renderProducts(products) {
  el.productsGrid.innerHTML = "";
  el.productsCount.textContent = tr("products_count", { count: products.length });
  el.productsEmpty.classList.toggle("hidden", products.length > 0);

  products.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.style.setProperty("--stagger", `${Math.min(index, 10) * 55}ms`);

    const image = document.createElement("img");
    image.src = product.image || FALLBACK_IMG;
    image.alt = product.name || tr("product_generic");
    image.loading = "lazy";

    const body = document.createElement("div");
    body.className = "product-card__body";

    const title = document.createElement("h3");
    title.textContent = product.name || tr("unnamed");

    const tags = document.createElement("div");
    tags.className = "tags";
    tags.innerHTML = `
      <span class="tag">${getCategoryName(product.categoryId)}</span>
      <span class="tag">${tr("spicy_tag", { value: product.spiciness })}</span>
      <span class="tag">${product.vegeterian ? tr("veg_true") : tr("veg_false")}</span>
      <span class="tag">${product.nuts ? tr("nuts_true") : tr("nuts_false")}</span>
    `;

    const footer = document.createElement("div");
    footer.className = "row";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = toPrice(product.price);

    const addBtn = document.createElement("button");
    addBtn.className = "btn btn--primary";
    addBtn.textContent = tr("add_btn");
    addBtn.addEventListener("click", () => safe(addToCart)(product));

    footer.append(price, addBtn);
    body.append(title, tags, footer);
    card.append(image, body);
    el.productsGrid.append(card);
  });
}

function renderCart() {
  el.cartList.innerHTML = "";
  el.cartEmpty.classList.toggle("hidden", state.cart.length > 0);

  let total = 0;

  state.cart.forEach((item) => {
    const product = state.productById.get(item.productId);
    const resolvedName = item.productName || product?.name || tr("product_number", { id: item.productId || "?" });
    const itemTotal = Number(item.price || 0) * Number(item.quantity || 0);
    total += itemTotal;

    const card = document.createElement("article");
    card.className = "cart-item";

    const title = document.createElement("h4");
    title.textContent = resolvedName;

    const meta = document.createElement("p");
    meta.className = "muted";
    meta.textContent = `${toPrice(item.price)} x ${item.quantity}`;

    const row = document.createElement("div");
    row.className = "row";

    const controls = document.createElement("div");
    controls.className = "cart-item__controls";

    const minus = document.createElement("button");
    minus.className = "qty-btn";
    minus.textContent = "-";
    minus.addEventListener("click", () => safe(changeQty)(item, -1));

    const qty = document.createElement("strong");
    qty.textContent = String(item.quantity);

    const plus = document.createElement("button");
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.addEventListener("click", () => safe(changeQty)(item, 1));

    const remove = document.createElement("button");
    remove.className = "btn btn--ghost";
    remove.textContent = tr("remove_btn");
    remove.addEventListener("click", () => safe(removeFromCart)(item));

    controls.append(minus, qty, plus);
    row.append(controls, remove);

    card.append(title, meta, row);
    el.cartList.append(card);
  });

  el.cartTotal.textContent = toPrice(total);
}

function readFiltersFromControls() {
  state.filters.categoryId = el.categorySelect.value;
  state.filters.vegeterian = el.vegetarianCheck.checked;
  state.filters.nuts = el.nutsFreeCheck.checked ? false : null;
  state.filters.spiciness = Number(el.spicyRange.value);
  state.filters.search = el.searchInput.value.trim().toLowerCase();
}

async function refreshProducts() {
  readFiltersFromControls();
  const categoryId = state.filters.categoryId ? Number(state.filters.categoryId) : null;

  state.products = state.allProducts.filter((product) => {
    if (categoryId !== null && Number(product.categoryId) !== categoryId) return false;
    if (state.filters.vegeterian && !product.vegeterian) return false;
    if (state.filters.nuts === false && product.nuts) return false;
    if (toNumber(product.spiciness) > state.filters.spiciness) return false;
    if (state.filters.search && !(product.name || "").toLowerCase().includes(state.filters.search)) return false;
    return true;
  });

  renderProducts(state.products);
}

async function refreshCart() {
  const rawCart = await api("/Baskets/GetAll");
  state.cart = Array.isArray(rawCart) ? rawCart.map(normalizeBasketItem) : [];
  renderCart();
}

function shouldResetCartOnFirstLoad() {
  if (sessionStorage.getItem(CART_SESSION_INIT_KEY)) return false;
  sessionStorage.setItem(CART_SESSION_INIT_KEY, "1");
  return true;
}

async function clearCartItems(items) {
  for (const item of items) {
    const idsToTry = [item?.productId, item?.basketId]
      .map((v) => toNumber(v, 0))
      .filter((v, i, arr) => v > 0 && arr.indexOf(v) === i);

    let removed = false;
    for (const id of idsToTry) {
      try {
        await api(`/Baskets/DeleteProduct/${id}`, { method: "DELETE" });
        removed = true;
        break;
      } catch (error) {
        // Try next id candidate.
      }
    }

    if (!removed) {
      throw new Error("Failed to clear cart item");
    }
  }
}

async function addToCart(product) {
  const existing = state.cart.find((item) => item.productId === product.id);

  if (existing) {
    await updateCartItem(product.id, existing.quantity + 1, product.price);
    return;
  }

  await api("/Baskets/AddToBasket", {
    method: "POST",
    body: JSON.stringify({
      quantity: 1,
      price: product.price,
      productId: product.id
    })
  });

  await refreshCart();
  showStatus(tr("status_added"));
}

async function updateCartItem(productId, quantity, price) {
  await api("/Baskets/UpdateBasket", {
    method: "PUT",
    body: JSON.stringify({ quantity, price, productId })
  });

  await refreshCart();
  showStatus(tr("status_cart_updated"));
}

async function removeFromCart(item) {
  const idsToTry = [item?.productId, item?.basketId]
    .map((v) => toNumber(v, 0))
    .filter((v, i, arr) => v > 0 && arr.indexOf(v) === i);

  const targetProductId = toNumber(item?.productId, 0);
  let removed = false;

  for (const id of idsToTry) {
    try {
      await api(`/Baskets/DeleteProduct/${id}`, { method: "DELETE" });
      await refreshCart();
      const stillExists = state.cart.some((entry) => toNumber(entry.productId, 0) === targetProductId);
      if (!stillExists) {
        removed = true;
        break;
      }
    } catch (error) {
      // Try next id candidate.
    }
  }

  if (!removed) {
    throw new Error("Delete failed for all candidate ids");
  }

  showStatus(tr("status_removed"));
}

async function changeQty(item, diff) {
  const next = item.quantity + diff;

  if (next <= 0) {
    await removeFromCart(item);
    return;
  }

  await updateCartItem(item.productId, next, item.price);
}

function bindEvents() {
  el.categorySelect.addEventListener("change", safe(refreshProducts));
  el.vegetarianCheck.addEventListener("change", safe(refreshProducts));
  el.nutsFreeCheck.addEventListener("change", safe(refreshProducts));
  el.searchInput.addEventListener("input", safe(refreshProducts));

  el.spicyRange.addEventListener("input", () => {
    el.spicyValue.textContent = el.spicyRange.value;
  });
  el.spicyRange.addEventListener("change", safe(refreshProducts));

  el.resetFiltersBtn.addEventListener("click", safe(async () => {
    el.categorySelect.value = "";
    el.vegetarianCheck.checked = false;
    el.nutsFreeCheck.checked = false;
    el.spicyRange.value = "4";
    el.spicyValue.textContent = "4";
    el.searchInput.value = "";
    await refreshProducts();
  }));
}

function safe(fn) {
  return async (...args) => {
    try {
      await fn(...args);
    } catch (error) {
      showStatus(tr("status_error"), false);
      console.error(error);
    }
  };
}

async function init() {
  try {
    const [categories, allProducts] = await Promise.all([
      api("/Categories/GetAll"),
      api("/Products/GetAll")
    ]);

    state.categories = categories;
    state.allProducts = allProducts;
    state.productById = new Map(allProducts.map((product) => [product.id, product]));

    buildCategorySelect();
    bindEvents();

    await refreshProducts();
    await refreshCart();

    if (shouldResetCartOnFirstLoad() && state.cart.length) {
      await clearCartItems(state.cart);
      await refreshCart();
    }
    showStatus(tr("status_loaded"));
  } catch (error) {
    showStatus(tr("status_api_down"), false);
    console.error(error);
  }
}

window.addEventListener("languagechange", () => {
  buildCategorySelect();
  renderProducts(state.products);
  renderCart();
});

initCursorEffects();
init();

