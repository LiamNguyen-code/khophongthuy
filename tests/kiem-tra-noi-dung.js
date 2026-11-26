/* =========================================================
   KIỂM TRA NỘI DUNG XEM BÓI
   Chạy: node tests/kiem-tra-noi-dung.js
   - Kiểm tra đủ số biến thể, câu trọn vẹn, không placeholder, không từ ngữ hù dọa
   - Chạy 200 ngày sinh ngẫu nhiên × 5 chủ đề: báo thiếu phần, lặp câu liền kề
   - In 5 kết quả mẫu
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const FILES = ["js/data.js", "js/boi/lich-am.js", "js/boi/noi-dung-menh.js", "js/boi/noi-dung-con-giap.js",
  "js/boi/noi-dung-loi-khuyen.js", "js/boi/noi-dung-phong-thuy.js", "js/boi/vat-pham-goi-y.js", "js/boi/luan-giai.js"];
const CONTENT_FILES = ["js/boi/noi-dung-menh.js", "js/boi/noi-dung-con-giap.js", "js/boi/noi-dung-loi-khuyen.js", "js/boi/noi-dung-phong-thuy.js", "js/boi/vat-pham-goi-y.js"];

const ctx = { module: undefined };
vm.createContext(ctx);
for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const g = (name) => vm.runInContext(name, ctx);
const MENH = g("NOI_DUNG_MENH"), CG = g("NOI_DUNG_CON_GIAP"), LK = g("NOI_DUNG_LOI_KHUYEN");
const PT = g("NOI_DUNG_PHONG_THUY"), LA = g("LichAm");
const VP = g("VAT_PHAM_GOI_Y"), LG = g("LuanGiai"), PRODUCTS = g("PRODUCTS");

const errors = [];
const err = (m) => errors.push(m);
const HANH = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];
const CHU_DE = LG.CHU_DE.map((c) => c.id);
const GIAP = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

/* ---------- 1. Cấu trúc & số biến thể ---------- */
const expectLen = (arr, n, where) => {
  if (!Array.isArray(arr)) return err(`Thiếu mảng: ${where}`);
  if (arr.length !== n) err(`${where}: có ${arr.length} biến thể, cần ${n}`);
  if (new Set(arr).size !== arr.length) err(`${where}: có biến thể trùng nhau`);
};
HANH.forEach((h) => {
  CHU_DE.forEach((c) => expectLen(MENH.moDau[h]?.[c], 4, `moDau.${h}.${c}`));
  expectLen(MENH.ketLuan[h], 4, `ketLuan.${h}`);
  CHU_DE.forEach((c) => expectLen(PT.phongThuy[h]?.[c], 2, `phongThuy.${h}.${c}`));
});
GIAP.forEach((z) => {
  if (!CG.gioiThieu[z]) err(`Thiếu gioiThieu.${z}`);
  CHU_DE.forEach((c) => expectLen(CG.nhanDinh[z]?.[c], 3, `nhanDinh.${z}.${c}`));
});
CHU_DE.forEach((c) => expectLen(PT.loiNhan[c], 5, `loiNhan.${c}`));
LA.NAP_AM.forEach(([ten]) => { if (!PT.yNghiaNapAm[ten]) err(`Thiếu yNghiaNapAm["${ten}"]`); });
["nam", "nu"].forEach((x) => expectLen(LK.gioiTinh[x], 4, `loiKhuyen.gioiTinh.${x}`));
["xuan", "ha", "thu", "dong"].forEach((x) => expectLen(LK.mua[x], 4, `loiKhuyen.mua.${x}`));
PRODUCTS.forEach((p) => {
  if (!VP[p.id]) return err(`Sản phẩm ${p.id} chưa có nhãn gợi ý`);
  expectLen(VP[p.id].loiGoiY, 2, `loiGoiY.${p.id}`);
});

/* ---------- 2. Chất lượng từng câu ---------- */
const all = [];
const collect = (o, where) => {
  if (typeof o === "string") all.push([o, where]);
  else if (Array.isArray(o)) o.forEach((x, i) => collect(x, `${where}[${i}]`));
  else if (o && typeof o === "object") Object.entries(o).forEach(([k, v]) => collect(v, `${where}.${k}`));
};
collect(MENH, "menh"); collect(CG, "conGiap"); collect(LK, "loiKhuyen"); collect(PT, "phongThuy");
Object.entries(VP).forEach(([id, v]) => collect(v.loiGoiY, `goiY.${id}`));

const BAD_START = /^(Tuy nhiên|Nhưng|Vì vậy|Do đó|Ngoài ra|Thêm vào đó|Còn|Điều này|Nó|Họ|Và|Hơn nữa|Mặt khác|Cũng)\b/;
const BAD_WORDS = /(chắc chắn sẽ|nhất định sẽ|đảm bảo|100%|bệnh|tai nạn|tai họa|phá sản|ly hôn|chết|xui xẻo|đen đủi|không mua|tránh xa tai|nguy hiểm|TODO|lorem|\.\.\.)/i;
for (const [s, where] of all) {
  if (!/[.!?]$/.test(s.trim())) err(`${where}: câu không kết thúc bằng dấu chấm`);
  if (!/^[A-ZÀ-Ỹ“]/u.test(s.trim())) err(`${where}: câu không viết hoa đầu`);
  if (BAD_START.test(s)) err(`${where}: mở đầu bằng từ nối/đại từ dễ cụt khi ghép → "${s.slice(0, 40)}…"`);
  if (BAD_WORDS.test(s)) err(`${where}: có từ ngữ không phù hợp (${s.match(BAD_WORDS)[0]})`);
  if (/\{(?!menh\})/.test(s) || (s.includes("{menh}") && !where.startsWith("goiY"))) err(`${where}: có placeholder lạ`);
}

/* ---------- 3. Dung lượng ---------- */
const bytes = CONTENT_FILES.reduce((n, f) => n + fs.statSync(path.join(ROOT, f)).size, 0);
if (bytes > 120 * 1024) err(`Dữ liệu nội dung ${(bytes / 1024).toFixed(1)} KB > 120 KB`);

/* ---------- 4. Chạy 200 ngày sinh ngẫu nhiên ---------- */
let seed = 20261127;
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const words = (s) => new Set(s.toLowerCase().replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter((w) => w.length > 1));
const jaccard = (a, b) => { const A = words(a), B = words(b); let i = 0; A.forEach((w) => B.has(w) && i++); return i / (A.size + B.size - i); };

const samples = [];
const outputs = new Set();
let checked = 0, maxSim = 0, maxSimPair = null;
for (let n = 0; n < 200; n++) {
  const y = 1930 + Math.floor(rnd() * 97), m = 1 + Math.floor(rnd() * 12);
  const d = 1 + Math.floor(rnd() * new Date(y, m, 0).getDate());
  const gt = rnd() < 0.5 ? "nam" : "nu";
  const nguoi = LG.taoNguoi(d, m, y, gt);
  if (!nguoi.canChi || !nguoi.napAm || !nguoi.gioiThieuConGiap || !nguoi.yNghiaNapAm) err(`${d}/${m}/${y}: thiếu thông tin năm sinh`);
  for (const c of CHU_DE) {
    const lg = LG.luanGiai(nguoi, c);
    const parts = lg.cauVan;
    checked++;
    if (parts.length !== 5 || parts.some((p) => !p || !p.trim()) || !lg.loiNhan) err(`${d}/${m}/${y} ${c}: thiếu phần luận giải`);
    for (let i = 1; i < parts.length; i++) {
      if (parts[i] === parts[i - 1]) err(`${d}/${m}/${y} ${c}: lặp câu liền kề`);
      const w0 = (x) => x.split(/\s+/)[0].toLowerCase();
      if (w0(parts[i]) === w0(parts[i - 1])) err(`${d}/${m}/${y} ${c}: hai câu liền kề cùng mở đầu bằng "${parts[i].split(" ")[0]}"`);
      const sim = jaccard(parts[i], parts[i - 1]);
      if (sim > maxSim) { maxSim = sim; maxSimPair = [parts[i - 1], parts[i]]; }
      if (sim >= 0.35) err(`${d}/${m}/${y} ${c}: hai câu liền kề quá giống nhau (${sim.toFixed(2)})`);
    }
    outputs.add(parts.join(" "));
    const goiY = LG.goiYVatPham(nguoi, c);
    if (goiY.length !== 3) err(`${d}/${m}/${y} ${c}: gợi ý ${goiY.length} vật phẩm`);
    if (new Set(goiY.map((x) => x.product.id)).size !== goiY.length) err(`${d}/${m}/${y} ${c}: gợi ý trùng vật phẩm`);
    goiY.forEach((x) => { if (!x.loiGoiY.includes(nguoi.hanh) || x.loiGoiY.includes("{")) err(`${x.product.id}: lời gợi ý chưa thay tên mệnh`); });
    // Ổn định: gọi lại phải ra đúng kết quả cũ
    if (JSON.stringify(LG.luanGiai(LG.taoNguoi(d, m, y, gt), c)) !== JSON.stringify(lg)) err(`${d}/${m}/${y} ${c}: kết quả không ổn định`);
  }
  if (samples.length < 5 && n % 40 === 0) samples.push([d, m, y, gt, nguoi]);
}

/* ---------- In mẫu ---------- */
console.log("=== 5 KẾT QUẢ MẪU ===");
samples.forEach(([d, m, y, gt, p], i) => {
  const c = CHU_DE[i % 5];
  console.log(`\n#${i + 1} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y} (${gt === "nam" ? "Nam" : "Nữ"}) → năm ${p.canChi}${p.truocTet ? " (sinh trước Tết)" : ""}, tuổi ${p.conGiap}, mệnh ${p.napAm} (${p.hanh}) – chủ đề ${LG.CHU_DE[i % 5].label}`);
  const lg = LG.luanGiai(p, c);
  console.log("   [Mệnh] " + p.yNghiaNapAm);
  console.log("   " + lg.cauVan.join("\n   "));
  console.log("   [Lời nhắn] " + lg.loiNhan);
  console.log("   Gợi ý: " + LG.goiYVatPham(p, c).map((x) => `${x.product.menu} (${x.diem}đ)`).join(", "));
});

console.log("\n=== THỐNG KÊ ===");
console.log(`Câu đã kiểm tra: ${all.length} | Dung lượng nội dung: ${(bytes / 1024).toFixed(1)} KB / 120 KB`);
console.log(`Lượt luận giải: ${checked} | Kết quả khác nhau: ${outputs.size}`);
console.log(`Độ giống cao nhất giữa 2 câu liền kề: ${maxSim.toFixed(2)} (ngưỡng báo lỗi 0.35)`);
if (errors.length) {
  const uniq = [...new Set(errors)];
  console.log(`\n✗ ${uniq.length} lỗi:`);
  uniq.slice(0, 40).forEach((e) => console.log("  - " + e));
  process.exit(1);
}
console.log("\n✓ Không phát hiện lỗi.");
