/* Test module lịch âm. Chạy: node tests/lich-am.test.js */
const LichAm = require("../js/boi/lich-am.js");

const CASES = [
  // [ngày, tháng, năm, can chi, nạp âm, hành] – 5 ca bắt buộc theo yêu cầu
  [15, 8, 1995, "Ất Hợi", "Sơn Đầu Hỏa", "Hỏa"],
  [1, 1, 1990, "Kỷ Tỵ", "Đại Lâm Mộc", "Mộc"],
  [15, 2, 2000, "Canh Thìn", "Bạch Lạp Kim", "Kim"],
  [24, 1, 2020, "Kỷ Hợi", "Bình Địa Mộc", "Mộc"],
  [25, 1, 2020, "Canh Tý", "Bích Thượng Thổ", "Thổ"],
  // Ca bổ sung quanh Tết Nguyên Đán
  [4, 2, 2000, "Kỷ Mão", "Thành Đầu Thổ", "Thổ"],     // 29 Tết Canh Thìn
  [5, 2, 2000, "Canh Thìn", "Bạch Lạp Kim", "Kim"],   // mùng 1 Tết Canh Thìn
  [1, 1, 1930, "Kỷ Tỵ", "Đại Lâm Mộc", "Mộc"],        // biên dưới: trước Tết Canh Ngọ
  [30, 1, 1930, "Canh Ngọ", "Lộ Bàng Thổ", "Thổ"],    // mùng 1 Tết Canh Ngọ
  [10, 2, 2024, "Giáp Thìn", "Phú Đăng Hỏa", "Hỏa"],  // mùng 1 Tết Giáp Thìn
  [9, 2, 2024, "Quý Mão", "Kim Bạch Kim", "Kim"],     // 30 Tết
  [29, 1, 2025, "Ất Tỵ", "Phú Đăng Hỏa", "Hỏa"],      // mùng 1 Tết Ất Tỵ
  [2, 2, 1984, "Giáp Tý", "Hải Trung Kim", "Kim"]     // mùng 1 Tết Giáp Tý
];

const LUNAR = [
  // [dd, mm, yy, ngày âm, tháng âm, năm âm, nhuận]
  [5, 2, 2000, 1, 1, 2000, false],
  [10, 2, 2024, 1, 1, 2024, false],
  [23, 5, 2020, 1, 4, 2020, true],   // mùng 1 tháng 4 nhuận Canh Tý
  [21, 6, 2020, 1, 5, 2020, false],  // mùng 1 tháng 5 (sau tháng nhuận)
  [15, 8, 1995, 20, 7, 1995, false],
  [24, 1, 2020, 30, 12, 2019, false]
];

let pass = 0, fail = 0;
const ok = (cond, msg) => { cond ? pass++ : fail++; console.log(`${cond ? "  PASS" : "  FAIL"}  ${msg}`); };

console.log("[Can chi & nạp âm]");
for (const [d, m, y, cc, na, h] of CASES) {
  const t = LichAm.thongTin(d, m, y);
  ok(t.canChi === cc && t.napAm === na && t.hanh === h,
    `${d}/${m}/${y} → ${t.canChi}, ${t.napAm} (${t.hanh})  [mong đợi ${cc}, ${na} (${h})]`);
}

console.log("\n[Đổi âm lịch]");
for (const [d, m, y, ld, lm, ly, leap] of LUNAR) {
  const a = LichAm.duongSangAm(d, m, y);
  ok(a.ngay === ld && a.thang === lm && a.nam === ly && a.nhuan === leap,
    `${d}/${m}/${y} → ${a.ngay}/${a.thang}${a.nhuan ? " nhuận" : ""}/${a.nam}  [mong đợi ${ld}/${lm}${leap ? " nhuận" : ""}/${ly}]`);
}

console.log("\n[Kiểm tra ngày hợp lệ]");
ok(LichAm.ngayHopLe(29, 2, 2000), "29/02/2000 hợp lệ (năm nhuận)");
ok(!LichAm.ngayHopLe(29, 2, 1900 + 101), "29/02/2001 không hợp lệ");
ok(!LichAm.ngayHopLe(31, 4, 1995), "31/04 không hợp lệ");
ok(!LichAm.ngayHopLe(30, 2, 1996), "30/02 không hợp lệ");

console.log("\n[Bảng nạp âm]");
ok(LichAm.NAP_AM.length === 30, "đủ 30 nạp âm");
const count = {};
LichAm.NAP_AM.forEach(([, h]) => (count[h] = (count[h] || 0) + 1));
ok(["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].every((h) => count[h] === 6), "mỗi hành đúng 6 nạp âm");

console.log(`\nKết quả: ${pass}/${pass + fail} PASS`);
process.exit(fail ? 1 : 0);
