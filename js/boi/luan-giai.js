/* =========================================================
   LUẬN GIẢI – ghép nội dung & chấm điểm gợi ý vật phẩm (hàm thuần, không đụng DOM)
   Phụ thuộc: LichAm, NOI_DUNG_MENH, NOI_DUNG_CON_GIAP, NOI_DUNG_LOI_KHUYEN,
              VAT_PHAM_GOI_Y, CHU_DE_PHU, GIOI_TINH_UU_TIEN, DIEM_GOI_Y, PRODUCTS
   ========================================================= */
var LuanGiai = (function () {
  var CHU_DE = [
    { id: "taiLoc", label: "Tài lộc" },
    { id: "tinhDuyen", label: "Tình duyên" },
    { id: "suNghiep", label: "Sự nghiệp" },
    { id: "sucKhoe", label: "Sức khỏe" },
    { id: "giaDao", label: "Gia đạo" }
  ];

  /* Hash FNV-1a 32-bit → số nguyên không âm. Cùng chuỗi luôn ra cùng số. */
  function hash(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  /* Chọn 1 phần tử trong mảng theo seed = ngày sinh + giới tính + chủ đề + tên phần */
  function chon(arr, nguoi, chuDe, phan) {
    var d = nguoi.duong;
    var key = d.ngay + "-" + d.thang + "-" + d.nam + "|" + nguoi.gioiTinh + "|" + chuDe + "|" + phan;
    return arr[hash(key) % arr.length];
  }

  var tuDau = function (s) { return s.split(/\s+/)[0].toLowerCase(); };

  /* Độ giống nhau giữa 2 câu (tỉ lệ từ chung, 0..1) – để tránh 2 câu liền kề na ná nhau */
  function doGiong(a, b) {
    var tach = function (s) {
      var m = {};
      s.toLowerCase().split(/[\s,.;:–“”()]+/).forEach(function (w) { if (w.length > 1) m[w] = 1; });
      return m;
    };
    var A = tach(a), B = tach(b), chung = 0, tong = 0;
    for (var w in A) { tong++; if (B[w]) chung++; }
    for (var v in B) if (!A[v]) tong++;
    return tong ? chung / tong : 0;
  }

  /* Như chon(), nhưng nếu câu được chọn mở đầu cùng từ với câu trước thì lấy biến thể kế tiếp
     để đoạn văn không bị đều đều (vẫn xác định, cùng người luôn ra cùng kết quả). */
  function chonKhac(arr, nguoi, chuDe, phan, cauTruoc) {
    var d = nguoi.duong;
    var i0 = hash(d.ngay + "-" + d.thang + "-" + d.nam + "|" + nguoi.gioiTinh + "|" + chuDe + "|" + phan) % arr.length;
    for (var k = 0; k < arr.length; k++) {
      var c = arr[(i0 + k) % arr.length];
      if (!cauTruoc || (tuDau(c) !== tuDau(cauTruoc) && doGiong(c, cauTruoc) < 0.3)) return c;
    }
    return arr[i0];
  }

  function muaTheoThangAm(thang) {
    return thang <= 3 ? "xuan" : thang <= 6 ? "ha" : thang <= 9 ? "thu" : "dong";
  }

  /**
   * Tạo hồ sơ người xem.
   * @param {number} ngay, thang, nam – dương lịch
   * @param {"nam"|"nu"} gioiTinh
   */
  function taoNguoi(ngay, thang, nam, gioiTinh) {
    var t = LichAm.thongTin(ngay, thang, nam);
    t.gioiTinh = gioiTinh;
    t.gioiThieuConGiap = NOI_DUNG_CON_GIAP.gioiThieu[t.conGiap];
    t.yNghiaNapAm = NOI_DUNG_PHONG_THUY.yNghiaNapAm[t.napAm];
    return t;
  }

  /**
   * Lời luận giải cho 1 chủ đề, gồm các lớp ghép lại theo thứ tự:
   *  1. moDau     – mệnh × chủ đề          (NOI_DUNG_MENH.moDau)
   *  2. nhanDinh  – con giáp × chủ đề      (NOI_DUNG_CON_GIAP.nhanDinh)
   *  3. loiKhuyen – giới tính / mùa sinh   (NOI_DUNG_LOI_KHUYEN)
   *  4. phongThuy – bài trí, hướng hợp mệnh (NOI_DUNG_PHONG_THUY.phongThuy)
   *  5. ketLuan   – màu, đá hợp mệnh, nhắc vật phẩm (NOI_DUNG_MENH.ketLuan)
   *  + loiNhan    – câu người xưa / lời Phật dạy theo chủ đề (NOI_DUNG_PHONG_THUY.loiNhan)
   * cauVan = 5 lớp đầu theo đúng thứ tự hiển thị (dùng cho kiểm tra lặp câu liền kề).
   */
  function luanGiai(nguoi, chuDe) {
    var moDau = chon(NOI_DUNG_MENH.moDau[nguoi.hanh][chuDe], nguoi, chuDe, "moDau");
    var nhanDinh = chonKhac(NOI_DUNG_CON_GIAP.nhanDinh[nguoi.conGiap][chuDe], nguoi, chuDe, "nhanDinh", moDau);
    var theoGioiTinh = hash(nguoi.duong.ngay + "/" + nguoi.duong.thang + "/" + nguoi.duong.nam + chuDe) % 2 === 0;
    var nhom = theoGioiTinh
      ? NOI_DUNG_LOI_KHUYEN.gioiTinh[nguoi.gioiTinh]
      : NOI_DUNG_LOI_KHUYEN.mua[muaTheoThangAm(nguoi.am.thang)];
    var loiKhuyen = chonKhac(nhom, nguoi, chuDe, "loiKhuyen", nhanDinh);
    var phongThuy = chonKhac(NOI_DUNG_PHONG_THUY.phongThuy[nguoi.hanh][chuDe], nguoi, chuDe, "phongThuy", loiKhuyen);
    var ketLuan = chonKhac(NOI_DUNG_MENH.ketLuan[nguoi.hanh], nguoi, chuDe, "ketLuan", phongThuy);
    var loiNhan = chon(NOI_DUNG_PHONG_THUY.loiNhan[chuDe], nguoi, chuDe, "loiNhan");
    return {
      moDau: moDau, nhanDinh: nhanDinh, loiKhuyen: loiKhuyen, phongThuy: phongThuy, ketLuan: ketLuan, loiNhan: loiNhan,
      cauVan: [moDau, nhanDinh, loiKhuyen, phongThuy, ketLuan]
    };
  }

  /** Chấm điểm & chọn vật phẩm hợp mệnh + chủ đề */
  function goiYVatPham(nguoi, chuDe, products) {
    var D = DIEM_GOI_Y;
    var list = (products || PRODUCTS).filter(function (p) { return VAT_PHAM_GOI_Y[p.id]; }).map(function (p) {
      var g = VAT_PHAM_GOI_Y[p.id];
      var diem = 0;
      if (g.menh.indexOf(nguoi.hanh) >= 0) diem += D.dungMenh;
      else if (g.menh.indexOf(nguoi.hanhTuongSinh) >= 0) diem += D.menhTuongSinh;
      else if (g.moiMenh) diem += D.moiMenh;
      if (g.chuDe.indexOf(chuDe) >= 0) diem += D.dungChuDe;
      else if (g.chuDe.some(function (c) { return (CHU_DE_PHU[c] || []).indexOf(chuDe) >= 0; })) diem += D.chuDePhu;
      if ((GIOI_TINH_UU_TIEN[nguoi.gioiTinh] || []).indexOf(p.id) >= 0) diem += D.gioiTinh;
      var tieBreak = hash(p.id + "|" + chuDe + "|" + nguoi.duong.nam) / 4294967296; // < 1, chỉ phân định khi hòa điểm
      return {
        product: p,
        diem: diem,
        sapXep: diem + tieBreak * 0.1,
        loiGoiY: chon(g.loiGoiY, nguoi, chuDe, "goiY-" + p.id).replace(/\{menh\}/g, nguoi.hanh)
      };
    });
    list.sort(function (a, b) { return b.sapXep - a.sapXep; });
    return list.slice(0, D.soLuong);
  }

  return { CHU_DE: CHU_DE, hash: hash, taoNguoi: taoNguoi, luanGiai: luanGiai, goiYVatPham: goiYVatPham };
})();

if (typeof module !== "undefined") module.exports = LuanGiai;
