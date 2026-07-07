const API_BASE = "https://restaurant.stepprojects.ge/api";
const CART_SESSION_INIT_KEY = "tastelab_cart_initialized_session_v2";

const state = {
  productsById: new Map(),
  cart: []
};

const el = {
  cartList: document.getElementById("cartListPage"),
  cartEmpty: document.getElementById("cartEmptyPage"),
  cartTotal: document.getElementById("cartTotalPage"),
  status: document.getElementById("statusPage")
};

function tr(key, params) {
  return window.I18N?.t ? window.I18N.t(key, params) : key;
}

function toPrice(value) {
  return `${Number(value || 0).toFixed(2)} ₾`;
}

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function showStatus(message, isOk = true) {
  el.status.textContent = message;
  el.status.classList.add("show");
  el.status.classList.toggle("ok", isOk);
  setTimeout(() => el.status.classList.remove("show"), 1700);
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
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

function renderCart() {
  el.cartList.innerHTML = "";
  el.cartEmpty.classList.toggle("hidden", state.cart.length > 0);

  let total = 0;

  state.cart.forEach((item) => {
    const product = state.productsById.get(item.productId);
    const name = item.productName || product?.name || tr("product_number", { id: item.productId || "?" });
    const rowTotal = item.price * item.quantity;
    total += rowTotal;

    const card = document.createElement("article");
    card.className = "cart-item cart-item--page";

    const title = document.createElement("h4");
    title.textContent = name;

    const meta = document.createElement("p");
    meta.className = "muted";
    meta.textContent = `${toPrice(item.price)} x ${item.quantity} = ${toPrice(rowTotal)}`;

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

async function refreshCart() {
  const raw = await api("/Baskets/GetAll");
  state.cart = Array.isArray(raw) ? raw.map(normalizeBasketItem) : [];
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
        
      }
    }

    if (!removed) {
      throw new Error("Failed to clear cart item");
    }
  }
}

async function updateCartItem(item, nextQty) {
  await api("/Baskets/UpdateBasket", {
    method: "PUT",
    body: JSON.stringify({
      quantity: nextQty,
      price: item.price,
      productId: item.productId
    })
  });
  await refreshCart();
  showStatus(tr("status_qty_updated"));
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
      
    }
  }

  if (!removed) {
    throw new Error("Delete failed");
  }

  showStatus(tr("status_item_removed"));
}

async function changeQty(item, diff) {
  const nextQty = item.quantity + diff;
  if (nextQty <= 0) {
    await removeFromCart(item);
    return;
  }
  await updateCartItem(item, nextQty);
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
    const products = await api("/Products/GetAll");
    state.productsById = new Map((products || []).map((p) => [p.id, p]));
    await refreshCart();

    if (shouldResetCartOnFirstLoad() && state.cart.length) {
      await clearCartItems(state.cart);
      await refreshCart();
    }
  } catch (error) {
    showStatus(tr("status_api_down"), false);
    console.error(error);
  }
}

window.addEventListener("languagechange", () => {
  renderCart();
});

init();
