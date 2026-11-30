/* =========================================================
   KHO PHONG THỦY – Build trang tĩnh chuẩn SEO
   Chạy:  node build.js   (mỗi khi sửa js/data.js hoặc js/main.js)

   - Điền sẵn header / footer / lưới sản phẩm + thẻ SEO vào index.html
   - Tạo trang tĩnh cho từng sản phẩm: <id>.html (từ templates/product.html)
   - Tạo sitemap.xml, robots.txt, site.webmanifest
   Không cần cài thêm gói nào (chỉ dùng Node có sẵn).
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.writeFileSync(path.join(ROOT, f), s, "utf8"); console.log("  ✓", f); };

// Nạp data.js + main.js vào sandbox để dùng lại đúng các hàm render của trình duyệt
const ctx = {};
vm.createContext(ctx);
vm.runInContext(read("js/data.js") + "\n" + read("js/main.js") +
  "\n;this.SHOP=SHOP;this.PRODUCTS=PRODUCTS;this.GROUPS=GROUPS;this.fmtPrice=fmtPrice;this.telHref=telHref;this.productUrl=productUrl;this.ICONS=ICONS;", ctx);
const { SHOP, PRODUCTS, GROUPS } = ctx;

const SITE = SHOP.siteUrl.replace(/\/$/, "");
const abs = (p) => `${SITE}/${p}`;
// URL công khai của trang: Cloudflare Pages tự bỏ đuôi .html (moc-khoa-ty-huu.html → /moc-khoa-ty-huu),
// nên canonical / sitemap / og:url dùng dạng không đuôi để khớp URL thật, tránh chuyển hướng.
const pageUrl = (file) => abs(file === "index.html" ? "" : file.replace(/\.html$/, ""));
const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const clip = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");

const STORE = {
  "@type": "Store",
  "@id": abs("#store"),
  name: SHOP.name,
  url: abs(""),
  image: abs("icons/og-image.jpg"),
  logo: abs("icons/icon-512.png"),
  telephone: SHOP.hotline.replace(/\s/g, ""),
  priceRange: "99.000đ",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1727 Đỗ Mười, Phường Tân Thới Hiệp",
    addressLocality: "Quận 12",
    addressRegion: "Thành phố Hồ Chí Minh",
    addressCountry: "VN"
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "18:00"
  }]
};

function headTags({ title, desc, url, image, type = "website", jsonld, extra = "" }) {
  return `  <title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta name="theme-color" content="#8f0000">
  <meta name="format-detection" content="telephone=no">

  <!-- Open Graph (Facebook, Zalo) / Twitter -->
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="${attr(SHOP.name)}">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:alt" content="${attr(title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attr(title)}">
  <meta name="twitter:description" content="${attr(desc)}">
  <meta name="twitter:image" content="${image}">
${extra}
  <!-- Icons -->
  <link rel="icon" href="favicon.ico" sizes="48x48">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="icons/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">

  <link rel="stylesheet" href="css/fonts.css">
  <link rel="stylesheet" href="css/style.css">

  <script type="application/ld+json">
${json({ "@context": "https://schema.org", "@graph": jsonld })}
  </script>`;
}

const replaceBlock = (html, name, content) => {
  const re = new RegExp(`(<!--build:${name}-->)[\\s\\S]*?(<!--/build:${name}-->)`);
  if (!re.test(html)) throw new Error(`Thiếu marker build:${name} trong index.html`);
  return html.replace(re, (_, a, b) => `${a}\n${content}\n${b}`);
};

console.log(`Build với siteUrl = ${SITE}`);
if (SITE.includes("ten-mien-cua-ban")) console.warn("  ! Chưa đặt tên miền thật – sửa SHOP.siteUrl trong js/data.js\n");

/* ---------- index.html ---------- */
let index = read("index.html");
const homeTitle = `${SHOP.name} – Vật phẩm phong thủy bình an, tài lộc | Đồng giá 99k`;
const homeDesc = clip(`${SHOP.name} – móc khóa tỳ hưu, lá bồ đề Phật vàng, vòng tay 108 hạt, đồng xu hoa mai, vòng tay ngũ sắc, gói xông nhà tẩy uế. Đồng giá 99.000đ, giao hàng toàn quốc. Cửa hàng tại 1727 Đỗ Mười, Q.12, TP.HCM.`);
index = replaceBlock(index, "seo", headTags({
  title: homeTitle,
  desc: homeDesc,
  url: abs(""),
  image: abs("icons/og-image.jpg"),
  jsonld: [
    STORE,
    {
      "@type": "WebSite",
      "@id": abs("#website"),
      name: SHOP.name,
      url: abs(""),
      inLanguage: "vi-VN",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: abs("index.html?q={search_term_string}") },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "ItemList",
      name: "Sản phẩm nổi bật",
      itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: pageUrl(ctx.productUrl(p)), name: p.name }))
    }
  ]
}));
index = replaceBlock(index, "header", ctx.headerHTML("home"));
index = replaceBlock(index, "tabs", ctx.tabsHTML(GROUPS[0].id));
index = replaceBlock(index, "grid", ctx.homeGridHTML(GROUPS[0].id));
index = replaceBlock(index, "footer", ctx.footerHTML());
write("index.html", index);

/* ---------- Trang sản phẩm ---------- */
const tpl = read("templates/product.html");
for (const p of PRODUCTS) {
  const url = pageUrl(ctx.productUrl(p));
  const html = tpl
    .replace("{{SEO}}", () => headTags({
      title: `${p.name} – Ý nghĩa & cách dùng | ${SHOP.name}`,
      desc: clip(p.short),
      url,
      type: "product",
      image: abs(p.images[0]),
      extra: `  <meta property="product:price:amount" content="${SHOP.price}">\n  <meta property="product:price:currency" content="VND">\n`,
      jsonld: [
        {
          "@type": "Product",
          "@id": url + "#product",
          name: p.name,
          sku: p.id,
          image: p.images.map(abs),
          description: p.short,
          category: p.tag,
          brand: { "@type": "Brand", name: SHOP.name },
          offers: {
            "@type": "Offer",
            url,
            price: SHOP.price,
            priceCurrency: "VND",
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": abs("#store") }
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: abs("") },
            { "@type": "ListItem", position: 2, name: p.name, item: url }
          ]
        },
        STORE
      ]
    }))
    .replace("{{HEADER}}", () => ctx.headerHTML(p.id))
    .replace("{{BREADCRUMB}}", () => ctx.breadcrumbHTML(p))
    .replace("{{CONTENT}}", () => ctx.detailHTML(p))
    .replace("{{RELATED_TITLE}}", () => ctx.sectionTitle("Sản phẩm khác"))
    .replace("{{RELATED}}", () => ctx.relatedHTML(p))
    .replace("{{FOOTER}}", () => ctx.footerHTML())
    .replace("{{ID}}", p.id);
  write(ctx.productUrl(p), html);
}

/* ---------- Trang Xem tử vi ---------- */
{
  const url = pageUrl("xem-boi.html");
  const title = `Xem tử vi theo ngày sinh – Can chi, con giáp, mệnh | ${SHOP.name}`;
  const desc = "Xem tử vi online miễn phí theo ngày sinh: đổi sang năm âm lịch, biết can chi, con giáp, mệnh ngũ hành nạp âm và lời luận giải tài lộc, tình duyên, sự nghiệp.";
  const html = read("templates/xem-boi.html")
    .replace("{{SEO}}", () => headTags({
      title, desc: clip(desc), url, image: abs("icons/og-image.jpg"),
      jsonld: [
        { "@type": "WebPage", "@id": url, name: title, description: desc, inLanguage: "vi-VN", isPartOf: { "@id": abs("#website") } },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: abs("") },
            { "@type": "ListItem", position: 2, name: "Xem tử vi theo ngày sinh", item: url }
          ]
        },
        STORE
      ]
    }))
    .replace("{{HEADER}}", () => ctx.headerHTML("xem-boi"))
    .replace("{{YINYANG}}", () => ctx.ICONS.yinyang)
    .replace("{{FOOTER}}", () => ctx.footerHTML());
  write("xem-boi.html", html);
}

/* ---------- sitemap / robots / manifest ---------- */
const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>${abs("")}</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>
  <url><loc>${pageUrl("xem-boi.html")}</loc><lastmod>${today}</lastmod><priority>0.7</priority></url>
${PRODUCTS.map((p) => `  <url>
    <loc>${pageUrl(ctx.productUrl(p))}</loc><lastmod>${today}</lastmod><priority>0.8</priority>
${p.images.map((im) => `    <image:image><image:loc>${abs(im)}</image:loc></image:image>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *
Allow: /
Disallow: /tests/
Disallow: /templates/

Sitemap: ${abs("sitemap.xml")}
`);
write("site.webmanifest", JSON.stringify({
  name: SHOP.name,
  short_name: SHOP.name,
  lang: "vi",
  start_url: "index.html",
  display: "standalone",
  background_color: "#f1e8dc",
  theme_color: "#8f0000",
  icons: [
    { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "favicon.svg", sizes: "any", type: "image/svg+xml" }
  ]
}, null, 2) + "\n");

/* ---------- _headers (Cloudflare Pages): cache + bảo mật ---------- */
write("_headers", `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/icons/*
  Cache-Control: public, max-age=2592000

/*.webp
  Cache-Control: public, max-age=2592000

/*.jpg
  Cache-Control: public, max-age=2592000

/css/*
  Cache-Control: public, max-age=3600

/js/*
  Cache-Control: public, max-age=3600
`);

/* ---------- dist/: chỉ chứa file cần đưa lên hosting ---------- */
const DIST = path.join(ROOT, "dist");
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST);
const PUBLIC_DIRS = ["css", "js", "fonts", "icons"];
const isPublicFile = (f) => /\.(html|webp|jpg|jpeg|png|svg|ico|xml|txt|webmanifest)$/i.test(f) || f === "_headers";
const EXCLUDE = new Set(["home.png"]); // ảnh thiết kế mẫu, không đưa lên web
for (const f of fs.readdirSync(ROOT)) {
  const full = path.join(ROOT, f);
  if (fs.statSync(full).isDirectory()) {
    if (PUBLIC_DIRS.includes(f)) fs.cpSync(full, path.join(DIST, f), { recursive: true });
  } else if (isPublicFile(f) && !EXCLUDE.has(f)) {
    fs.copyFileSync(full, path.join(DIST, f));
  }
}
// Link nội bộ trong bản deploy: "moc-khoa-ty-huu.html" → "/moc-khoa-ty-huu", "index.html" → "/"
// (khớp URL gọn của Cloudflare Pages, tránh chuyển hướng 308 mỗi lần bấm)
// Gắn ?v=<mã băm nội dung> vào link CSS/JS: mỗi lần file đổi, trình duyệt tải bản mới ngay
// thay vì dùng bản cũ trong cache (Cache-Control 1 giờ) → tránh lỗi HTML mới + CSS cũ.
const crypto = require("crypto");
const verCache = {};
const ver = (p) => (verCache[p] ??= crypto.createHash("md5").update(fs.readFileSync(path.join(DIST, p))).digest("hex").slice(0, 8));
let linkDoi = 0;
for (const f of fs.readdirSync(DIST).filter((x) => x.endsWith(".html"))) {
  const file = path.join(DIST, f);
  const html = fs.readFileSync(file, "utf8").replace(/(href|action)="([a-z0-9-]+)\.html"/g, (_, attr, slug) => {
    linkDoi++;
    return `${attr}="${slug === "index" ? "/" : "/" + slug}"`;
  }).replace(/(href|src)="((?:css|js)\/[\w\/.-]+\.(?:css|js))"/g, (_, attr, p) => `${attr}="${p}?v=${ver(p)}"`);
  fs.writeFileSync(file, html, "utf8");
}
console.log(`  ✓ dist/: đổi ${linkDoi} link nội bộ sang URL gọn`);

const countFiles = (d) => fs.readdirSync(d, { withFileTypes: true })
  .reduce((n, e) => n + (e.isDirectory() ? countFiles(path.join(d, e.name)) : 1), 0);
console.log(`  ✓ dist/ (${countFiles(DIST)} file) – thư mục để deploy`);

console.log("\nXong.");
