/* =========================================================
   LỊCH ÂM – đổi dương lịch sang âm lịch Việt Nam, tính can chi, nạp âm.
   Thuật toán: Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/),
   múi giờ UTC+7. Chạy hoàn toàn offline, không phụ thuộc thư viện.
   ========================================================= */
var LichAm = (function () {
  var TZ = 7;
  var PI = Math.PI;
  var INT = Math.floor;

  /* ---------- Thuật toán thiên văn ---------- */
  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    return jd;
  }

  // Ngày (Julian) của điểm Sóc thứ k, tính từ 1/1/1900
  function getNewMoonDay(k) {
    var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    var deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return INT(Jd1 + C1 - deltat + 0.5 + TZ / 24);
  }

  // Vị trí mặt trời (0..11, mỗi cung 30 độ) lúc 0h ngày jdn
  function getSunLongitude(jdn) {
    var T = (jdn - 2451545.5 - TZ / 24) / 36525, T2 = T * T, dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    L = L - PI * 2 * INT(L / (PI * 2));
    return INT(L / PI * 6);
  }

  // Ngày bắt đầu tháng 11 âm lịch của năm yy
  function getLunarMonth11(yy) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k);
    if (getSunLongitude(nm) >= 9) nm = getNewMoonDay(k - 1);
    return nm;
  }

  function getLeapMonthOffset(a11) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last, i = 1;
    var arc = getSunLongitude(getNewMoonDay(k + i));
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  /** Dương lịch → âm lịch. Trả về { ngay, thang, nam, nhuan } */
  function duongSangAm(dd, mm, yy) {
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
    var a11 = getLunarMonth11(yy), b11 = a11, lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = false;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = true;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { ngay: lunarDay, thang: lunarMonth, nam: lunarYear, nhuan: lunarLeap };
  }

  /* ---------- Can chi, con giáp, nạp âm ---------- */
  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

  // 30 nạp âm, mỗi nạp âm ứng với 2 năm liên tiếp trong vòng 60 năm (bắt đầu Giáp Tý)
  var NAP_AM = [
    ["Hải Trung Kim", "Kim"], ["Lư Trung Hỏa", "Hỏa"], ["Đại Lâm Mộc", "Mộc"],
    ["Lộ Bàng Thổ", "Thổ"], ["Kiếm Phong Kim", "Kim"], ["Sơn Đầu Hỏa", "Hỏa"],
    ["Giản Hạ Thủy", "Thủy"], ["Thành Đầu Thổ", "Thổ"], ["Bạch Lạp Kim", "Kim"],
    ["Dương Liễu Mộc", "Mộc"], ["Tuyền Trung Thủy", "Thủy"], ["Ốc Thượng Thổ", "Thổ"],
    ["Tích Lịch Hỏa", "Hỏa"], ["Tùng Bách Mộc", "Mộc"], ["Trường Lưu Thủy", "Thủy"],
    ["Sa Trung Kim", "Kim"], ["Sơn Hạ Hỏa", "Hỏa"], ["Bình Địa Mộc", "Mộc"],
    ["Bích Thượng Thổ", "Thổ"], ["Kim Bạch Kim", "Kim"], ["Phú Đăng Hỏa", "Hỏa"],
    ["Thiên Hà Thủy", "Thủy"], ["Đại Trạch Thổ", "Thổ"], ["Thoa Xuyến Kim", "Kim"],
    ["Tang Đố Mộc", "Mộc"], ["Đại Khê Thủy", "Thủy"], ["Sa Trung Thổ", "Thổ"],
    ["Thiên Thượng Hỏa", "Hỏa"], ["Thạch Lựu Mộc", "Mộc"], ["Đại Hải Thủy", "Thủy"]
  ];

  // Hành sinh ra hành của mình (sinh nhập): Thổ sinh Kim, Kim sinh Thủy, Thủy sinh Mộc, Mộc sinh Hỏa, Hỏa sinh Thổ
  var HANH_SINH_RA = { Kim: "Thổ", Thủy: "Kim", Mộc: "Thủy", Hỏa: "Mộc", Thổ: "Hỏa" };

  var mod = function (a, n) { return ((a % n) + n) % n; };

  function canChiNam(namAm) {
    return CAN[mod(namAm + 6, 10)] + " " + CHI[mod(namAm + 8, 12)];
  }

  function napAm(namAm) {
    var x = NAP_AM[INT(mod(namAm - 1984, 60) / 2)];
    return { ten: x[0], hanh: x[1] };
  }

  /** Thông tin đầy đủ theo ngày sinh dương lịch */
  function thongTin(dd, mm, yy) {
    var am = duongSangAm(dd, mm, yy);
    var na = napAm(am.nam);
    return {
      duong: { ngay: dd, thang: mm, nam: yy },
      am: am,
      canChi: canChiNam(am.nam),
      conGiap: CHI[mod(am.nam + 8, 12)],
      napAm: na.ten,
      hanh: na.hanh,
      hanhTuongSinh: HANH_SINH_RA[na.hanh],
      truocTet: am.nam < yy
    };
  }

  /** Kiểm tra ngày dương lịch có thật */
  function ngayHopLe(dd, mm, yy) {
    var d = new Date(yy, mm - 1, dd);
    return d.getFullYear() === yy && d.getMonth() === mm - 1 && d.getDate() === dd;
  }

  return {
    duongSangAm: duongSangAm, canChiNam: canChiNam, napAm: napAm, thongTin: thongTin,
    ngayHopLe: ngayHopLe, CAN: CAN, CHI: CHI, NAP_AM: NAP_AM, HANH_SINH_RA: HANH_SINH_RA
  };
})();

if (typeof module !== "undefined") module.exports = LichAm;
