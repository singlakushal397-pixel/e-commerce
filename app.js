// KushalKart.in Interactive Marketplace Engine
(() => {
  const STORAGE_KEY = "kushalkart_state_v2";

  const DEFAULT_STATE = {
    currency: "INR",
    user: { name: "Kushal", email: "kushal@kushalkart.in", phone: "+91 98765 43210" },
    location: { city: "Bengaluru", pin: "560001" },
    addresses: [
      { id: "addr-1", name: "Kushal Singla", phone: "9876543210", line: "42, 12th Main, Indiranagar", city: "Bengaluru", pin: "560001", tag: "Home" },
      { id: "addr-2", name: "Kushal Singla", phone: "9876543210", line: "Tower B, Tech Park, Bellandur", city: "Bengaluru", pin: "560103", tag: "Work" }
    ],
    selectedAddressId: "addr-1",
    cart: [
      { key: "anc-headphones|Matte Midnight|Standard Edition", productId: "anc-headphones", color: "Matte Midnight", variant: "Standard Edition", price: 8999, qty: 1, selected: true }
    ],
    savedForLater: [],
    wishlist: ["apex-5g", "arc-lamp"],
    recentIds: ["apex-5g", "ultrabook-pro", "anc-headphones"],
    appliedCoupon: "",
    reviews: JSON.parse(JSON.stringify(INITIAL_REVIEWS)),
    orders: [
      {
        id: "408-9182734-5510291",
        date: "04 Dec 2026",
        total: 6499,
        statusStep: 3, // 0 Ordered, 1 Packed, 2 Shipped, 3 Out for Delivery, 4 Delivered
        payment: "UPI (PhonePe / GPay)",
        address: "42, 12th Main, Indiranagar, Bengaluru 560001",
        items: [
          { productId: "day-tote", name: "Sable Full-Grain Vegetable-Tanned Leather Day Tote", color: "Cognac Tan", variant: "Standard (15\" Laptop)", price: 6499, qty: 1 }
        ]
      }
    ]
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...parsed };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  const persisted = loadPersisted();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)); } catch {}
  }

  // Runtime Filter / UI State
  const ui = {
    category: "All",
    query: "",
    minRating: 0,
    minPrice: null,
    maxPrice: null,
    primeOnly: false,
    dealsOnly: false,
    codOnly: false,
    minDiscount: 0,
    brands: new Set(),
    sort: "featured",
    view: "grid",
    heroIndex: 0,
    cardColorIndex: {}, // productId -> color index
    pdpCouponChecked: false
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const esc = (str) => String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  function formatPrice(inrAmount) {
    const cfg = CURRENCY_CONFIG[persisted.currency] || CURRENCY_CONFIG.INR;
    const val = Math.round(inrAmount * cfg.rate);
    return `${cfg.symbol}${val.toLocaleString(cfg.locale)}`;
  }

  function discountPct(p) {
    return Math.round(((p.mrp - p.price) / p.mrp) * 100);
  }

  function deliveryLabel(days) {
    const d = new Date(Date.now() + days * 86400000);
    if (days <= 1) return `Tomorrow, <strong>8 AM – 12 PM</strong>`;
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  }

  function starsHtml(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.4 ? 1 : 0;
    const empty = 5 - full - half;
    return "★".repeat(full) + (half ? "⯨" : "") + "☆".repeat(empty);
  }

  function getAllReviews(productId) {
    return persisted.reviews[productId] || [];
  }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ==================== HEADER & CATEGORY STRIP ====================
  function renderHeaderState() {
    $("#deliverName").textContent = `Deliver to ${persisted.user.name}`;
    $("#deliverCity").textContent = `${persisted.location.city} ${persisted.location.pin}`;
    $("#accountGreeting").textContent = `Hello, ${persisted.user.name}`;
    $("#megaUserName").textContent = persisted.user.name;
    $("#currencyFlag").textContent = persisted.currency === "INR" ? "🇮🇳" : "🇺🇸";
    $("#currencyCode").textContent = persisted.currency;

    const totalQty = persisted.cart.reduce((s, i) => s + i.qty, 0);
    $("#cartCount").textContent = totalQty;
    $("#drawerCartCount").textContent = totalQty;
    $("#wishCount").textContent = persisted.wishlist.length;
  }

  function initStaticMenus() {
    const searchSel = $("#searchCategory");
    searchSel.innerHTML = CATEGORIES.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");

    // Flipkart-style top icon strip
    const catColors = {
      All: "#eef4ff", Mobiles: "#e0f2fe", Electronics: "#f1f5f9", Audio: "#f3e8ff",
      Fashion: "#fff7ed", "Home & Kitchen": "#fef3c7", Appliances: "#ecfeff", Footwear: "#f0fdf4", Books: "#fefce8"
    };
    $("#catStrip").innerHTML = CATEGORIES.map((c) => `
      <button class="cat-pill ${ui.category === c.id ? "active" : ""}" data-cat="${esc(c.id)}">
        <div class="cat-thumb" style="background:${catColors[c.id] || "#f3f6fb"}">
          ${c.id === "All"
            ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2874f0" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`
            : getProductSvg(c.icon, "#2874f0", 36)}
        </div>
        <span>${esc(c.label)}</span>
      </button>
    `).join("");

    // Mega menu categories
    $("#megaCategories").innerHTML = CATEGORIES.filter((c) => c.id !== "All").map((c) => `
      <button class="mega-link" data-mega-cat="${esc(c.id)}">${esc(c.label)} <span>›</span></button>
    `).join("");
  }

  // ==================== HERO CAROUSEL & BENTO ====================
  function renderHero() {
    $("#heroTrack").innerHTML = HERO_SLIDES.map((s) => `
      <div class="hero-slide" style="background:${s.gradient}">
        <div class="hero-copy">
          <span class="hero-badge">${esc(s.badge)}</span>
          <h1>${esc(s.title)}</h1>
          <p>${esc(s.subtitle)}</p>
          <button class="hero-cta" style="background:${s.accent}" data-hero-cat="${esc(s.filterCategory)}">${esc(s.cta)} →</button>
        </div>
        <div class="hero-art">
          ${getHeroArtCards(s.filterCategory)}
        </div>
      </div>
    `).join("");

    $("#heroDots").innerHTML = HERO_SLIDES.map((_, i) => `
      <button class="hero-dot ${i === ui.heroIndex ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>
    `).join("");

    $("#bentoGrid").innerHTML = BENTO_CARDS.map((card) => `
      <div class="bento-card">
        <h3>${esc(card.title)}</h3>
        <div class="bento-items">
          ${card.items.map((it) => {
            const p = PRODUCTS.find((x) => x.id === it.productId);
            return `
              <button class="bento-tile" data-open-pdp="${esc(it.productId)}">
                <div class="bento-tile-img" style="background:${it.bg}">
                  ${p ? getProductImageHtml(p, "product-photo") : ""}
                </div>
                <span>${esc(it.label)}</span>
              </button>
            `;
          }).join("")}
        </div>
        <button class="bento-link" data-cat="${esc(card.category)}">${esc(card.linkText)}</button>
      </div>
    `).join("");
  }

  function getHeroArtCards(category) {
    const picks = PRODUCTS.filter((p) => p.category === category || category === "Electronics" && p.category === "Audio").slice(0, 2);
    return picks.map((p) => `
      <div class="hero-art-card" style="cursor:pointer" data-open-pdp="${esc(p.id)}">
        ${getProductImageHtml(p, "product-photo")}
        <div style="font-size:12px;font-weight:700;margin-top:6px;">${esc(p.shortName)}</div>
        <div style="font-size:13px;color:#ffd814;font-weight:800;">${formatPrice(p.price)}</div>
      </div>
    `).join("");
  }

  function setHeroSlide(idx) {
    ui.heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    $("#heroTrack").style.transform = `translateX(-${ui.heroIndex * 100}%)`;
    $$(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === ui.heroIndex));
  }

  // ==================== DEALS RAIL & COUNTDOWN ====================
  function renderDealsRail() {
    const deals = PRODUCTS.filter((p) => p.deal);
    $("#dealsRail").innerHTML = deals.map((p) => `
      <div class="deal-mini-card" data-open-pdp="${esc(p.id)}">
        <div class="deal-img-box" style="background:${p.hue}">
          ${getProductImageHtml(p, "product-photo")}
        </div>
        <div class="deal-tag-row">
          <span class="deal-pct">${discountPct(p)}% off</span>
          <span class="deal-label">Limited time deal</span>
        </div>
        <div class="deal-title">${esc(p.shortName)} — ${esc(p.brand)}</div>
        <div class="deal-price-row">
          <span class="deal-price">${formatPrice(p.price)}</span>
          <span class="deal-mrp">${formatPrice(p.mrp)}</span>
        </div>
        <div class="claim-bar"><div class="claim-fill" style="width:${p.dealClaimed}%"></div></div>
        <div class="claim-text">${p.dealClaimed}% claimed · ${p.prime ? "Prime Free Delivery" : "Fast Shipping"}</div>
      </div>
    `).join("");
  }

  function startDealCountdown() {
    let seconds = 4 * 3600 + 23 * 60 + 18;
    const tick = () => {
      const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      const el = $("#dealCountdown");
      if (el) el.textContent = `Ends in ${h}h ${m}m ${s}s`;
      seconds = seconds > 0 ? seconds - 1 : 4 * 3600;
    };
    tick();
    setInterval(tick, 1000);
  }

  // ==================== FILTER SIDEBAR & CATALOG ====================
  function renderFilterSidebar() {
    const counts = {};
    PRODUCTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });

    $("#sidebarCategories").innerHTML = CATEGORIES.map((c) => {
      const cnt = c.id === "All" ? PRODUCTS.length : (counts[c.id] || 0);
      return `
        <button class="cat-filter-btn ${ui.category === c.id ? "active" : ""}" data-cat="${esc(c.id)}">
          <span>${esc(c.label)}</span>
          <span class="filter-count">${cnt}</span>
        </button>
      `;
    }).join("");

    const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
    $("#brandFilters").innerHTML = brands.map((b) => `
      <label class="filter-opt">
        <input type="checkbox" class="brand-cb" value="${esc(b)}" ${ui.brands.has(b) ? "checked" : ""} />
        <span>${esc(b)}</span>
      </label>
    `).join("");
  }

  function getFilteredProducts() {
    const q = ui.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (ui.category !== "All" && p.category !== ui.category) return false;
      if (q) {
        const hay = `${p.name} ${p.shortName} ${p.brand} ${p.category} ${p.highlights.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (p.rating < ui.minRating) return false;
      if (ui.minPrice !== null && p.price < ui.minPrice) return false;
      if (ui.maxPrice !== null && p.price > ui.maxPrice) return false;
      if (ui.primeOnly && !p.prime) return false;
      if (ui.dealsOnly && !p.deal) return false;
      if (ui.codOnly && !p.cod) return false;
      if (discountPct(p) < ui.minDiscount) return false;
      if (ui.brands.size > 0 && !ui.brands.has(p.brand)) return false;
      return true;
    });

    if (ui.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (ui.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (ui.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else if (ui.sort === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
    return list;
  }

  function renderActivePills() {
    const pills = [];
    if (ui.category !== "All") pills.push({ key: "cat", label: `Category: ${ui.category}` });
    if (ui.query.trim()) pills.push({ key: "query", label: `Search: "${ui.query.trim()}"` });
    if (ui.minRating > 0) pills.push({ key: "rating", label: `${ui.minRating}★ & up` });
    if (ui.minPrice !== null || ui.maxPrice !== null) {
      pills.push({ key: "price", label: `Price: ${ui.minPrice ? formatPrice(ui.minPrice) : "0"} – ${ui.maxPrice ? formatPrice(ui.maxPrice) : "Any"}` });
    }
    if (ui.primeOnly) pills.push({ key: "prime", label: "Prime / Assured" });
    if (ui.dealsOnly) pills.push({ key: "deals", label: "Today's Deals" });
    if (ui.codOnly) pills.push({ key: "cod", label: "Pay on Delivery" });
    if (ui.minDiscount > 0) pills.push({ key: "discount", label: `${ui.minDiscount}%+ Off` });
    ui.brands.forEach((b) => pills.push({ key: `brand:${b}`, label: `Brand: ${b}` }));

    $("#activePills").innerHTML = pills.map((p) => `
      <span class="active-pill">${esc(p.label)} <button data-remove-pill="${esc(p.key)}" aria-label="Remove filter">✕</button></span>
    `).join("");
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    $("#resultsCount").innerHTML = `Showing <strong>${list.length}</strong> of ${PRODUCTS.length} results ${ui.category !== "All" ? `in <strong>${esc(ui.category)}</strong>` : ""}`;
    renderActivePills();

    // Update top strip active state
    $$(".cat-pill").forEach((el) => el.classList.toggle("active", el.dataset.cat === ui.category));
    $$(".sub-link[data-cat]").forEach((el) => el.classList.toggle("active", el.dataset.cat === ui.category));
    renderFilterSidebar();

    const grid = $("#productGrid");
    grid.classList.toggle("list-view", ui.view === "list");

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No products match your filters</h3>
          <p style="color:var(--muted)">Try clearing some filters or searching for another term like "5G", "headphones", or "lamp".</p>
          <button class="btn-amz" style="max-width:200px" id="emptyClearBtn">Reset all filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((p) => {
      const disc = discountPct(p);
      const colorIdx = ui.cardColorIndex[p.id] || 0;
      const activeColor = p.colors[colorIdx] || p.colors[0];
      const defaultVariant = p.variants[0]?.label || "Standard";
      const cartItem = persisted.cart.find((c) => c.productId === p.id && c.color === activeColor.name && c.variant === defaultVariant);
      const isWished = persisted.wishlist.includes(p.id);

      return `
        <article class="p-card">
          <div class="p-img-area" style="background:${p.hue}" data-open-pdp="${esc(p.id)}">
            ${p.badge ? `<span class="p-badge ${p.deal ? "deal" : ""}">${esc(p.badge)}</span>` : ""}
            <button class="p-wish-btn ${isWished ? "active" : ""}" data-toggle-wish="${esc(p.id)}" aria-label="Toggle wishlist">
              ${isWished ? "♥" : "♡"}
            </button>
            ${getProductImageHtml(p, "product-photo")}
          </div>
          <div class="p-body">
            <div class="p-brand-row">
              <span>${esc(p.brand)}</span>
              ${p.choice ? `<span class="p-choice-pill ${p.choice === "Assured" ? "assured" : ""}">${esc(p.choice)}</span>` : ""}
            </div>
            <h3 class="p-title" data-open-pdp="${esc(p.id)}">${esc(p.name)}</h3>
            ${p.colors.length > 1 ? `
              <div class="p-swatches" title="Select finish">
                ${p.colors.map((c, idx) => `
                  <button class="swatch-dot ${idx === colorIdx ? "active" : ""}" style="background:${c.hex}" data-card-color="${esc(p.id)}:${idx}" aria-label="${esc(c.name)}"></button>
                `).join("")}
              </div>
            ` : ""}
            <div class="p-rating">
              <span class="rating-box">${p.rating} ★</span>
              <span class="stars">${starsHtml(p.rating)}</span>
              <span class="rev-count">(${p.reviewsCount.toLocaleString()})</span>
            </div>
            <div class="bought-text">${esc(p.boughtCount)}</div>
            <div class="p-price-block">
              <span class="p-price">${formatPrice(p.price)}</span>
              <span class="p-mrp">${formatPrice(p.mrp)}</span>
              <span class="p-off">(${disc}% off)</span>
            </div>
            <div class="p-delivery">
              ${p.prime ? `<span class="prime-check">✓</span><span class="prime-tag">prime</span>` : ""}
              FREE delivery <span>${deliveryLabel(p.deliveryDays)}</span> to ${esc(persisted.location.city)}
            </div>
            <div class="p-actions">
              ${cartItem ? `
                <div class="card-qty-pill">
                  <button data-cart-delta="${esc(cartItem.key)}:-1" aria-label="Decrease">−</button>
                  <span>${cartItem.qty}</span>
                  <button data-cart-delta="${esc(cartItem.key)}:1" aria-label="Increase">+</button>
                </div>
              ` : `
                <button class="btn-amz" data-quick-add="${esc(p.id)}">Add to Cart</button>
              `}
              <button class="btn-buy" data-quick-buy="${esc(p.id)}">Buy Now</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ==================== RECENTLY VIEWED ====================
  function renderRecentlyViewed() {
    const items = persisted.recentIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    const sec = $("#recentSection");
    if (!items.length) {
      sec.style.display = "none";
      return;
    }
    sec.style.display = "block";
    $("#recentRail").innerHTML = items.map((p) => `
      <div class="deal-mini-card" data-open-pdp="${esc(p.id)}">
        <div class="deal-img-box" style="background:${p.hue}">
          ${getProductImageHtml(p, "product-photo")}
        </div>
        <div class="deal-title">${esc(p.shortName)}</div>
        <div class="deal-price-row">
          <span class="deal-price">${formatPrice(p.price)}</span>
          <span class="deal-mrp">${formatPrice(p.mrp)}</span>
        </div>
        <div class="p-rating"><span class="rating-box">${p.rating} ★</span><span class="rev-count">(${p.reviewsCount})</span></div>
      </div>
    `).join("");
  }

  // ==================== CART LOGIC & DRAWER ====================
  function addToCart(productId, colorName, variantLabel, unitPrice, qty = 1) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const color = colorName || p.colors[0].name;
    const variant = variantLabel || (p.variants[0]?.label || "Standard");
    const price = unitPrice ?? p.price;
    const key = `${productId}|${color}|${variant}`;

    const existing = persisted.cart.find((c) => c.key === key);
    if (existing) existing.qty += qty;
    else persisted.cart.push({ key, productId, color, variant, price, qty, selected: true });

    saveState();
    renderHeaderState();
    renderCatalog();
    renderCartDrawer();
    toast(`${p.shortName} added to Cart`);
  }

  function updateCartQty(key, delta) {
    const idx = persisted.cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    persisted.cart[idx].qty += delta;
    if (persisted.cart[idx].qty <= 0) persisted.cart.splice(idx, 1);
    saveState();
    renderHeaderState();
    renderCatalog();
    renderCartDrawer();
  }

  function calculateCartTotals() {
    const selectedItems = persisted.cart.filter((i) => i.selected);
    const subtotal = selectedItems.reduce((s, i) => s + i.price * i.qty, 0);
    let discount = 0;
    const code = persisted.appliedCoupon;
    if (code && COUPONS[code]) {
      const c = COUPONS[code];
      if (c.type === "percent") {
        discount = Math.min(Math.round((subtotal * c.value) / 100), c.maxDiscount);
      } else if (c.type === "flat") {
        if (subtotal >= (c.minOrder || 0)) discount = c.value;
      }
    }
    const threshold = persisted.currency === "INR" ? 499 : Math.round(35 / CURRENCY_CONFIG.USD.rate);
    const shipping = subtotal === 0 || subtotal >= threshold ? 0 : 79;
    return { selectedItems, subtotal, discount, shipping, total: Math.max(0, subtotal - discount + shipping), threshold };
  }

  function renderCartDrawer() {
    const { selectedItems, subtotal, discount, shipping, total, threshold } = calculateCartTotals();
    const pct = Math.min(100, Math.round((subtotal / threshold) * 100));

    let bodyHtml = `
      <div class="free-ship-banner">
        ${subtotal >= threshold
          ? `<strong>✓ Your order qualifies for FREE Delivery!</strong> Select this option at checkout.`
          : `Add <strong>${formatPrice(threshold - subtotal)}</strong> more to get <strong>FREE Delivery</strong>`}
        <div class="ship-progress"><div class="ship-progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;

    if (!persisted.cart.length) {
      bodyHtml += `
        <div style="text-align:center;padding:34px 12px;">
          <div style="font-size:42px;margin-bottom:8px;">🛒</div>
          <h3 style="margin:0 0 6px;">Your KushalKart Cart is empty</h3>
          <p style="color:var(--muted);font-size:13px;">Check out Today's Deals or browse top electronics and home essentials.</p>
        </div>
      `;
    } else {
      bodyHtml += persisted.cart.map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.productId);
        if (!p) return "";
        return `
          <div class="cart-row">
            <input type="checkbox" ${item.selected ? "checked" : ""} data-cart-select="${esc(item.key)}" aria-label="Select item" style="margin-top:6px;" />
            <div class="cart-thumb" style="background:${p.hue}" data-open-pdp="${esc(p.id)}">
              ${getProductImageHtml(p, "product-photo")}
            </div>
            <div class="cart-meta">
              <h4>${esc(p.shortName)}</h4>
              <div class="cart-variant-tag">${esc(item.color)} · ${esc(item.variant)}</div>
              <div class="cart-price-line">${formatPrice(item.price)}</div>
              <div class="cart-controls">
                <div class="qty-box">
                  <button data-cart-delta="${esc(item.key)}:-1">−</button>
                  <span>${item.qty}</span>
                  <button data-cart-delta="${esc(item.key)}:1">+</button>
                </div>
                <button class="text-link-btn" data-cart-remove="${esc(item.key)}">Delete</button>
                <span style="color:#ddd">|</span>
                <button class="text-link-btn" data-save-later="${esc(item.key)}">Save for later</button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    if (persisted.savedForLater.length) {
      bodyHtml += `
        <div style="margin-top:18px;padding-top:12px;border-top:2px solid var(--border);">
          <h4 style="margin:0 0 8px;">Saved for later (${persisted.savedForLater.length})</h4>
          ${persisted.savedForLater.map((item, idx) => {
            const p = PRODUCTS.find((x) => x.id === item.productId);
            if (!p) return "";
            return `
              <div class="cart-row" style="grid-template-columns:60px 1fr;">
                <div class="cart-thumb" style="width:60px;height:60px;background:${p.hue}">${getProductImageHtml(p, "product-photo")}</div>
                <div class="cart-meta">
                  <h4>${esc(p.shortName)}</h4>
                  <div class="cart-price-line">${formatPrice(item.price)}</div>
                  <div class="cart-controls">
                    <button class="btn-outline" style="padding:4px 10px;font-size:12px" data-move-cart="${idx}">Move to Cart</button>
                    <button class="text-link-btn" data-remove-saved="${idx}">Remove</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    $("#cartDrawerBody").innerHTML = bodyHtml;

    $("#cartDrawerFoot").innerHTML = `
      <div class="coupon-box">
        <input type="text" id="couponInput" placeholder="Promo code (e.g. SAVE10)" value="${esc(persisted.appliedCoupon)}" />
        <button class="btn-outline" id="applyCouponBtn">Apply</button>
      </div>
      <div class="coupon-hints">
        Try: <code data-use-coupon="SAVE10">SAVE10</code> · <code data-use-coupon="WELCOME500">WELCOME500</code> · <code data-use-coupon="FESTIVE20">FESTIVE20</code>
      </div>
      <div class="summary-line"><span>Subtotal (${selectedItems.reduce((s, i) => s + i.qty, 0)} items)</span><span>${formatPrice(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-line" style="color:var(--green)"><span>Coupon (${esc(persisted.appliedCoupon)})</span><span>−${formatPrice(discount)}</span></div>` : ""}
      <div class="summary-line"><span>Delivery</span><span>${shipping === 0 ? `<strong style="color:var(--green)">FREE</strong>` : formatPrice(shipping)}</span></div>
      <div class="summary-line total"><span>Order Total</span><span>${formatPrice(total)}</span></div>
      <button class="btn-amz" style="width:100%;margin-top:10px;padding:11px;font-size:14px;" id="proceedCheckoutBtn" ${!selectedItems.length ? "disabled" : ""}>
        Proceed to Buy (${selectedItems.reduce((s, i) => s + i.qty, 0)} items)
      </button>
    `;
  }

  // ==================== DRAWER / MODAL HELPERS ====================
  function closeAllOverlays() {
    $("#backdrop").classList.remove("open");
    $("#cartDrawer").classList.remove("open");
    $("#megaDrawer").classList.remove("open");
    $("#filterSidebar").classList.remove("open");
    const m = $("#centerModal");
    m.classList.remove("open", "sm", "md");
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    $("#backdrop").classList.add("open");
    $("#cartDrawer").classList.add("open");
  }

  function openMegaMenu() {
    closeAllOverlays();
    $("#backdrop").classList.add("open");
    $("#megaDrawer").classList.add("open");
  }

  function openModal(title, html, sizeClass = "") {
    closeAllOverlays();
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = html;
    const m = $("#centerModal");
    if (sizeClass) m.classList.add(sizeClass);
    $("#backdrop").classList.add("open");
    m.classList.add("open");
  }

  // ==================== PRODUCT DETAIL PAGE (PDP MODAL) ====================
  function openPDP(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;

    // Record recently viewed
    persisted.recentIds = [productId, ...persisted.recentIds.filter((id) => id !== productId)].slice(0, 8);
    saveState();
    renderRecentlyViewed();

    let selColorIdx = ui.cardColorIndex[p.id] || 0;
    let selVarIdx = 0;
    let selAngle = 0;
    let couponApplied = false;

    const renderPDPContent = () => {
      const color = p.colors[selColorIdx] || p.colors[0];
      const variant = p.variants[selVarIdx] || { label: "Standard", priceDelta: 0 };
      const activePrice = Math.max(199, p.price + (variant.priceDelta || 0) - (couponApplied ? 500 : 0));
      const disc = Math.round(((p.mrp - activePrice) / p.mrp) * 100);
      const reviews = getAllReviews(p.id);
      const isWished = persisted.wishlist.includes(p.id);

      const fbtProducts = [p, ...p.frequentlyBought.map((id) => PRODUCTS.find((x) => x.id === id)).filter(Boolean)];
      const fbtTotal = fbtProducts.reduce((s, item) => s + item.price, 0);

      const angleLabels = ["Front View", "Studio Angle", "Finish Detail", "Dimensions"];
      const angleScale = [1, 1.12, 1.25, 0.92][selAngle] || 1;
      const angleBg = [p.hue, "#f8fafc", "#fffbeb", "#f1f5f9"][selAngle] || p.hue;

      const html = `
        <div style="font-size:12px;color:var(--muted);margin-bottom:12px;">
          Home › ${esc(p.category)} › ${esc(p.brand)} › <strong>${esc(p.shortName)}</strong>
        </div>
        <div class="pdp-grid">
          <!-- Left: Gallery -->
          <div class="pdp-gallery">
            <div class="pdp-main-img" style="background:${angleBg}">
              ${p.badge ? `<span class="p-badge ${p.deal ? "deal" : ""}">${esc(p.badge)}</span>` : ""}
              <div style="transform:scale(${angleScale});transition:0.25s ease;width:100%;height:100%;display:grid;place-items:center;">
                ${getProductImageHtml(p, "product-photo")}
              </div>
            </div>
            <div class="pdp-thumbs">
              ${angleLabels.map((lbl, idx) => `
                <button class="pdp-thumb ${idx === selAngle ? "active" : ""}" data-pdp-angle="${idx}">
                  ${getProductImageHtml(p, "product-photo")}
                </button>
              `).join("")}
            </div>
            <div style="font-size:11px;color:var(--muted);text-align:center;margin-top:6px;">Hover image to zoom · ${angleLabels[selAngle]}</div>
          </div>

          <!-- Center: Info, Offers, Variants, Specs -->
          <div class="pdp-center">
            <span class="pdp-brand-link">Visit the ${esc(p.brand)} Store</span>
            <h1>${esc(p.name)}</h1>
            <div class="p-rating" style="margin-bottom:8px;">
              <span class="rating-box">${p.rating} ★</span>
              <span class="stars">${starsHtml(p.rating)}</span>
              <span class="rev-count">${p.reviewsCount.toLocaleString()} ratings</span>
              <span style="color:#ccc">|</span>
              <span style="font-size:12px;color:var(--muted)">${esc(p.boughtCount)}</span>
            </div>

            <div class="pdp-price-box">
              <div>
                <span class="pdp-disc-pct">-${disc}%</span>
                <span class="pdp-disc-price">${formatPrice(activePrice)}</span>
              </div>
              <div style="font-size:12px;color:var(--muted);margin-top:4px;">
                M.R.P.: <span style="text-decoration:line-through">${formatPrice(p.mrp)}</span> · Inclusive of all taxes
              </div>
              <label style="display:inline-flex;align-items:center;gap:8px;margin-top:8px;background:#fff7ed;border:1px dashed #fb923c;padding:5px 10px;border-radius:5px;font-size:12px;cursor:pointer;">
                <input type="checkbox" id="pdpCouponCb" ${couponApplied ? "checked" : ""} />
                <span><strong style="color:#c2410c;background:#ffedd5;padding:1px 5px;border-radius:3px;">Save ₹500</strong> Apply instant coupon</span>
              </label>
            </div>

            <div class="offers-grid">
              <div class="offer-card"><strong>Bank Offer</strong>10% Instant Discount up to ₹2,000 on HDFC & SBI Credit Cards</div>
              <div class="offer-card"><strong>No Cost EMI</strong>EMI starts at ${formatPrice(Math.round(activePrice / 6))}/mo. Zero processing fee</div>
            </div>

            ${p.colors.length > 0 ? `
              <div class="variant-group">
                <label>Colour: <strong>${esc(color.name)}</strong></label>
                <div class="variant-pills">
                  ${p.colors.map((c, idx) => `
                    <button class="var-pill ${idx === selColorIdx ? "active" : ""}" data-pdp-color="${idx}">
                      <span class="swatch-dot" style="background:${c.hex}"></span>
                      ${esc(c.name)}
                    </button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            ${p.variants.length > 0 ? `
              <div class="variant-group">
                <label>Configuration / Size: <strong>${esc(variant.label)}</strong></label>
                <div class="variant-pills">
                  ${p.variants.map((v, idx) => `
                    <button class="var-pill ${idx === selVarIdx ? "active" : ""}" data-pdp-var="${idx}">${esc(v.label)}</button>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <h4 style="margin:14px 0 6px;">About this item</h4>
            <ul class="pdp-highlights">
              ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>

            <h4 style="margin:14px 0 6px;">Technical Details</h4>
            <table class="specs-table">
              ${Object.entries(p.specs).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}
            </table>
          </div>

          <!-- Right: Buy Box -->
          <div class="pdp-buybox">
            <div style="font-size:24px;font-weight:700;">${formatPrice(activePrice)}</div>
            <div style="font-size:13px;">
              ${p.prime ? `<span class="prime-check">✓</span><span class="prime-tag">prime</span>` : ""}
              <strong>FREE delivery</strong> ${deliveryLabel(p.deliveryDays)}
            </div>
            <div style="font-size:12px;color:var(--link);">
              📍 Deliver to ${esc(persisted.user.name)} – ${esc(persisted.location.city)} ${esc(persisted.location.pin)}
            </div>
            <div class="in-stock">In stock</div>
            <div class="buybox-meta">
              <div>Ships from: <strong>KushalKart</strong></div>
              <div>Sold by: <strong style="color:var(--link)">${esc(p.seller)}</strong></div>
              <div>Warranty: <strong>${esc(p.warranty)}</strong></div>
              <div>Payment: <strong>${p.cod ? "Cash on Delivery eligible" : "Prepaid / UPI / Card"}</strong></div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <label for="pdpQty" style="font-size:12px;font-weight:600;">Quantity:</label>
              <select id="pdpQty" style="padding:5px 8px;border-radius:6px;border:1px solid var(--border);background:#f0f2f2;">
                ${[1,2,3,4,5].map((n) => `<option value="${n}">${n}</option>`).join("")}
              </select>
            </div>
            <button class="btn-amz" id="pdpAddCart">Add to Cart</button>
            <button class="btn-buy" id="pdpBuyNow">Buy Now</button>
            <button class="btn-outline" id="pdpWishBtn">${isWished ? "♥ In Your Wish List" : "♡ Add to Wish List"}</button>
            <div style="font-size:11px;color:var(--muted);text-align:center;">🔒 Secure transaction · 7-day easy replacement</div>
          </div>
        </div>

        <!-- Frequently Bought Together -->
        <div class="fbt-box">
          <h4 style="margin:0;">Frequently bought together</h4>
          <div class="fbt-row">
            ${fbtProducts.map((fp, i) => `
              ${i > 0 ? `<span style="font-size:20px;color:var(--muted);font-weight:700;">+</span>` : ""}
              <div class="fbt-item">
                ${getProductImageHtml(fp, "product-photo", "width:48px;height:48px;flex-shrink:0")}
                <div>
                  <div style="font-size:12px;font-weight:600;">${esc(fp.shortName)}</div>
                  <div style="font-size:12px;color:var(--deal-red);font-weight:700;">${formatPrice(fp.price)}</div>
                </div>
              </div>
            `).join("")}
            <div style="margin-left:auto;text-align:right;">
              <div style="font-size:13px;margin-bottom:6px;">Total price: <strong>${formatPrice(fbtTotal)}</strong></div>
              <button class="btn-amz" id="addFbtBundleBtn">Add all ${fbtProducts.length} to Cart</button>
            </div>
          </div>
        </div>

        <!-- Customer Reviews -->
        <div class="reviews-wrap">
          <div>
            <h3 style="margin:0 0 6px;">Customer reviews</h3>
            <div class="p-rating" style="margin-bottom:10px;">
              <span class="stars" style="font-size:18px;">${starsHtml(p.rating)}</span>
              <strong>${p.rating} out of 5</strong>
            </div>
            ${[
              { star: 5, pct: 74 },
              { star: 4, pct: 17 },
              { star: 3, pct: 5 },
              { star: 2, pct: 2 },
              { star: 1, pct: 2 }
            ].map((r) => `
              <div class="rating-bar-row">
                <span style="width:42px;color:var(--link)">${r.star} star</span>
                <div class="rating-track"><div class="rating-fill" style="width:${r.pct}%"></div></div>
                <span style="width:32px;text-align:right">${r.pct}%</span>
              </div>
            `).join("")}

            <form id="writeReviewForm" style="margin-top:16px;padding:12px;background:#f8fafc;border:1px solid var(--border-light);border-radius:8px;display:grid;gap:8px;">
              <strong style="font-size:13px;">Write a customer review</strong>
              <select name="rating" style="padding:6px;border:1px solid var(--border);border-radius:6px;">
                <option value="5">★★★★★ (5/5) Love it</option>
                <option value="4">★★★★☆ (4/5) Good</option>
                <option value="3">★★★☆☆ (3/5) Okay</option>
                <option value="2">★★☆☆☆ (2/5) Subpar</option>
              </select>
              <input name="title" required placeholder="Headline (e.g. Worth every rupee)" style="padding:7px;border:1px solid var(--border);border-radius:6px;" />
              <textarea name="text" required rows="2" placeholder="What did you like or dislike?" style="padding:7px;border:1px solid var(--border);border-radius:6px;"></textarea>
              <button type="submit" class="btn-outline">Submit Review</button>
            </form>
          </div>

          <div>
            <h4 style="margin:0 0 8px;">Top reviews from India</h4>
            ${reviews.length ? reviews.map((rv) => `
              <div class="review-card">
                <div style="font-weight:600;font-size:13px;">👤 ${esc(rv.user)}</div>
                <div style="display:flex;align-items:center;gap:8px;margin:4px 0;">
                  <span class="stars">${starsHtml(rv.rating)}</span>
                  <strong>${esc(rv.title)}</strong>
                </div>
                <div style="font-size:11px;color:var(--muted);margin-bottom:5px;">
                  Reviewed on ${esc(rv.date)} · ${rv.verified ? `<span class="verified-badge">Verified Purchase</span>` : ""}
                </div>
                <p style="margin:0;font-size:13px;">${esc(rv.text)}</p>
              </div>
            `).join("") : `<p style="color:var(--muted);">No written reviews yet. Be the first to review ${esc(p.shortName)}!</p>`}
          </div>
        </div>
      `;

      openModal(p.shortName, html);

      // Attach PDP-specific handlers
      $$("[data-pdp-angle]").forEach((b) => b.addEventListener("click", () => { selAngle = Number(b.dataset.pdpAngle); renderPDPContent(); }));
      $$("[data-pdp-color]").forEach((b) => b.addEventListener("click", () => { selColorIdx = Number(b.dataset.pdpColor); renderPDPContent(); }));
      $$("[data-pdp-var]").forEach((b) => b.addEventListener("click", () => { selVarIdx = Number(b.dataset.pdpVar); renderPDPContent(); }));
      $("#pdpCouponCb").addEventListener("change", (e) => { couponApplied = e.target.checked; renderPDPContent(); });

      $("#pdpAddCart").addEventListener("click", () => {
        const qty = Number($("#pdpQty").value || 1);
        addToCart(p.id, color.name, variant.label, activePrice, qty);
      });
      $("#pdpBuyNow").addEventListener("click", () => {
        const qty = Number($("#pdpQty").value || 1);
        addToCart(p.id, color.name, variant.label, activePrice, qty);
        openCheckoutModal();
      });
      $("#pdpWishBtn").addEventListener("click", () => {
        toggleWishlist(p.id);
        renderPDPContent();
      });
      $("#addFbtBundleBtn").addEventListener("click", () => {
        fbtProducts.forEach((fp) => addToCart(fp.id, fp.colors[0].name, fp.variants[0]?.label, fp.price, 1));
        openCartDrawer();
      });
      $("#writeReviewForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const newRev = {
          user: `${persisted.user.name} (You)`,
          rating: Number(fd.get("rating")),
          title: String(fd.get("title")),
          text: String(fd.get("text")),
          date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
          verified: true
        };
        if (!persisted.reviews[p.id]) persisted.reviews[p.id] = [];
        persisted.reviews[p.id].unshift(newRev);
        saveState();
        toast("Review submitted — thank you!");
        renderPDPContent();
      });
    };

    renderPDPContent();
  }

  // ==================== CHECKOUT MODAL ====================
  function openCheckoutModal() {
    const { selectedItems, subtotal, discount, shipping, total } = calculateCartTotals();
    if (!selectedItems.length) {
      toast("Select at least one item in your cart");
      return;
    }

    let step = 1;
    let paymentMethod = "UPI (PhonePe / GPay / BHIM)";
    let deliverySpeed = "standard";

    const renderCheckout = () => {
      const expressFee = deliverySpeed === "express" ? 99 : 0;
      const finalTotal = total + expressFee;

      let stepBody = "";
      if (step === 1) {
        stepBody = `
          <h4 style="margin:0 0 10px;">1. Select a delivery address</h4>
          ${persisted.addresses.map((a) => `
            <label class="pay-option ${persisted.selectedAddressId === a.id ? "selected" : ""}">
              <input type="radio" name="selAddr" value="${esc(a.id)}" ${persisted.selectedAddressId === a.id ? "checked" : ""} />
              <div>
                <strong>${esc(a.name)}</strong> <span style="background:#eef4ff;color:var(--fk-blue);font-size:11px;padding:1px 6px;border-radius:4px;font-weight:700;">${esc(a.tag)}</span>
                <div style="font-size:12px;color:var(--muted);">${esc(a.line)}, ${esc(a.city)} – ${esc(a.pin)} · Phone: ${esc(a.phone)}</div>
              </div>
            </label>
          `).join("")}
          <details style="margin-top:10px;border:1px solid var(--border-light);padding:10px;border-radius:8px;">
            <summary style="cursor:pointer;font-weight:600;color:var(--link);">+ Add a new delivery address</summary>
            <form id="newAddrForm" class="checkout-form-grid" style="margin-top:10px;">
              <label class="field">Full Name<input name="name" required value="${esc(persisted.user.name)}" /></label>
              <label class="field">Mobile Number<input name="phone" required placeholder="10-digit number" /></label>
              <label class="field full">Street / House / Landmark<input name="line" required placeholder="Flat 301, MG Road" /></label>
              <label class="field">City<input name="city" required value="${esc(persisted.location.city)}" /></label>
              <label class="field">PIN Code<input name="pin" required pattern="\\d{6}" placeholder="560001" /></label>
              <button class="btn-outline" type="submit" style="grid-column:1/-1;">Save & Use This Address</button>
            </form>
          </details>
          <div style="display:flex;justify-content:flex-end;margin-top:16px;">
            <button class="btn-amz" style="max-width:240px;" id="toStep2Btn">Deliver to this address →</button>
          </div>
        `;
      } else if (step === 2) {
        const payMethods = [
          { label: "UPI (PhonePe / GPay / BHIM)", sub: "Instant approval via UPI ID or QR" },
          { label: "Credit or Debit Card", sub: "Visa, Mastercard, RuPay · Extra 10% Bank Offer" },
          { label: "No-Cost EMI", sub: `Starting ${formatPrice(Math.round(finalTotal / 6))}/month` },
          { label: "Cash on Delivery / Pay on Delivery", sub: "Pay via cash or UPI at your doorstep" }
        ];
        stepBody = `
          <h4 style="margin:0 0 10px;">2. Select a payment method</h4>
          ${payMethods.map((pm) => `
            <label class="pay-option ${paymentMethod === pm.label ? "selected" : ""}">
              <input type="radio" name="payMethod" value="${esc(pm.label)}" ${paymentMethod === pm.label ? "checked" : ""} />
              <div>
                <strong>${esc(pm.label)}</strong>
                <div style="font-size:12px;color:var(--muted);">${esc(pm.sub)}</div>
              </div>
            </label>
          `).join("")}
          <div style="display:flex;justify-content:space-between;margin-top:16px;">
            <button class="btn-outline" id="backTo1Btn">← Back</button>
            <button class="btn-amz" style="max-width:240px;" id="toStep3Btn">Use this payment method →</button>
          </div>
        `;
      } else {
        const addr = persisted.addresses.find((a) => a.id === persisted.selectedAddressId) || persisted.addresses[0];
        stepBody = `
          <h4 style="margin:0 0 10px;">3. Review items and delivery speed</h4>
          <div style="background:#f8fafc;border:1px solid var(--border-light);border-radius:8px;padding:10px 12px;font-size:12px;margin-bottom:12px;">
            <div><strong>Shipping to:</strong> ${esc(addr.name)}, ${esc(addr.line)}, ${esc(addr.city)} ${esc(addr.pin)}</div>
            <div><strong>Payment:</strong> ${esc(paymentMethod)}</div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <label class="pay-option ${deliverySpeed === "standard" ? "selected" : ""}" style="margin:0;">
              <input type="radio" name="delSpeed" value="standard" ${deliverySpeed === "standard" ? "checked" : ""} />
              <div><strong>FREE Standard Delivery</strong><div style="font-size:11px;color:var(--muted)">1–2 Days</div></div>
            </label>
            <label class="pay-option ${deliverySpeed === "express" ? "selected" : ""}" style="margin:0;">
              <input type="radio" name="delSpeed" value="express" ${deliverySpeed === "express" ? "checked" : ""} />
              <div><strong>Same-Day Express (₹99)</strong><div style="font-size:11px;color:var(--muted)">Guaranteed Today by 9 PM</div></div>
            </label>
          </div>

          <div style="border:1px solid var(--border-light);border-radius:8px;padding:12px;margin-bottom:14px;">
            ${selectedItems.map((i) => `
              <div style="display:flex;justify-content:space-between;font-size:13px;padding:4px 0;">
                <span>${esc(i.qty)}× ${esc(i.productId)} (${esc(i.color)}, ${esc(i.variant)})</span>
                <strong>${formatPrice(i.price * i.qty)}</strong>
              </div>
            `).join("")}
            <hr style="border:0;border-top:1px solid var(--border-light);margin:8px 0;"/>
            <div class="summary-line"><span>Items Subtotal</span><span>${formatPrice(subtotal)}</span></div>
            ${discount > 0 ? `<div class="summary-line" style="color:var(--green)"><span>Coupon Savings</span><span>−${formatPrice(discount)}</span></div>` : ""}
            <div class="summary-line"><span>Delivery</span><span>${shipping + expressFee === 0 ? "FREE" : formatPrice(shipping + expressFee)}</span></div>
            <div class="summary-line total"><span>Order Total</span><span style="color:var(--deal-red)">${formatPrice(finalTotal)}</span></div>
          </div>

          <div style="display:flex;justify-content:space-between;gap:10px;">
            <button class="btn-outline" id="backTo2Btn">← Back</button>
            <button class="btn-buy" style="max-width:260px;padding:11px;" id="placeOrderBtn">Place Your Order · ${formatPrice(finalTotal)}</button>
          </div>
        `;
      }

      const wrapper = `
        <div class="checkout-steps">
          <div class="step-pill ${step === 1 ? "active" : step > 1 ? "done" : ""}">1. Address</div>
          <div class="step-pill ${step === 2 ? "active" : step > 2 ? "done" : ""}">2. Payment</div>
          <div class="step-pill ${step === 3 ? "active" : ""}">3. Review & Place Order</div>
        </div>
        ${stepBody}
      `;
      openModal("Checkout — KushalKart", wrapper, "md");

      // Step handlers
      $$('input[name="selAddr"]').forEach((r) => r.addEventListener("change", () => {
        persisted.selectedAddressId = r.value;
        saveState();
        renderCheckout();
      }));
      const newAddrForm = $("#newAddrForm");
      if (newAddrForm) {
        newAddrForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const id = "addr-" + Date.now();
          persisted.addresses.push({
            id,
            name: String(fd.get("name")),
            phone: String(fd.get("phone")),
            line: String(fd.get("line")),
            city: String(fd.get("city")),
            pin: String(fd.get("pin")),
            tag: "Other"
          });
          persisted.selectedAddressId = id;
          saveState();
          renderCheckout();
        });
      }
      $("#toStep2Btn")?.addEventListener("click", () => { step = 2; renderCheckout(); });
      $("#backTo1Btn")?.addEventListener("click", () => { step = 1; renderCheckout(); });
      $$('input[name="payMethod"]').forEach((r) => r.addEventListener("change", () => { paymentMethod = r.value; renderCheckout(); }));
      $("#toStep3Btn")?.addEventListener("click", () => { step = 3; renderCheckout(); });
      $("#backTo2Btn")?.addEventListener("click", () => { step = 2; renderCheckout(); });
      $$('input[name="delSpeed"]').forEach((r) => r.addEventListener("change", () => { deliverySpeed = r.value; renderCheckout(); }));

      $("#placeOrderBtn")?.addEventListener("click", () => {
        const addr = persisted.addresses.find((a) => a.id === persisted.selectedAddressId) || persisted.addresses[0];
        const orderId = `408-${Math.floor(1000000 + Math.random() * 8999999)}-${Math.floor(1000000 + Math.random() * 8999999)}`;
        const newOrder = {
          id: orderId,
          date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
          total: finalTotal,
          statusStep: 1,
          payment: paymentMethod,
          address: `${addr.line}, ${addr.city} ${addr.pin}`,
          items: selectedItems.map((i) => {
            const p = PRODUCTS.find((x) => x.id === i.productId);
            return { productId: i.productId, name: p ? p.shortName : i.productId, color: i.color, variant: i.variant, price: i.price, qty: i.qty };
          })
        };
        persisted.orders.unshift(newOrder);
        persisted.cart = persisted.cart.filter((i) => !i.selected);
        persisted.appliedCoupon = "";
        saveState();
        renderHeaderState();
        renderCatalog();

        openModal("Order Confirmed!", `
          <div style="text-align:center;padding:24px 12px;">
            <div style="width:60px;height:60px;border-radius:999px;background:#dcfce7;color:#16a34a;display:inline-grid;place-items:center;font-size:30px;margin-bottom:10px;">✓</div>
            <h2 style="margin:0 0 6px;color:var(--green);">Order placed, thank you!</h2>
            <p style="color:var(--muted);margin:0 0 14px;">Order ID: <strong>${esc(orderId)}</strong> · Total: <strong>${formatPrice(finalTotal)}</strong></p>
            <p style="font-size:13px;">Delivering to <strong>${esc(addr.name)}</strong> (${esc(addr.city)} ${esc(addr.pin)})</p>
            <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;">
              <button class="btn-amz" style="max-width:180px;" id="trackPlacedOrderBtn">Track Order</button>
              <button class="btn-outline" data-close-all>Continue Shopping</button>
            </div>
          </div>
        `, "sm");
        $("#trackPlacedOrderBtn").addEventListener("click", openOrdersModal);
      });
    };

    renderCheckout();
  }

  // ==================== ORDERS, WISHLIST, LOCATION, ACCOUNT MODALS ====================
  function openOrdersModal() {
    const stages = ["Ordered", "Packed", "Shipped", "Out for Delivery", "Delivered"];
    const html = persisted.orders.length ? persisted.orders.map((o) => `
      <div class="order-card">
        <div class="order-head">
          <div><div style="color:var(--muted)">ORDER PLACED</div><strong>${esc(o.date)}</strong></div>
          <div><div style="color:var(--muted)">TOTAL</div><strong>${formatPrice(o.total)}</strong></div>
          <div><div style="color:var(--muted)">SHIP TO</div><strong>${esc(o.address)}</strong></div>
          <div><div style="color:var(--muted)">ORDER # ${esc(o.id)}</div><span style="color:var(--link)">${esc(o.payment)}</span></div>
        </div>
        <div class="order-body">
          <div class="timeline">
            ${stages.map((st, idx) => `
              <div class="tl-step ${idx <= o.statusStep ? "done" : ""}">
                <div class="tl-dot">${idx <= o.statusStep ? "✓" : ""}</div>
                ${st}
              </div>
            `).join("")}
          </div>
          ${o.items.map((it) => {
            const p = PRODUCTS.find((x) => x.id === it.productId);
            return `
              <div style="display:flex;align-items:center;gap:12px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border-light);">
                <div style="width:52px;height:52px;border-radius:6px;background:#fff;border:1px solid #e2e8f0;padding:3px;display:grid;place-items:center;">
                  ${p ? getProductImageHtml(p, "product-photo") : ""}
                </div>
                <div style="flex:1;">
                  <strong style="font-size:13px;">${esc(it.name)}</strong>
                  <div style="font-size:12px;color:var(--muted);">${esc(it.color)} · ${esc(it.variant)} · Qty: ${it.qty}</div>
                </div>
                <button class="btn-amz" style="flex:0 0 auto;padding:6px 12px;font-size:12px;" data-buy-again="${esc(it.productId)}">Buy it again</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `).join("") : `<p style="text-align:center;padding:30px;color:var(--muted);">No orders yet.</p>`;

    openModal("Your Orders & Live Tracking", html, "md");
    $$("[data-buy-again]").forEach((b) => b.addEventListener("click", () => {
      addToCart(b.dataset.buyAgain);
      openCartDrawer();
    }));
  }

  function toggleWishlist(productId) {
    const idx = persisted.wishlist.indexOf(productId);
    if (idx === -1) {
      persisted.wishlist.push(productId);
      toast("Added to your Wish List ♥");
    } else {
      persisted.wishlist.splice(idx, 1);
      toast("Removed from Wish List");
    }
    saveState();
    renderHeaderState();
    renderCatalog();
  }

  function openWishlistModal() {
    const items = persisted.wishlist.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    const html = items.length ? items.map((p) => `
      <div style="display:flex;align-items:center;gap:14px;padding:10px 0;border-bottom:1px solid var(--border-light);">
        <div style="width:68px;height:68px;border-radius:8px;background:#fff;border:1px solid #e2e8f0;padding:4px;display:grid;place-items:center;cursor:pointer;" data-open-pdp="${esc(p.id)}">
          ${getProductImageHtml(p, "product-photo")}
        </div>
        <div style="flex:1;">
          <strong style="cursor:pointer" data-open-pdp="${esc(p.id)}">${esc(p.shortName)}</strong>
          <div style="font-size:15px;font-weight:700;color:var(--deal-red);">${formatPrice(p.price)} <span style="font-size:12px;color:var(--muted);text-decoration:line-through;font-weight:400;">${formatPrice(p.mrp)}</span></div>
        </div>
        <button class="btn-amz" style="flex:0 0 auto;" data-wish-move="${esc(p.id)}">Add to Cart</button>
        <button class="text-link-btn" data-wish-del="${esc(p.id)}">Remove</button>
      </div>
    `).join("") : `<div style="text-align:center;padding:36px 12px;color:var(--muted);">Your Wish List is empty. Tap ♡ on any product to save it here.</div>`;

    openModal(`Your Wish List (${items.length})`, html, "md");
    $$("[data-wish-move]").forEach((b) => b.addEventListener("click", () => { addToCart(b.dataset.wishMove); openCartDrawer(); }));
    $$("[data-wish-del]").forEach((b) => b.addEventListener("click", () => { toggleWishlist(b.dataset.wishDel); openWishlistModal(); }));
  }

  function openLocationModal() {
    const presets = [
      { city: "Bengaluru", pin: "560001" },
      { city: "New Delhi", pin: "110001" },
      { city: "Mumbai", pin: "400001" },
      { city: "Hyderabad", pin: "500001" }
    ];
    openModal("Choose your location", `
      <p style="font-size:13px;color:var(--muted);margin-top:0;">Delivery options and speeds may vary for different locations.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
        ${presets.map((pr) => `
          <button class="btn-outline" data-preset-loc="${esc(pr.city)}:${esc(pr.pin)}">📍 ${esc(pr.city)} (${esc(pr.pin)})</button>
        `).join("")}
      </div>
      <form id="customLocForm" style="display:flex;gap:8px;">
        <input name="city" required placeholder="City" value="${esc(persisted.location.city)}" style="flex:1;padding:8px;border:1px solid var(--border);border-radius:6px;" />
        <input name="pin" required placeholder="PIN (6 digits)" value="${esc(persisted.location.pin)}" style="width:120px;padding:8px;border:1px solid var(--border);border-radius:6px;" />
        <button class="btn-amz" type="submit" style="flex:0 0 auto;">Apply</button>
      </form>
    `, "sm");

    $$("[data-preset-loc]").forEach((b) => b.addEventListener("click", () => {
      const [city, pin] = b.dataset.presetLoc.split(":");
      persisted.location = { city, pin };
      saveState();
      renderHeaderState();
      renderCatalog();
      closeAllOverlays();
      toast(`Delivering to ${city} ${pin}`);
    }));
    $("#customLocForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      persisted.location = { city: String(fd.get("city")), pin: String(fd.get("pin")) };
      saveState();
      renderHeaderState();
      renderCatalog();
      closeAllOverlays();
      toast(`Delivering to ${persisted.location.city} ${persisted.location.pin}`);
    });
  }

  function openAccountModal() {
    openModal("Your Account — KushalKart", `
      <form id="accountForm" style="display:grid;gap:12px;">
        <label class="field">Your Name<input name="name" required value="${esc(persisted.user.name)}" /></label>
        <label class="field">Email Address<input name="email" type="email" required value="${esc(persisted.user.email)}" /></label>
        <label class="field">Mobile Number<input name="phone" required value="${esc(persisted.user.phone)}" /></label>
        <div style="display:flex;gap:10px;justify-content:flex-end;">
          <button type="button" class="btn-outline" id="acctOrdersBtn">View Orders (${persisted.orders.length})</button>
          <button type="submit" class="btn-amz" style="flex:0 0 auto;">Save Profile</button>
        </div>
      </form>
    `, "sm");
    $("#acctOrdersBtn").addEventListener("click", openOrdersModal);
    $("#accountForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      persisted.user = { name: String(fd.get("name")), email: String(fd.get("email")), phone: String(fd.get("phone")) };
      saveState();
      renderHeaderState();
      closeAllOverlays();
      toast("Profile updated");
    });
  }

  // ==================== SEARCH AUTOCOMPLETE ====================
  function renderSearchDropdown(query) {
    const dd = $("#searchDropdown");
    const q = query.trim().toLowerCase();
    const cat = $("#searchCategory").value;

    const matches = PRODUCTS.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!q) return p.deal || p.badge === "Best Seller";
      return `${p.name} ${p.shortName} ${p.brand} ${p.category}`.toLowerCase().includes(q);
    }).slice(0, 6);

    if (!matches.length) {
      dd.innerHTML = `<div class="sd-item">No instant suggestions for "<strong>${esc(query)}</strong>"</div>`;
      dd.classList.add("open");
      return;
    }

    dd.innerHTML = `
      <div class="sd-section">${q ? "Matching Products" : "Trending Searches"}</div>
      ${matches.map((p) => `
        <div class="sd-item" data-open-pdp="${esc(p.id)}">
          ${getProductImageHtml(p, "product-photo", "width:34px;height:34px;flex-shrink:0")}
          <div>
            <strong>${esc(p.shortName)}</strong>
            <div style="font-size:11px;color:var(--muted);">in ${esc(p.category)} · ${esc(p.brand)}</div>
          </div>
          <span class="sd-price">${formatPrice(p.price)}</span>
        </div>
      `).join("")}
    `;
    dd.classList.add("open");
  }

  function resetAllFilters() {
    ui.category = "All";
    ui.query = "";
    ui.minRating = 0;
    ui.minPrice = null;
    ui.maxPrice = null;
    ui.primeOnly = false;
    ui.dealsOnly = false;
    ui.codOnly = false;
    ui.minDiscount = 0;
    ui.brands.clear();

    $("#searchInput").value = "";
    $("#searchCategory").value = "All";
    $("#searchClear").classList.remove("visible");
    $("#minPriceInput").value = "";
    $("#maxPriceInput").value = "";
    $("#filterPrime").checked = false;
    $("#filterDeals").checked = false;
    $("#filterCod").checked = false;
    $$('input[name="ratingFilter"]')[0].checked = true;
    $$('input[name="pricePreset"]')[0].checked = true;
    $$('input[name="discountFilter"]')[0].checked = true;
    renderCatalog();
  }

  // ==================== GLOBAL EVENT WIRING ====================
  function bindEvents() {
    // Hero Carousel
    $("#heroPrev").addEventListener("click", () => setHeroSlide(ui.heroIndex - 1));
    $("#heroNext").addEventListener("click", () => setHeroSlide(ui.heroIndex + 1));
    setInterval(() => setHeroSlide(ui.heroIndex + 1), 6500);

    // Search
    const searchInput = $("#searchInput");
    searchInput.addEventListener("focus", () => renderSearchDropdown(searchInput.value));
    searchInput.addEventListener("input", () => {
      ui.query = searchInput.value;
      $("#searchClear").classList.toggle("visible", ui.query.length > 0);
      renderSearchDropdown(ui.query);
      renderCatalog();
    });
    $("#searchClear").addEventListener("click", () => {
      searchInput.value = "";
      ui.query = "";
      $("#searchClear").classList.remove("visible");
      renderCatalog();
    });
    $("#searchCategory").addEventListener("change", (e) => {
      ui.category = e.target.value;
      renderCatalog();
    });
    $("#searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("#searchDropdown").classList.remove("open");
      $("#catalogSection").scrollIntoView({ behavior: "smooth" });
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#searchWrap")) $("#searchDropdown").classList.remove("open");
    });

    // Header actions
    $("#logoHome").addEventListener("click", () => { resetAllFilters(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    $("#backToTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    $("#currencyToggle").addEventListener("click", () => {
      persisted.currency = persisted.currency === "INR" ? "USD" : "INR";
      saveState();
      renderHeaderState();
      renderHero();
      renderDealsRail();
      renderCatalog();
      renderRecentlyViewed();
      toast(`Currency switched to ${persisted.currency}`);
    });
    $("#openCartBtn").addEventListener("click", openCartDrawer);
    $("#openMegaMenuBtn").addEventListener("click", openMegaMenu);
    $("#openLocationBtn").addEventListener("click", openLocationModal);
    $("#openAccountBtn").addEventListener("click", openAccountModal);
    $("#footerAccountLink").addEventListener("click", (e) => { e.preventDefault(); openAccountModal(); });
    $("#openOrdersBtn").addEventListener("click", openOrdersModal);
    $("#footerOrdersLink").addEventListener("click", (e) => { e.preventDefault(); openOrdersModal(); });
    $("#openWishlistBtn").addEventListener("click", openWishlistModal);
    $("#megaOrdersBtn").addEventListener("click", openOrdersModal);
    $("#megaWishlistBtn").addEventListener("click", openWishlistModal);
    $("#megaLocationBtn").addEventListener("click", openLocationModal);

    // Filter controls
    $("#clearFiltersBtn").addEventListener("click", resetAllFilters);
    $("#sortSelect").addEventListener("change", (e) => { ui.sort = e.target.value; renderCatalog(); });
    $("#gridViewBtn").addEventListener("click", () => { ui.view = "grid"; $("#gridViewBtn").classList.add("active"); $("#listViewBtn").classList.remove("active"); renderCatalog(); });
    $("#listViewBtn").addEventListener("click", () => { ui.view = "list"; $("#listViewBtn").classList.add("active"); $("#gridViewBtn").classList.remove("active"); renderCatalog(); });
    $("#openFilterDrawer").addEventListener("click", () => { $("#backdrop").classList.add("open"); $("#filterSidebar").classList.add("open"); });
    $("#closeFilterDrawer").addEventListener("click", closeAllOverlays);

    $$('input[name="ratingFilter"]').forEach((r) => r.addEventListener("change", () => { ui.minRating = Number(r.value); renderCatalog(); }));
    $$('input[name="discountFilter"]').forEach((r) => r.addEventListener("change", () => { ui.minDiscount = Number(r.value); renderCatalog(); }));
    $$('input[name="pricePreset"]').forEach((r) => r.addEventListener("change", () => {
      if (r.value === "all") { ui.minPrice = null; ui.maxPrice = null; }
      else {
        const [mn, mx] = r.value.split("-").map(Number);
        ui.minPrice = mn; ui.maxPrice = mx;
      }
      $("#minPriceInput").value = ui.minPrice ?? "";
      $("#maxPriceInput").value = ui.maxPrice && ui.maxPrice < 900000 ? ui.maxPrice : "";
      renderCatalog();
    }));
    $("#minPriceInput").addEventListener("input", (e) => { ui.minPrice = e.target.value ? Number(e.target.value) : null; renderCatalog(); });
    $("#maxPriceInput").addEventListener("input", (e) => { ui.maxPrice = e.target.value ? Number(e.target.value) : null; renderCatalog(); });
    $("#filterPrime").addEventListener("change", (e) => { ui.primeOnly = e.target.checked; renderCatalog(); });
    $("#filterDeals").addEventListener("change", (e) => { ui.dealsOnly = e.target.checked; renderCatalog(); });
    $("#filterCod").addEventListener("change", (e) => { ui.codOnly = e.target.checked; renderCatalog(); });

    $("#viewAllDealsBtn").addEventListener("click", () => {
      ui.dealsOnly = true;
      $("#filterDeals").checked = true;
      renderCatalog();
      $("#catalogSection").scrollIntoView({ behavior: "smooth" });
    });
    $("#clearHistoryBtn").addEventListener("click", () => {
      persisted.recentIds = [];
      saveState();
      renderRecentlyViewed();
    });

    $("#backdrop").addEventListener("click", closeAllOverlays);

    // Delegated Global Click Handler
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-all]")) { closeAllOverlays(); return; }

      const catBtn = e.target.closest("[data-cat], [data-hero-cat], [data-mega-cat]");
      if (catBtn) {
        ui.category = catBtn.dataset.cat || catBtn.dataset.heroCat || catBtn.dataset.megaCat;
        $("#searchCategory").value = ui.category;
        if (catBtn.dataset.megaCat) closeAllOverlays();
        renderCatalog();
        if (!catBtn.closest("#filterSidebar")) $("#catalogSection").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const quickBtn = e.target.closest("[data-quick], [data-mega-quick]");
      if (quickBtn) {
        const mode = quickBtn.dataset.quick || quickBtn.dataset.megaQuick;
        resetAllFilters();
        if (mode === "deals") { ui.dealsOnly = true; $("#filterDeals").checked = true; }
        if (mode === "prime") { ui.primeOnly = true; $("#filterPrime").checked = true; }
        if (mode === "bestsellers") { ui.sort = "rating"; $("#sortSelect").value = "rating"; }
        closeAllOverlays();
        renderCatalog();
        $("#catalogSection").scrollIntoView({ behavior: "smooth" });
        return;
      }

      const slideDot = e.target.closest("[data-slide]");
      if (slideDot) { setHeroSlide(Number(slideDot.dataset.slide)); return; }

      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) { e.stopPropagation(); toggleWishlist(wishBtn.dataset.toggleWish); return; }

      const swatchBtn = e.target.closest("[data-card-color]");
      if (swatchBtn) {
        const [pid, idx] = swatchBtn.dataset.cardColor.split(":");
        ui.cardColorIndex[pid] = Number(idx);
        renderCatalog();
        return;
      }

      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        const p = PRODUCTS.find((x) => x.id === quickAdd.dataset.quickAdd);
        const cIdx = ui.cardColorIndex[p.id] || 0;
        addToCart(p.id, p.colors[cIdx]?.name, p.variants[0]?.label, p.price, 1);
        return;
      }

      const quickBuy = e.target.closest("[data-quick-buy]");
      if (quickBuy) {
        const p = PRODUCTS.find((x) => x.id === quickBuy.dataset.quickBuy);
        const cIdx = ui.cardColorIndex[p.id] || 0;
        addToCart(p.id, p.colors[cIdx]?.name, p.variants[0]?.label, p.price, 1);
        openCheckoutModal();
        return;
      }

      const pdpTrigger = e.target.closest("[data-open-pdp]");
      if (pdpTrigger) {
        $("#searchDropdown").classList.remove("open");
        openPDP(pdpTrigger.dataset.openPdp);
        return;
      }

      const deltaBtn = e.target.closest("[data-cart-delta]");
      if (deltaBtn) {
        const [key, d] = deltaBtn.dataset.cartDelta.split(":");
        updateCartQty(key, Number(d));
        return;
      }

      const remBtn = e.target.closest("[data-cart-remove]");
      if (remBtn) {
        persisted.cart = persisted.cart.filter((i) => i.key !== remBtn.dataset.cartRemove);
        saveState(); renderHeaderState(); renderCatalog(); renderCartDrawer();
        return;
      }

      const saveLaterBtn = e.target.closest("[data-save-later]");
      if (saveLaterBtn) {
        const idx = persisted.cart.findIndex((i) => i.key === saveLaterBtn.dataset.saveLater);
        if (idx > -1) {
          const [removed] = persisted.cart.splice(idx, 1);
          persisted.savedForLater.push(removed);
          saveState(); renderHeaderState(); renderCatalog(); renderCartDrawer();
          toast("Saved for later");
        }
        return;
      }

      const moveCartBtn = e.target.closest("[data-move-cart]");
      if (moveCartBtn) {
        const idx = Number(moveCartBtn.dataset.moveCart);
        const [item] = persisted.savedForLater.splice(idx, 1);
        if (item) addToCart(item.productId, item.color, item.variant, item.price, item.qty);
        return;
      }

      const remSavedBtn = e.target.closest("[data-remove-saved]");
      if (remSavedBtn) {
        persisted.savedForLater.splice(Number(remSavedBtn.dataset.removeSaved), 1);
        saveState(); renderCartDrawer();
        return;
      }

      const useCoupon = e.target.closest("[data-use-coupon]");
      if (useCoupon) {
        $("#couponInput").value = useCoupon.dataset.useCoupon;
        $("#applyCouponBtn").click();
        return;
      }

      if (e.target.id === "applyCouponBtn") {
        const code = $("#couponInput").value.trim().toUpperCase();
        if (!code) { persisted.appliedCoupon = ""; saveState(); renderCartDrawer(); return; }
        if (!COUPONS[code]) { toast("Invalid coupon code"); return; }
        persisted.appliedCoupon = code;
        saveState();
        renderCartDrawer();
        toast(`Coupon ${code} applied!`);
        return;
      }

      if (e.target.id === "proceedCheckoutBtn") { openCheckoutModal(); return; }
      if (e.target.id === "emptyClearBtn") { resetAllFilters(); return; }

      const pillRem = e.target.closest("[data-remove-pill]");
      if (pillRem) {
        const k = pillRem.dataset.removePill;
        if (k === "cat") ui.category = "All";
        if (k === "query") { ui.query = ""; $("#searchInput").value = ""; $("#searchClear").classList.remove("visible"); }
        if (k === "rating") { ui.minRating = 0; $$('input[name="ratingFilter"]')[0].checked = true; }
        if (k === "price") { ui.minPrice = null; ui.maxPrice = null; $("#minPriceInput").value = ""; $("#maxPriceInput").value = ""; $$('input[name="pricePreset"]')[0].checked = true; }
        if (k === "prime") { ui.primeOnly = false; $("#filterPrime").checked = false; }
        if (k === "deals") { ui.dealsOnly = false; $("#filterDeals").checked = false; }
        if (k === "cod") { ui.codOnly = false; $("#filterCod").checked = false; }
        if (k === "discount") { ui.minDiscount = 0; $$('input[name="discountFilter"]')[0].checked = true; }
        if (k.startsWith("brand:")) ui.brands.delete(k.slice(6));
        renderCatalog();
        return;
      }
    });

    // Delegated Change Events (Brand checkboxes & cart item select)
    document.addEventListener("change", (e) => {
      if (e.target.classList.contains("brand-cb")) {
        if (e.target.checked) ui.brands.add(e.target.value);
        else ui.brands.delete(e.target.value);
        renderCatalog();
      }
      if (e.target.dataset.cartSelect) {
        const item = persisted.cart.find((i) => i.key === e.target.dataset.cartSelect);
        if (item) { item.selected = e.target.checked; saveState(); renderCartDrawer(); }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });
  }

  // ==================== BOOTSTRAP ====================
  initStaticMenus();
  renderHeaderState();
  renderHero();
  renderDealsRail();
  startDealCountdown();
  renderCatalog();
  renderRecentlyViewed();
  bindEvents();
})();
