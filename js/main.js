/* =========================================================
   KHO PHONG THỦY – Render giao diện dùng chung
   Các hàm *HTML() là hàm thuần (trả về chuỗi) – được dùng cả ở
   trình duyệt lẫn ở build.js để tạo sẵn trang tĩnh chuẩn SEO.
   ========================================================= */

const fmtPrice = (n) => n.toLocaleString("vi-VN") + "đ";
const telHref = () => "tel:" + SHOP.hotline.replace(/\s/g, "");
const stars = () => '<span class="stars" aria-label="Đánh giá 5 sao">★★★★★</span>';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
/* Đường dẫn trang: chạy local (file://, localhost) dùng đuôi .html để mở được bằng mọi server;
   trên hosting (Cloudflare Pages) dùng URL gọn: "/" cho trang chủ, "/moc-khoa-ty-huu" cho trang khác.
   build.js cũng đổi sẵn các link trong thư mục dist/ sang dạng gọn. */
const LOCAL = typeof location === "undefined" || location.protocol === "file:" ||
  /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const pageHref = (slug) => (slug ? (LOCAL ? slug + ".html" : "/" + slug) : (LOCAL ? "index.html" : "/"));
const productUrl = (p) => pageHref(p.id);

const ICONS = {
  phone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  lotus: '<svg viewBox="0 0 64 40" width="48" height="30" fill="currentColor" aria-hidden="true"><path d="M32 2c5 6 7 13 7 20s-3 13-7 16c-4-3-7-9-7-16s2-14 7-20z"/><path d="M4 12c9 0 17 4 22 12 2 4 3 9 3 14C17 37 7 29 4 12z"/><path d="M60 12c-9 0-17 4-22 12-2 4-3 9-3 14 12-1 22-9 25-26z"/></svg>',
  yinyang: '<svg viewBox="0 0 100 100" width="34" height="34" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#fff"/><path d="M50 2a48 48 0 0 1 0 96 24 24 0 0 1 0-48 24 24 0 0 0 0-48z" fill="#8f0000"/><circle cx="50" cy="26" r="7" fill="#8f0000"/><circle cx="50" cy="74" r="7" fill="#fff"/></svg>'
};

const PERKS = [
  "Giao hàng toàn quốc",
  "Kiểm hàng trước khi thanh toán",
  "Tư vấn vật phẩm phong thủy theo tuổi",
  "Đồng giá 99k"
];

/* ================= HTML builders (pure) ================= */
function navLink(n, activeId) {
  return `<a href="${n.href}"${n.id === activeId ? ' class="active" aria-current="page"' : ""}>${n.label}</a>`;
}

function headerHTML(activeId) {
  const item = (p) => ({ href: productUrl(p), label: p.menu, id: p.id });
  const sub = PRODUCTS.filter((p) => p.subMenu).map(item);
  const subActive = sub.some((n) => n.id === activeId);
  const nav = [{ href: pageHref(""), label: "Trang chủ", id: "home" }]
    .concat(PRODUCTS.filter((p) => !p.subMenu).map(item));
  const more = `
        <li class="nav__more">
          <button type="button" class="nav__more-btn${subActive ? " active" : ""}" aria-expanded="false" aria-controls="nav-sub">Sản phẩm khác<span class="nav__caret" aria-hidden="true"></span></button>
          <ul class="nav__sub" id="nav-sub">
            ${sub.map((n) => `<li>${navLink(n, activeId)}</li>`).join("")}
          </ul>
        </li>`;
  const tuVi = { href: pageHref("xem-boi"), label: "Xem tử vi", id: "xem-boi" };
  return `
    <div class="topbar"><div class="topbar__inner">
      <div class="topbar__track">
        ${PERKS.map((t) => `<span>${t}</span>`).join("")}
        ${PERKS.map((t) => `<span class="topbar__dup" aria-hidden="true">${t}</span>`).join("")}
      </div>
    </div></div>
    <div class="header"><div class="container header__inner">
      <button class="nav-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="main-nav">${ICONS.menu}</button>
      <a class="logo" href="${pageHref("")}" aria-label="${SHOP.name} – Trang chủ">${ICONS.lotus}<span>${SHOP.name}</span></a>
      <form class="search" action="${pageHref("")}" role="search">
        <input type="search" name="q" placeholder="Nhập nội dung tìm kiếm..." aria-label="Tìm kiếm sản phẩm">
        <button type="submit" aria-label="Tìm kiếm">${ICONS.search}</button>
      </form>
      <a class="hotline" href="${telHref()}" aria-label="Gọi tư vấn ${SHOP.hotline}">
        <span class="circle-btn">${ICONS.phone}</span>
        <span class="hotline__text"><small>Tư vấn</small><b>${SHOP.hotline}</b></span>
      </a>
    </div></div>
    <nav class="nav" id="main-nav" aria-label="Menu chính"><div class="container">
      <ul class="nav__list">
        ${nav.map((n) => `<li>${navLink(n, activeId)}</li>`).join("")}${more}
        <li>${navLink(tuVi, activeId)}</li>
      </ul>
    </div></nav>`;
}

function footerHTML() {
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SHOP.address);
  return `
    <section class="features" aria-label="Cam kết của cửa hàng"><div class="container features__grid">
      <div><h4>Tư vấn theo tuổi</h4><p>Tư vấn vật phẩm phong thủy hợp tuổi, hợp duyên với từng gia chủ.</p></div>
      <div><h4>Đồng giá 99k</h4><p>Mọi vật phẩm đều đồng giá 99.000đ – dễ chọn, dễ thỉnh.</p></div>
      <div><h4>Kiểm hàng khi nhận</h4><p>Xem tận tay vật phẩm rồi mới thanh toán.</p></div>
      <div><h4>Giao hàng toàn quốc</h4><p>Đóng gói chu đáo, giao tận nơi khắp mọi miền đất nước.</p></div>
    </div></section>
    <footer class="footer"><div class="container footer__grid">
      <div itemscope itemtype="https://schema.org/Store">
        <a class="footer__logo" href="${pageHref("")}" itemprop="name">${SHOP.name}</a>
        <p itemprop="address">${SHOP.address}</p>
        <p>Mở cửa: ${SHOP.hours}</p>
        <p><a href="${mapUrl}" target="_blank" rel="noopener">Xem bản đồ chỉ đường →</a></p>
      </div>
      <div>
        <h5>Sản phẩm</h5>
        ${PRODUCTS.map((p) => `<a href="${productUrl(p)}">${p.menu}</a>`).join("")}
        <a href="${pageHref("xem-boi")}">Xem tử vi theo ngày sinh</a>
      </div>
      <div>
        <h5>Chính sách &amp; CSKH</h5>
        <span>Giao hàng toàn quốc</span>
        <span>Kiểm hàng trước khi thanh toán</span>
        <span>Tư vấn vật phẩm theo tuổi</span>
        <span>Đồng giá 99.000đ</span>
      </div>
      <div>
        <h5>Liên hệ</h5>
        <a href="${telHref()}">Hotline: ${SHOP.hotline}</a>
        <a href="${SHOP.zalo}" target="_blank" rel="noopener">Zalo: ${SHOP.hotline}</a>
        <span>Giờ mở cửa: ${SHOP.hours}</span>
      </div>
    </div>
    <div class="footer__bottom">© ${new Date().getFullYear()} ${SHOP.name}. Bảo lưu mọi quyền.</div>
    </footer>
    <div class="float-contact">
      <a href="${telHref()}" aria-label="Gọi hotline">${ICONS.phone}<span class="fc-label">Gọi ngay</span></a>
      <a href="${SHOP.zalo}" target="_blank" rel="noopener" aria-label="Chat Zalo"><b>Zalo</b><span class="fc-label">Tư vấn</span></a>
    </div>`;
}

function productCard(p) {
  return `
    <a class="card" href="${productUrl(p)}">
      <div class="card__img"><img src="${p.images[0]}" alt="${p.name}" width="600" height="600" loading="lazy" decoding="async"></div>
      <div class="card__body">
        <div class="card__tag">${p.tag}</div>
        <h3 class="card__name">${p.name}</h3>
        <div class="card__price">${fmtPrice(SHOP.price)}</div>
        ${stars()}
        <span class="card__btn">Xem chi tiết</span>
      </div>
    </a>`;
}

function sectionTitle(text) {
  return `<h2 class="section-title">${ICONS.yinyang}<span>${text}</span></h2>`;
}

function tabsHTML(active) {
  return GROUPS.map((g) => `<button type="button" data-g="${g.id}"${g.id === active ? ' class="active"' : ""}>${g.label}</button>`).join("");
}

function homeGridHTML(group) {
  return PRODUCTS.filter((p) => p.group === group).map(productCard).join("");
}

function breadcrumbHTML(p) {
  return `<a href="${pageHref("")}">Trang chủ</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span>`;
}

function detailHTML(p) {
  const thumbs = p.images.length > 1
    ? `<div class="gallery__thumbs">${p.images.map((src, i) =>
        `<button type="button"${i === 0 ? ' class="active"' : ""} data-src="${src}" aria-label="Xem ảnh ${i + 1}"><img src="${src}" alt="${p.name} – ảnh ${i + 1}" width="120" height="120" loading="lazy"></button>`).join("")}</div>`
    : "";
  return `
    <div class="pd">
      <div class="gallery">
        <div class="gallery__main"><img id="main-img" src="${p.images[0]}" alt="${p.name}" width="800" height="800" fetchpriority="high"></div>
        ${thumbs}
      </div>
      <div class="pd__info">
        <div class="eyebrow">${p.tag}</div>
        <h1>${p.name}</h1>
        <div class="pd__rating">${stars()} <span>5.0 / 5</span></div>
        <div class="pd__price">${fmtPrice(SHOP.price)}</div>
        <p class="pd__short">${p.short}</p>
        <ul class="pd__highlights">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
        <div class="pd__promo"><b>Đồng giá 99k:</b> tất cả vật phẩm tại ${SHOP.name} đều 99.000đ – gọi hoặc nhắn Zalo để được tư vấn vật phẩm hợp tuổi.</div>
        <div class="pd__actions">
          <a class="btn btn--primary" href="${telHref()}">${ICONS.phone} Gọi thỉnh vật phẩm</a>
          <a class="btn btn--outline" href="${SHOP.zalo}" target="_blank" rel="noopener">Tư vấn qua Zalo</a>
        </div>
        <ul class="pd__perks">${PERKS.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>
    </div>

    <div class="pd-tabs">
      <div class="pd-tabs__nav" role="tablist">
        <button type="button" role="tab" aria-selected="true" aria-controls="t-meaning" class="active" data-t="t-meaning">Ý nghĩa</button>
        <button type="button" role="tab" aria-selected="false" aria-controls="t-benefits" data-t="t-benefits">Công dụng</button>
        <button type="button" role="tab" aria-selected="false" aria-controls="t-usage" data-t="t-usage">Cách dùng</button>
        <button type="button" role="tab" aria-selected="false" aria-controls="t-notes" data-t="t-notes">Lưu ý</button>
      </div>
      <div class="pd-tabs__panel active" id="t-meaning" role="tabpanel">
        <h2>Ý nghĩa của ${p.name}</h2>
        ${p.meaning.map((t) => `<p>${t}</p>`).join("")}
        <table class="specs">${p.specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}
          <tr><th scope="row">Giá thỉnh</th><td>${fmtPrice(SHOP.price)}</td></tr></table>
      </div>
      <div class="pd-tabs__panel" id="t-benefits" role="tabpanel">
        <h2>Công dụng</h2>
        <div class="benefits">${p.benefits.map((b) => `<div class="benefit"><h3>${b.title}</h3><p>${b.text}</p></div>`).join("")}</div>
      </div>
      <div class="pd-tabs__panel" id="t-usage" role="tabpanel">
        <h2>Cách thỉnh &amp; sử dụng</h2>
        <ol class="steps">${p.usage.map((u) => `<li>${u}</li>`).join("")}</ol>
      </div>
      <div class="pd-tabs__panel" id="t-notes" role="tabpanel">
        <h2>Điều kiêng kỵ &amp; lưu ý</h2>
        <ul class="notes">${p.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
        <p class="disclaimer">“Phúc do tâm tạo” – vật phẩm phong thủy là duyên trợ lực theo tín ngưỡng dân gian, còn tâm thiện lành của gia chủ mới là cội rễ của bình an.</p>
      </div>
    </div>`;
}

function relatedHTML(p) {
  // Tất cả sản phẩm còn lại, giữ thứ tự trong data.js (sản phẩm cũ trước, sản phẩm mới sau)
  return PRODUCTS.filter((x) => x.id !== p.id).map(productCard).join("");
}

/* ================= Browser: render + bind ================= */
const $ = (sel) => document.querySelector(sel);
// Chỉ render nếu phần tử chưa có nội dung (trang tĩnh đã build sẵn thì giữ nguyên)
function fill(sel, html) {
  const el = $(sel);
  if (el && !el.children.length) el.innerHTML = html;
  return el;
}

function bindHeader() {
  const toggle = $(".nav-toggle");
  const navEl = $(".nav");
  toggle.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    toggle.innerHTML = open ? ICONS.close : ICONS.menu;
  });

  // Menu xổ "Sản phẩm khác": bấm để mở/đóng (desktop còn mở khi rê chuột – xem CSS)
  const more = $(".nav__more");
  if (more) {
    const btn = more.querySelector(".nav__more-btn");
    const setOpen = (open) => { more.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
    btn.addEventListener("click", () => setOpen(!more.classList.contains("open")));
    document.addEventListener("click", (e) => { if (!more.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && more.classList.contains("open")) { setOpen(false); btn.focus(); } });
  }
  const q = new URLSearchParams(location.search).get("q");
  if (q) $(".search input").value = q;
}

function initHome() {
  fill("#site-header", headerHTML("home"));
  fill("#site-footer", footerHTML());
  bindHeader();

  const grid = $("#product-grid");
  const tabs = $("#tabs");
  const info = $("#search-info");
  const q = (new URLSearchParams(location.search).get("q") || "").trim();
  let group = GROUPS[0].id;

  fill("#tabs", tabsHTML(group));
  fill("#product-grid", homeGridHTML(group));

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    group = b.dataset.g;
    tabs.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    grid.innerHTML = homeGridHTML(group);
  });

  if (q) {
    const nq = norm(q);
    const list = PRODUCTS.filter((p) => norm(p.name + " " + p.tag + " " + p.short).includes(nq));
    tabs.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<p class="empty">Không tìm thấy sản phẩm phù hợp. <a href="${pageHref("")}">Xem tất cả sản phẩm</a></p>`;
    info.hidden = false;
    info.innerHTML = `Kết quả tìm kiếm cho: <b>“${esc(q)}”</b> — <a href="${pageHref("")}">Xóa tìm kiếm</a>`;
    $("#products").scrollIntoView();
  }
}

function initProduct(id) {
  id = id || new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
  fill("#site-header", headerHTML(p.id));
  fill("#site-footer", footerHTML());
  fill("#breadcrumb", breadcrumbHTML(p));
  fill("#product", detailHTML(p));
  fill("#related-title", sectionTitle("Sản phẩm khác"));
  fill("#related-grid", relatedHTML(p));
  bindHeader();

  document.querySelectorAll(".gallery__thumbs button").forEach((b) =>
    b.addEventListener("click", () => {
      $("#main-img").src = b.dataset.src;
      document.querySelectorAll(".gallery__thumbs button").forEach((x) => x.classList.toggle("active", x === b));
    })
  );

  const nav = $(".pd-tabs__nav");
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    nav.querySelectorAll("button").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    document.querySelectorAll(".pd-tabs__panel").forEach((x) => x.classList.toggle("active", x.id === b.dataset.t));
  });
}
