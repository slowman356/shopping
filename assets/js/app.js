const DEFAULT_PRODUCTS = [
  { id: 1, name: "雲朵單椅", category: "居家", price: 8900, stock: 8, tag: "本週精選", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85", description: "包覆感坐面與溫潤木質腳座，讓閱讀時光更輕盈。", created: 8 },
  { id: 2, name: "靜謐降噪耳機", category: "科技", price: 4680, stock: 24, tag: "人氣", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", description: "留住聲音的細節，也保留一段只屬於自己的安靜。", created: 7 },
  { id: 3, name: "日光皮革腕錶", category: "穿搭", price: 3280, stock: 16, tag: "新品", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", description: "俐落錶面與細緻皮革，陪你掌握生活裡的每一刻。", created: 6 },
  { id: 4, name: "森林晨霧香氛", category: "香氛", price: 1680, stock: 5, tag: "限量", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85", description: "雪松、佛手柑與淡淡苔蘚，像清晨走進一座森林。", created: 5 },
  { id: 5, name: "城市步履休閒鞋", category: "穿搭", price: 2980, stock: 12, tag: "", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", description: "輕量鞋身與舒適支撐，為每天的城市移動而設計。", created: 4 },
  { id: 6, name: "旅人皮革肩包", category: "穿搭", price: 3680, stock: 9, tag: "編輯推薦", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", description: "剛好的收納比例，隨時間留下專屬於你的皮革痕跡。", created: 3 },
  { id: 7, name: "留白機械鍵盤", category: "科技", price: 2580, stock: 4, tag: "少量現貨", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", description: "俐落配色與輕柔手感，讓每次輸入都更愉快。", created: 2 },
  { id: 8, name: "慢慢喝陶瓷杯", category: "居家", price: 780, stock: 32, tag: "", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85", description: "手感釉色與恰好的杯緣厚度，為日常保留一點餘裕。", created: 1 },
  { id: 9, name: "橡木靜物托盤", category: "居家", price: 1280, stock: 18, tag: "", image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=900&q=85", description: "天然木紋各不相同，收好桌面也收好一天的心情。", created: 0 }
];

const DEFAULT_ORDERS = [
  { id: "MR26070128", date: "2026/07/01", total: 6360, status: "配送中", customer: "林予樂", items: 2, image: DEFAULT_PRODUCTS[1].image },
  { id: "MR26062416", date: "2026/06/24", total: 1680, status: "已完成", customer: "林予樂", items: 1, image: DEFAULT_PRODUCTS[3].image },
  { id: "MR26070235", date: "2026/07/02", total: 2980, status: "待處理", customer: "王嘉禾", items: 1, image: DEFAULT_PRODUCTS[4].image },
  { id: "MR26070234", date: "2026/07/02", total: 10360, status: "待處理", customer: "張以心", items: 2, image: DEFAULT_PRODUCTS[0].image }
];

const STORAGE_KEY = "nokia_store_v1";
let state = loadState();
let currentCategory = "全部";
let currentPrice = "all";
let searchTerm = "";

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { return JSON.parse(saved); } catch (_) {}
  }
  return {
    products: DEFAULT_PRODUCTS,
    cart: [],
    favorites: [1, 3, 4],
    orders: DEFAULT_ORDERS
  };
}

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function money(value) { return `NT$${Number(value).toLocaleString("zh-TW")}`; }
function byId(id) { return state.products.find(product => product.id === Number(id)); }

function productCard(product) {
  const favorite = state.favorites.includes(product.id);
  return `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${escapeHtml(product.tag)}</span>` : ""}
        <button class="favorite-button ${favorite ? "active" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorite ? "取消收藏" : "加入收藏"}">${favorite ? "♥" : "♡"}</button>
        <button class="quick-add" type="button" data-add-cart="${product.id}">加入購物袋 ＋</button>
      </div>
      <div class="product-meta">
        <small>${escapeHtml(product.category)} · NOKIA SELECT</small>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${money(product.price)}</p>
      </div>
    </article>`;
}

function renderProducts() {
  const featured = document.querySelector("[data-featured-products]");
  if (featured) featured.innerHTML = state.products.slice(0, 4).map(productCard).join("");

  const filtered = state.products.filter(product => {
    const categoryMatch = currentCategory === "全部" || product.category === currentCategory;
    const priceMatch = currentPrice === "all" ||
      (currentPrice === "under1000" && product.price < 1000) ||
      (currentPrice === "1000to3000" && product.price >= 1000 && product.price <= 3000) ||
      (currentPrice === "over3000" && product.price > 3000);
    const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.category.includes(searchTerm);
    return categoryMatch && priceMatch && searchMatch;
  });
  const sort = document.querySelector("[data-sort]")?.value || "featured";
  if (sort === "low") filtered.sort((a,b) => a.price - b.price);
  if (sort === "high") filtered.sort((a,b) => b.price - a.price);
  if (sort === "new") filtered.sort((a,b) => b.created - a.created);
  const grid = document.querySelector("[data-shop-products]");
  if (grid) grid.innerHTML = filtered.map(productCard).join("");
  document.querySelector("[data-product-total]").textContent = filtered.length;
  document.querySelector("[data-empty-shop]").hidden = filtered.length > 0;

  const favorites = state.products.filter(product => state.favorites.includes(product.id));
  document.querySelector("[data-favorite-products]").innerHTML = favorites.length
    ? favorites.map(productCard).join("")
    : `<div class="empty-state"><span>♡</span><h3>還沒有收藏</h3><p>遇到喜歡的商品，按下愛心留下來。</p></div>`;
  document.querySelector("[data-favorite-count]").textContent = favorites.length;

  ["全部","居家","穿搭","科技","香氛"].forEach(category => {
    const element = document.querySelector(`[data-count="${category}"]`);
    if (element) element.textContent = category === "全部" ? state.products.length : state.products.filter(p => p.category === category).length;
  });
  bindProductActions();
}

function bindProductActions() {
  document.querySelectorAll("[data-add-cart]").forEach(button => button.onclick = () => addToCart(Number(button.dataset.addCart)));
  document.querySelectorAll("[data-favorite]").forEach(button => button.onclick = () => toggleFavorite(Number(button.dataset.favorite)));
}

function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveState();
  renderCart();
  showToast(`${byId(id).name} 已加入購物袋`);
  openCart();
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(item => item !== id);
    showToast("已從收藏清單移除");
  } else {
    state.favorites.push(id);
    showToast("已加入收藏清單");
  }
  saveState();
  renderProducts();
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + (byId(item.id)?.price || 0) * item.qty, 0);
  const shipping = subtotal >= 2000 || subtotal === 0 ? 0 : 120;
  document.querySelector("[data-cart-count]").textContent = totalQty;
  document.querySelector("[data-mobile-cart-count]").textContent = totalQty;
  document.querySelector("[data-drawer-count]").textContent = `(${totalQty})`;
  document.querySelector("[data-cart-empty]").hidden = state.cart.length > 0;
  document.querySelector("[data-cart-summary]").hidden = state.cart.length === 0;
  const items = document.querySelector("[data-cart-items]");
  items.hidden = state.cart.length === 0;
  items.innerHTML = state.cart.map(item => {
    const product = byId(item.id);
    if (!product) return "";
    return `<article class="cart-item">
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <div class="cart-item-info"><h3>${escapeHtml(product.name)}</h3><small>${escapeHtml(product.category)} · 標準款</small><strong>${money(product.price)}</strong>
        <div class="qty-control"><button data-qty="${product.id}" data-delta="-1">−</button><span>${item.qty}</span><button data-qty="${product.id}" data-delta="1">＋</button></div>
      </div>
      <button class="remove-cart" type="button" data-remove-cart="${product.id}">×</button>
    </article>`;
  }).join("");
  document.querySelector("[data-cart-subtotal]").textContent = money(subtotal);
  document.querySelector("[data-shipping-fee]").textContent = shipping ? money(shipping) : "免運";
  document.querySelector("[data-cart-total]").textContent = money(subtotal + shipping);
  document.querySelector("[data-checkout-total]").textContent = money(subtotal + shipping);
  const remaining = Math.max(0, 2000 - subtotal);
  document.querySelector("[data-shipping-message]").textContent = remaining ? `再 ${money(remaining)} 即享免運` : "恭喜！本次訂單享免運";
  const percent = Math.min(100, subtotal / 2000 * 100);
  document.querySelector("[data-shipping-percent]").textContent = `${Math.round(percent)}%`;
  document.querySelector("[data-shipping-bar]").style.width = `${percent}%`;
  document.querySelectorAll("[data-qty]").forEach(button => button.onclick = () => updateQty(Number(button.dataset.qty), Number(button.dataset.delta)));
  document.querySelectorAll("[data-remove-cart]").forEach(button => button.onclick = () => removeCart(Number(button.dataset.removeCart)));
}

function updateQty(id, delta) {
  const item = state.cart.find(item => item.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(item => item.id !== id);
  saveState(); renderCart();
}
function removeCart(id) { state.cart = state.cart.filter(item => item.id !== id); saveState(); renderCart(); showToast("已移除商品"); }

function openCart() {
  document.querySelector("[data-cart-drawer]").classList.add("open");
  document.querySelector("[data-drawer-backdrop]").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.querySelector("[data-cart-drawer]").classList.remove("open");
  document.querySelector("[data-drawer-backdrop]").classList.remove("open");
  document.body.style.overflow = "";
}

function routeTo(page) {
  const target = ["home","shop","member","admin"].includes(page) ? page : "home";
  document.querySelectorAll("[data-page]").forEach(section => section.classList.toggle("active", section.dataset.page === target));
  document.querySelectorAll(".main-nav [data-route]").forEach(link => link.classList.toggle("active", link.dataset.route === target));
  document.querySelectorAll(".mobile-dock [data-route]").forEach(button => button.classList.toggle("active", button.dataset.route === target));
  document.querySelector(".main-nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (location.hash !== `#${target}`) history.pushState(null, "", `#${target}`);
  document.querySelector("footer").style.display = target === "admin" ? "none" : "";
  document.querySelector(".site-header").style.display = target === "admin" ? "none" : "";
  document.querySelector(".announcement").style.display = target === "admin" ? "none" : "";
  document.querySelector(".mobile-dock").style.display = target === "admin" ? "none" : "";
}

function openModal(selector) {
  closeCart();
  document.querySelector("[data-modal-backdrop]").classList.add("open");
  document.querySelector(selector).classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModals() {
  document.querySelectorAll(".modal").forEach(modal => modal.classList.remove("open"));
  document.querySelector("[data-modal-backdrop]").classList.remove("open");
  document.body.style.overflow = "";
}
function showToast(message) {
  const toast = document.querySelector("[data-toast]");
  toast.querySelector("p").textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderOrders() {
  const userOrders = state.orders.filter(order => order.customer === "林予樂");
  const orderRow = (order, full = false) => `<div class="order-row">
    <div class="order-id"><img src="${escapeHtml(order.image)}" alt=""><span><strong>#${order.id}</strong><small>${order.date} · ${order.items} 件商品</small></span></div>
    <span>${order.items} 件選物</span><strong>${money(order.total)}</strong>
    <span class="status ${statusClass(order.status)}">${order.status}</span>
    ${full ? `<button class="text-button" type="button">明細</button>` : ""}
  </div>`;
  document.querySelector("[data-recent-orders]").innerHTML = userOrders.slice(0,2).map(o => orderRow(o)).join("");
  document.querySelector("[data-all-orders]").innerHTML = userOrders.map(o => orderRow(o, true)).join("");
  document.querySelector("[data-order-badge]").textContent = userOrders.length;
  document.querySelector("[data-pending-count]").textContent = userOrders.filter(o => o.status !== "已完成").length;

  const adminRows = state.orders.slice(0,4).map(order => `<div class="admin-order-row"><strong>#${order.id}</strong><span><strong>${order.customer}</strong><small>${order.items} 件商品</small></span><strong>${money(order.total)}</strong><span class="status ${statusClass(order.status)}">${order.status}</span></div>`).join("");
  document.querySelector("[data-admin-orders]").innerHTML = adminRows;
  document.querySelector("[data-full-order-table]").innerHTML = `<div class="table-head"><span>訂單編號</span><span>顧客</span><span>日期</span><span>金額</span><span>狀態</span><span></span></div>` + state.orders.map(order => `<div class="table-row"><strong>#${order.id}</strong><span class="customer"><i>${order.customer.slice(-2)}</i><em><strong>${order.customer}</strong><small>${order.items} 件商品</small></em></span><span>${order.date}</span><strong>${money(order.total)}</strong><span class="status ${statusClass(order.status)}">${order.status}</span><button class="row-actions">•••</button></div>`).join("");
  document.querySelector("[data-orders-total]").textContent = state.orders.length;
  document.querySelector("[data-admin-order-badge]").textContent = state.orders.filter(o => o.status !== "已完成").length;
}
function statusClass(status) { return status === "已完成" ? "complete" : status === "配送中" ? "shipping" : "pending"; }

function renderAdminProducts() {
  const query = document.querySelector("[data-product-admin-search]")?.value.toLowerCase() || "";
  const category = document.querySelector("[data-admin-category]")?.value || "全部";
  const filtered = state.products.filter(p => (category === "全部" || p.category === category) && p.name.toLowerCase().includes(query));
  document.querySelector("[data-product-table]").innerHTML = `<div class="table-head"><span>商品</span><span>分類</span><span>售價</span><span>庫存</span><span>狀態</span><span></span></div>` + filtered.map(product => `<div class="table-row">
    <span class="table-product"><img src="${escapeHtml(product.image)}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>SKU-MR-${String(product.id).padStart(4,"0")}</small></span></span>
    <span>${product.category}</span><strong>${money(product.price)}</strong><span class="${product.stock <= 5 ? "stock-low" : ""}">${product.stock} 件</span><span class="status complete">販售中</span><button class="row-actions">•••</button>
  </div>`).join("");
  const lowStock = state.products.filter(p => p.stock <= 5).slice(0,3);
  document.querySelector("[data-low-stock-count]").textContent = `${lowStock.length} 件`;
  document.querySelector("[data-stock-alerts]").innerHTML = lowStock.map(product => `<div class="stock-row"><img src="${escapeHtml(product.image)}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>安全庫存：8 件</small></span><strong>僅剩 ${product.stock} 件</strong></div>`).join("");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}

document.addEventListener("click", event => {
  const route = event.target.closest("[data-route]");
  if (route) { event.preventDefault(); routeTo(route.dataset.route); }
  const memberTab = event.target.closest("[data-member-tab]");
  if (memberTab) {
    document.querySelectorAll("[data-member-tab]").forEach(b => b.classList.toggle("active", b.dataset.memberTab === memberTab.dataset.memberTab));
    document.querySelectorAll("[data-member-panel]").forEach(p => p.classList.toggle("active", p.dataset.memberPanel === memberTab.dataset.memberTab));
  }
  const adminTab = event.target.closest("[data-admin-tab]");
  if (adminTab) {
    document.querySelectorAll("[data-admin-tab]").forEach(b => b.classList.toggle("active", b.dataset.adminTab === adminTab.dataset.adminTab));
    document.querySelectorAll("[data-admin-panel]").forEach(p => p.classList.toggle("active", p.dataset.adminPanel === adminTab.dataset.adminTab));
  }
});

document.querySelector("[data-cart-trigger]").onclick = openCart;
document.querySelector("[data-mobile-cart]").onclick = openCart;
document.querySelector("[data-cart-close]").onclick = closeCart;
document.querySelector("[data-drawer-backdrop]").onclick = closeCart;
document.querySelector("[data-cart-shop]").onclick = () => { closeCart(); routeTo("shop"); };
document.querySelectorAll("[data-search-trigger]").forEach(button => button.onclick = () => {
  openModal("[data-search-modal]");
  setTimeout(() => document.querySelector("[data-global-search]").focus(), 100);
});
document.querySelector("[data-member-trigger]").onclick = () => routeTo("member");
document.querySelectorAll("[data-modal-close]").forEach(button => button.onclick = closeModals);
document.querySelector("[data-modal-backdrop]").onclick = closeModals;
document.querySelector("[data-mobile-menu]").onclick = () => document.querySelector(".main-nav").classList.toggle("open");
document.querySelector("[data-mobile-filter-toggle]").onclick = event => {
  const panel = document.querySelector(".filter-panel");
  const isOpen = panel.classList.toggle("filters-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.querySelector("i").textContent = isOpen ? "−" : "＋";
};
document.querySelector("[data-close-announcement]").onclick = event => { event.currentTarget.parentElement.style.height = "0"; event.currentTarget.parentElement.style.overflow = "hidden"; };

document.querySelectorAll('input[name="category"]').forEach(input => input.onchange = () => { currentCategory = input.value; renderProducts(); });
document.querySelectorAll('input[name="price"]').forEach(input => input.onchange = () => { currentPrice = input.value; renderProducts(); });
document.querySelector("[data-sort]").onchange = renderProducts;
document.querySelector("[data-clear-filter]").onclick = () => {
  currentCategory = "全部"; currentPrice = "all"; searchTerm = "";
  document.querySelector('input[name="category"][value="全部"]').checked = true;
  document.querySelector('input[name="price"][value="all"]').checked = true;
  document.querySelector(".filter-panel").classList.remove("filters-open");
  document.querySelector("[data-mobile-filter-toggle]").setAttribute("aria-expanded", "false");
  document.querySelector("[data-mobile-filter-toggle] i").textContent = "＋";
  renderProducts();
};

document.querySelector("[data-global-search]").oninput = event => {
  const query = event.target.value.trim();
  const matches = state.products.filter(product => !query || product.name.includes(query) || product.category.includes(query)).slice(0,5);
  document.querySelector("[data-search-results]").innerHTML = matches.map(product => `<div class="search-result" data-search-product="${product.id}"><img src="${escapeHtml(product.image)}" alt=""><span><strong>${escapeHtml(product.name)}</strong><small>${product.category}</small></span><strong>${money(product.price)}</strong></div>`).join("");
  document.querySelectorAll("[data-search-product]").forEach(item => item.onclick = () => { searchTerm = byId(item.dataset.searchProduct).name; closeModals(); routeTo("shop"); renderProducts(); });
};

document.querySelector("[data-checkout]").onclick = () => openModal("[data-checkout-modal]");
document.querySelector("[data-checkout-form]").onsubmit = event => {
  event.preventDefault();
  if (!state.cart.length) return;
  const total = state.cart.reduce((sum, item) => sum + byId(item.id).price * item.qty, 0);
  const delivery = new FormData(event.currentTarget).get("delivery");
  const shipping = total >= 2000 ? 0 : delivery === "超商" ? 60 : 120;
  const taipeiDateCode = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "2-digit", month: "2-digit", day: "2-digit" }).format(new Date()).replaceAll("-", "");
  const orderId = `MR${taipeiDateCode}${String(state.orders.length + 1).padStart(2,"0")}`;
  const firstProduct = byId(state.cart[0].id);
  state.orders.unshift({ id: orderId, date: new Intl.DateTimeFormat("zh-TW", { timeZone: "Asia/Taipei" }).format(new Date()), total: total + shipping, status: "待處理", customer: "林予樂", items: state.cart.reduce((s,i) => s + i.qty, 0), image: firstProduct.image });
  state.cart.forEach(item => { const product = byId(item.id); product.stock = Math.max(0, product.stock - item.qty); });
  state.cart = [];
  saveState(); renderCart(); renderOrders(); renderAdminProducts();
  document.querySelector("[data-success-order-id]").textContent = `#${orderId}`;
  closeModals();
  setTimeout(() => openModal("[data-success-modal]"), 150);
};
document.querySelectorAll('input[name="delivery"]').forEach(input => input.onchange = () => {
  const subtotal = state.cart.reduce((sum, item) => sum + byId(item.id).price * item.qty, 0);
  const fee = subtotal >= 2000 ? 0 : input.value === "超商" ? 60 : 120;
  document.querySelector("[data-checkout-total]").textContent = money(subtotal + fee);
});
document.querySelector("[data-view-order]").onclick = () => { closeModals(); routeTo("member"); document.querySelector('[data-member-tab="orders"]').click(); };
document.querySelector("[data-continue-shopping]").onclick = () => { closeModals(); routeTo("shop"); };

document.querySelector("[data-open-product-modal]").onclick = () => openModal("[data-product-modal]");
document.querySelector("[data-product-form]").onsubmit = event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const fallbackImages = {
    "居家": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    "穿搭": "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85",
    "科技": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85",
    "香氛": "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85"
  };
  const category = data.get("category");
  state.products.unshift({
    id: Date.now(), name: data.get("name"), category, price: Number(data.get("price")), stock: Number(data.get("stock")),
    tag: data.get("tag") || "新品", image: data.get("image") || fallbackImages[category], description: data.get("description"), created: Date.now()
  });
  saveState(); renderProducts(); renderAdminProducts(); closeModals(); event.currentTarget.reset();
  showToast("商品已成功上架，前台同步更新");
};
document.querySelector("[data-product-admin-search]").oninput = renderAdminProducts;
document.querySelector("[data-admin-category]").onchange = renderAdminProducts;
document.querySelector("[data-newsletter-form]").onsubmit = event => { event.preventDefault(); showToast("訂閱成功，歡迎加入 Nokia"); event.currentTarget.reset(); };
document.querySelector("[data-profile-form]").onsubmit = event => { event.preventDefault(); showToast("個人資料已儲存"); };

window.addEventListener("popstate", () => routeTo(location.hash.slice(1) || "home"));
document.addEventListener("keydown", event => { if (event.key === "Escape") { closeCart(); closeModals(); } });
document.querySelector("[data-today]").textContent = new Intl.DateTimeFormat("zh-TW", { timeZone:"Asia/Taipei", month:"long", day:"numeric", weekday:"long" }).format(new Date());

renderProducts();
renderCart();
renderOrders();
renderAdminProducts();
routeTo(location.hash.slice(1) || "home");

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add("visible");
}), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
