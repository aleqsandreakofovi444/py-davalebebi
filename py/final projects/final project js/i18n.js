const I18N_STORAGE_KEY = "tastelab_lang_v1";

const legacyLangMap = {
  ge: "ka",
  gb: "en"
};

const dictionaries = {
  ka: {
    nav_menu: "მენიუ",
    nav_cart: "კალათა",
    nav_login: "შესვლა",
    nav_register: "რეგისტრაცია",
    nav_logout: "გასვლა",
    hero_eyebrow: "გემო, სტილი და სიჩქარე ერთ სივრცეში",
    hero_title: "TasteLab",
    hero_lead: "აღმოაჩინე გამორჩეული მენიუ, აირჩიე შენი ფავორიტები და შეკვეთა გადააქციე სასიამოვნო გამოცდილებად.",
    hero_cart_btn: "შეკვეთების კალათა",
    hero_auth_btn: "ავტორიზაცია",
    filters_title: "ფილტრები",
    filters_reset: "გასუფთავება",
    filters_category: "კატეგორია",
    filters_category_all: "ყველა კატეგორია",
    filters_veg: "მხოლოდ ვეგეტარიანული",
    filters_nuts: "თხილის გარეშე",
    filters_spicy: "მაქსიმალური სიმწარე",
    filters_search: "ძიება",
    filters_search_ph: "კერძის სახელი...",
    menu_title: "მენიუ",
    products_empty: "პროდუქტი ვერ მოიძებნა.",
    products_count: "{count} პროდუქტი",
    cart_title: "კალათა",
    cart_empty: "კალათა ცარიელია.",
    cart_total: "ჯამი",
    footer_desc_home: "სწრაფი შეკვეთა, სუფთა დიზაინი და კომფორტული მენიუს გამოცდილება.",
    footer_desc_cart: "შეკვეთის მართვა ერთ გვერდზე, მარტივად და სწრაფად.",
    footer_desc_login: "უსაფრთხო და მარტივი ავტორიზაცია.",
    footer_desc_register: "რეგისტრაცია 1 წუთში, შეკვეთა რამდენიმე კლიკში.",
    footer_nav: "ნავიგაცია",
    footer_contact: "კონტაქტი",
    footer_language: "ენა",
    cart_eyebrow: "ონლაინ რესტორანი",
    cart_page_title: "შეკვეთების კალათა",
    cart_page_lead: "აქ შეგიძლია ნახო კალათაში დამატებული კერძები, შეცვალო რაოდენობა ან წაშალო შეკვეთა.",
    cart_back: "მენიუზე დაბრუნება",
    cart_ordered: "შეკვეთილი კერძები",
    cart_summary: "შეკვეთის შეჯამება",
    cart_summary_lead: "ჯამური საფასური ითვლება დინამიურად რაოდენობის ცვლილებისას.",
    cart_payable: "სულ გადასახდელი",
    auth_eyebrow: "ავტორიზაცია",
    login_page_title: "ანგარიშში შესვლა",
    login_lead: "შედი პროფილში და მართე შეკვეთები სწრაფად.",
    login_panel_title: "შესვლა",
    register_page_title: "ახალი ანგარიშის შექმნა",
    register_lead: "რეგისტრაციით მიიღებ სწრაფ შეკვეთას და კომფორტულ გამოცდილებას.",
    register_panel_title: "რეგისტრაცია",
    auth_name: "სახელი",
    auth_name_ph: "მაგ. ნიკა",
    auth_email: "ელფოსტა",
    auth_password: "პაროლი",
    auth_password_ph: "მინ. 6 სიმბოლო",
    login_submit: "შესვლა",
    register_submit: "ანგარიშის შექმნა",
    login_no_account: "არ გაქვს ანგარიში?",
    register_have_account: "უკვე გაქვს ანგარიში?",
    category_unknown: "უცნობი კატეგორია",
    spicy_tag: "სიმწარე {value}",
    veg_true: "ვეგეტარიანული",
    veg_false: "არავეგეტარიანული",
    nuts_true: "შეიცავს თხილს",
    nuts_false: "თხილის გარეშე",
    add_btn: "დამატება",
    unnamed: "უსახელო",
    product_generic: "პროდუქტი",
    product_number: "პროდუქტი #{id}",
    remove_btn: "წაშლა",
    status_loaded: "მონაცემები ჩაიტვირთა",
    status_added: "დამატებულია კალათაში",
    status_cart_updated: "კალათა განახლდა",
    status_removed: "წაიშალა კალათიდან",
    status_error: "დაფიქსირდა შეცდომა",
    status_api_down: "API მიუწვდომელია",
    status_qty_updated: "რაოდენობა განახლდა",
    status_item_removed: "კერძი წაიშალა კალათიდან",
    auth_login_success: "შესვლა წარმატებით დასრულდა",
    auth_register_success: "რეგისტრაცია წარმატებით დასრულდა",
    auth_login_failed: "შესვლა ვერ მოხერხდა",
    auth_register_failed: "რეგისტრაცია ვერ მოხერხდა",
    auth_name_short: "სახელი ძალიან მოკლეა",
    auth_email_invalid: "არასწორი ელფოსტა",
    auth_password_short: "პაროლი მინიმუმ 6 სიმბოლო უნდა იყოს",
    auth_email_exists: "ეს ელფოსტა უკვე დარეგისტრირებულია",
    auth_invalid_credentials: "არასწორი მონაცემები"
  },
  en: {
    nav_menu: "Menu",
    nav_cart: "Cart",
    nav_login: "Login",
    nav_register: "Register",
    nav_logout: "Logout",
    hero_eyebrow: "Flavor, style, and speed in one place",
    hero_title: "TasteLab",
    hero_lead: "Discover a standout menu, pick your favorites, and turn ordering into a delightful experience.",
    hero_cart_btn: "Order Cart",
    hero_auth_btn: "Authorization",
    filters_title: "Filters",
    filters_reset: "Reset",
    filters_category: "Category",
    filters_category_all: "All categories",
    filters_veg: "Vegetarian only",
    filters_nuts: "Nut free",
    filters_spicy: "Max spiciness",
    filters_search: "Search",
    filters_search_ph: "Dish name...",
    menu_title: "Menu",
    products_empty: "No products found.",
    products_count: "{count} products",
    cart_title: "Cart",
    cart_empty: "Cart is empty.",
    cart_total: "Total",
    footer_desc_home: "Fast ordering, clean design, and a smooth menu experience.",
    footer_desc_cart: "Manage your order on one page, quickly and easily.",
    footer_desc_login: "Secure and simple authorization.",
    footer_desc_register: "Register in 1 minute, order in a few clicks.",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_language: "Language",
    cart_eyebrow: "Online Restaurant",
    cart_page_title: "Order Cart",
    cart_page_lead: "Review your selected dishes, update quantity, or remove items.",
    cart_back: "Back to menu",
    cart_ordered: "Ordered dishes",
    cart_summary: "Order summary",
    cart_summary_lead: "Total price updates dynamically when quantity changes.",
    cart_payable: "Total payable",
    auth_eyebrow: "Authorization",
    login_page_title: "Sign in to your account",
    login_lead: "Sign in and manage your orders faster.",
    login_panel_title: "Login",
    register_page_title: "Create a new account",
    register_lead: "Register for faster ordering and a better experience.",
    register_panel_title: "Register",
    auth_name: "Name",
    auth_name_ph: "e.g. Nika",
    auth_email: "Email",
    auth_password: "Password",
    auth_password_ph: "min. 6 characters",
    login_submit: "Login",
    register_submit: "Create account",
    login_no_account: "Don't have an account?",
    register_have_account: "Already have an account?",
    category_unknown: "Unknown category",
    spicy_tag: "Spicy {value}",
    veg_true: "Vegetarian",
    veg_false: "Non-vegetarian",
    nuts_true: "Contains nuts",
    nuts_false: "Nut free",
    add_btn: "Add",
    unnamed: "Unnamed",
    product_generic: "Product",
    product_number: "Product #{id}",
    remove_btn: "Remove",
    status_loaded: "Data loaded",
    status_added: "Added to cart",
    status_cart_updated: "Cart updated",
    status_removed: "Removed from cart",
    status_error: "An error occurred",
    status_api_down: "API is unavailable",
    status_qty_updated: "Quantity updated",
    status_item_removed: "Item removed from cart",
    auth_login_success: "Login successful",
    auth_register_success: "Registration successful",
    auth_login_failed: "Login failed",
    auth_register_failed: "Registration failed",
    auth_name_short: "Name is too short",
    auth_email_invalid: "Invalid email",
    auth_password_short: "Password must be at least 6 characters",
    auth_email_exists: "This email is already registered",
    auth_invalid_credentials: "Invalid credentials"
  }
};

function getLanguage() {
  const storedRaw = localStorage.getItem(I18N_STORAGE_KEY);
  const stored = legacyLangMap[storedRaw] || storedRaw;
  if (storedRaw && storedRaw !== stored) {
    localStorage.setItem(I18N_STORAGE_KEY, stored);
  }
  return stored && dictionaries[stored] ? stored : "ka";
}

function formatTemplate(template, params = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => {
    return params[key] ?? "";
  });
}

function t(key, params) {
  const lang = getLanguage();
  const value = dictionaries[lang]?.[key] ?? dictionaries.ka[key] ?? key;
  return params ? formatTemplate(value, params) : value;
}

function applyTranslations() {
  const lang = getLanguage();
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (!key) return;
    node.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (!key) return;
    node.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    const code = btn.getAttribute("data-lang");
    btn.classList.toggle("is-active", code === lang);
  });

  document.querySelectorAll(".lang-switch").forEach((wrap) => {
    wrap.setAttribute("data-active-lang", lang);
  });
}

function setLanguage(lang) {
  const normalized = legacyLangMap[lang] || lang;
  if (!dictionaries[normalized]) return;
  localStorage.setItem(I18N_STORAGE_KEY, normalized);
  applyTranslations();
  window.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: normalized } }));
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    const rawCode = btn.getAttribute("data-lang");
    const normalizedCode = legacyLangMap[rawCode] || rawCode;

    if (normalizedCode !== rawCode) {
      btn.setAttribute("data-lang", normalizedCode);
    }

    if (normalizedCode === "ka") {
      btn.setAttribute("aria-label", "ქართული");
      btn.innerHTML = '<img src="https://flagcdn.com/w40/ge.png" alt="Georgia flag" loading="lazy" />';
    } else if (normalizedCode === "en") {
      btn.setAttribute("aria-label", "English");
      btn.innerHTML = '<img src="https://flagcdn.com/w40/gb.png" alt="UK flag" loading="lazy" />';
    }

    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });
  applyTranslations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLanguageSwitcher);
} else {
  initLanguageSwitcher();
}

window.I18N = {
  t,
  getLanguage,
  setLanguage
};
