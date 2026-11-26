/* =========================================================
   XEM BÓI – giao diện: form chọn ngày sinh, hiển thị kết quả, đổi chủ đề, gợi ý vật phẩm.
   Không lưu dữ liệu (không localStorage / cookie), không gửi đi đâu.
   ========================================================= */
var NAM_DAU = 1930;

function initXemBoi() {
  fill("#site-header", headerHTML("xem-boi"));
  fill("#site-footer", footerHTML());
  bindHeader();

  var form = $("#boi-form");
  var errBox = $("#boi-error");
  var kq = $("#boi-ket-qua");
  var f = { ngay: $("#boi-ngay"), thang: $("#boi-thang"), nam: $("#boi-nam") };
  var gtNam = $("#boi-gt-nam"), gtNu = $("#boi-gt-nu");
  var nguoi = null;
  var chuDe = LuanGiai.CHU_DE[0].id;
  var namHienTai = new Date().getFullYear();

  /* ---------- Dựng danh sách lựa chọn ---------- */
  var opt = function (v, t) { return '<option value="' + v + '">' + t + "</option>"; };
  f.thang.innerHTML = opt("", "Tháng") + Array.from({ length: 12 }, function (_, i) { return opt(i + 1, "Tháng " + (i + 1)); }).join("");
  var namOpts = opt("", "Năm");
  for (var y = namHienTai; y >= NAM_DAU; y--) namOpts += opt(y, y);
  f.nam.innerHTML = namOpts;

  var soNgayTrongThang = function (m, y) { return new Date(y, m, 0).getDate(); };

  /* Danh sách ngày tự co giãn theo tháng/năm đã chọn → không thể chọn ngày không có thật */
  function capNhatNgay() {
    var m = +f.thang.value, y = +f.nam.value || 2000; // chưa chọn năm: tạm coi là năm nhuận để cho chọn 29/02
    var max = m ? soNgayTrongThang(m, y) : 31;
    var cu = +f.ngay.value;
    var html = opt("", "Ngày");
    for (var d = 1; d <= max; d++) html += opt(d, d);
    f.ngay.innerHTML = html;
    if (cu && cu <= max) f.ngay.value = cu;
    else if (cu) {
      // Ngày đã chọn không còn hợp lệ (VD: 31 rồi đổi sang tháng 4) → báo nhẹ để chọn lại
      baoLoi("Tháng " + m + (f.nam.value ? " năm " + y : "") + " chỉ có " + max + " ngày, bạn vui lòng chọn lại ngày sinh.", [f.ngay], false);
    }
  }
  capNhatNgay();

  f.thang.addEventListener("change", capNhatNgay);
  f.nam.addEventListener("change", capNhatNgay);
  Object.keys(f).forEach(function (k) {
    f[k].addEventListener("change", function () {
      f[k].removeAttribute("aria-invalid");
      if (k === "ngay" && f.ngay.value) errBox.hidden = true;
    });
  });
  [gtNam, gtNu].forEach(function (r) {
    r.addEventListener("change", function () { $(".boi-gt").removeAttribute("aria-invalid"); });
  });

  function baoLoi(msg, oLoi, focus) {
    errBox.textContent = msg;
    errBox.hidden = false;
    (oLoi || []).forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
    if (focus !== false && oLoi && oLoi[0]) oLoi[0].focus();
  }

  /** Trả về {ngay, thang, nam, gioiTinh} hoặc null nếu lỗi (đã hiển thị thông báo) */
  function docForm() {
    errBox.hidden = true;
    Object.keys(f).forEach(function (k) { f[k].removeAttribute("aria-invalid"); });
    var thieu = ["ngay", "thang", "nam"].filter(function (k) { return !f[k].value; }).map(function (k) { return f[k]; });
    if (thieu.length) return baoLoi("Vui lòng chọn đầy đủ ngày, tháng và năm sinh.", thieu), null;

    var d = +f.ngay.value, m = +f.thang.value, y = +f.nam.value;
    // Phòng hờ (danh sách đã giới hạn sẵn, nhưng vẫn kiểm tra lại)
    if (m < 1 || m > 12) return baoLoi("Tháng sinh phải từ 1 đến 12.", [f.thang]), null;
    if (y < NAM_DAU || y > namHienTai) return baoLoi("Năm sinh phải từ " + NAM_DAU + " đến " + namHienTai + ".", [f.nam]), null;
    if (!LichAm.ngayHopLe(d, m, y))
      return baoLoi("Ngày " + d + "/" + m + "/" + y + " không có thật – tháng " + m + " năm " + y + " chỉ có " + soNgayTrongThang(m, y) + " ngày.", [f.ngay]), null;
    var homNay = new Date(); homNay.setHours(0, 0, 0, 0);
    if (new Date(y, m - 1, d) > homNay) return baoLoi("Ngày sinh không được ở tương lai.", [f.ngay, f.thang]), null;

    var gt = gtNam.checked ? "nam" : gtNu.checked ? "nu" : "";
    if (!gt) {
      $(".boi-gt").setAttribute("aria-invalid", "true");
      return baoLoi("Vui lòng chọn giới tính Nam hoặc Nữ.", [gtNam]), null;
    }
    return { ngay: d, thang: m, nam: y, gioiTinh: gt };
  }

  /* ---------- Hiển thị kết quả ---------- */
  function goiYCard(x) {
    var p = x.product;
    return '<a class="card card--goi-y" href="' + productUrl(p) + '">' +
      '<div class="card__img"><img src="' + p.images[0] + '" alt="' + p.name + '" width="600" height="600" loading="lazy" decoding="async"></div>' +
      '<div class="card__body">' +
        '<div class="card__tag">' + p.tag + "</div>" +
        '<h3 class="card__name">' + p.name + "</h3>" +
        '<p class="card__why">' + x.loiGoiY + "</p>" +
        '<div class="card__price">' + fmtPrice(SHOP.price) + "</div>" +
        '<span class="card__btn">Xem sản phẩm</span>' +
      "</div></a>";
  }

  function veChuDe() {
    var label = LuanGiai.CHU_DE.filter(function (c) { return c.id === chuDe; })[0].label;
    kq.querySelectorAll(".boi-topics button").forEach(function (b) {
      var on = b.dataset.cd === chuDe;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    var lg = LuanGiai.luanGiai(nguoi, chuDe);
    $("#boi-luan-giai").innerHTML =
      '<h3 class="boi-luan-giai__title">' + label + "</h3>" +
      '<h4 class="boi-luan-giai__sub">Luận theo bản mệnh &amp; tuổi ' + nguoi.conGiap + "</h4>" +
      "<p>" + lg.moDau + "</p><p>" + lg.nhanDinh + "</p>" +
      '<h4 class="boi-luan-giai__sub">Lời khuyên dành cho bạn</h4>' +
      "<p>" + lg.loiKhuyen + "</p>" +
      '<h4 class="boi-luan-giai__sub">Phong thủy vượng ' + label.toLowerCase() + "</h4>" +
      "<p>" + lg.phongThuy + "</p><p>" + lg.ketLuan + "</p>" +
      '<blockquote class="boi-loi-nhan"><span>Lời nhắn tâm linh</span>' + lg.loiNhan + "</blockquote>";
    $("#boi-goi-y-lead").innerHTML = "Chọn theo mệnh <b>" + nguoi.hanh + "</b> của bạn (ưu tiên hành " + nguoi.hanh +
      ", rồi đến hành tương sinh " + nguoi.hanhTuongSinh + ") và chủ đề <b>" + label + "</b> bạn đang xem.";
    $("#boi-goi-y-grid").innerHTML = LuanGiai.goiYVatPham(nguoi, chuDe).map(goiYCard).join("");
  }

  function veKetQua() {
    var am = nguoi.am;
    kq.innerHTML =
      '<h2 class="boi-kq__heading" tabindex="-1">Kết quả cho ngày sinh ' + nguoi.duong.ngay + "/" + nguoi.duong.thang + "/" + nguoi.duong.nam +
        " (" + (nguoi.gioiTinh === "nam" ? "Nam" : "Nữ") + ")</h2>" +
      '<dl class="boi-facts">' +
        "<div><dt>Năm âm lịch</dt><dd>" + nguoi.canChi + "<small>" + am.nam + "</small></dd></div>" +
        "<div><dt>Con giáp</dt><dd>Tuổi " + nguoi.conGiap + "</dd></div>" +
        "<div><dt>Mệnh</dt><dd>" + nguoi.napAm + "<small>Hành " + nguoi.hanh + "</small></dd></div>" +
        "<div><dt>Ngày âm lịch</dt><dd>" + am.ngay + "/" + am.thang + (am.nhuan ? " (nhuận)" : "") + "<small>năm " + nguoi.canChi + "</small></dd></div>" +
      "</dl>" +
      (nguoi.truocTet ? '<p class="boi-kq__tet">Bạn sinh trước Tết Nguyên Đán năm ' + nguoi.duong.nam + " nên được tính theo năm âm lịch " + nguoi.canChi + " (" + am.nam + ").</p>" : "") +
      '<div class="boi-kq__menh">' +
        '<p class="boi-kq__giap">' + nguoi.gioiThieuConGiap + "</p>" +
        '<p class="boi-kq__napam"><b>Ý nghĩa mệnh ' + nguoi.napAm + ":</b> " + nguoi.yNghiaNapAm + "</p>" +
      "</div>" +
      '<h2 class="boi-kq__title">Luận giải theo chủ đề</h2>' +
      '<div class="boi-topics" role="tablist" aria-label="Chủ đề luận giải">' +
        LuanGiai.CHU_DE.map(function (c) {
          return '<button type="button" role="tab" id="boi-tab-' + c.id + '" aria-controls="boi-luan-giai" data-cd="' + c.id + '">' + c.label + "</button>";
        }).join("") +
      "</div>" +
      '<div id="boi-luan-giai" class="boi-luan-giai" role="tabpanel" aria-live="polite"></div>' +
      '<section class="boi-goi-y" aria-labelledby="boi-goi-y-title">' +
        '<h2 class="section-title" id="boi-goi-y-title">' + ICONS.yinyang + "<span>Vật phẩm hợp mệnh của bạn</span></h2>" +
        '<p class="boi-goi-y__lead" id="boi-goi-y-lead"></p>' +
        '<div class="grid grid--goi-y" id="boi-goi-y-grid"></div>' +
        '<div class="boi-tu-van">' +
          '<a class="btn btn--primary" href="' + SHOP.zalo + '" target="_blank" rel="noopener">Nhận tư vấn thêm qua Zalo</a>' +
          '<a class="btn btn--outline" href="' + telHref() + '">' + ICONS.phone + " Gọi " + SHOP.hotline + "</a>" +
        "</div>" +
      "</section>" +
      '<p class="boi-kq__note">Nội dung mang tính tham khảo và giải trí.</p>' +
      '<button type="button" class="btn btn--outline boi-kq__again">Xem cho ngày sinh khác</button>';

    var tabs = kq.querySelector(".boi-topics");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      chuDe = b.dataset.cd;
      veChuDe();
    });
    // Phím mũi tên trái/phải để chuyển chủ đề
    tabs.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var ids = LuanGiai.CHU_DE.map(function (c) { return c.id; });
      chuDe = ids[(ids.indexOf(chuDe) + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
      veChuDe();
      $("#boi-tab-" + chuDe).focus();
    });
    kq.querySelector(".boi-kq__again").addEventListener("click", function () {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      f.ngay.focus({ preventScroll: true });
    });

    kq.hidden = false;
    veChuDe();
    var h = kq.querySelector(".boi-kq__heading");
    h.scrollIntoView({ behavior: "smooth", block: "start" });
    h.focus({ preventScroll: true });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = docForm();
    if (!v) return;
    nguoi = LuanGiai.taoNguoi(v.ngay, v.thang, v.nam, v.gioiTinh);
    chuDe = LuanGiai.CHU_DE[0].id;
    veKetQua();
  });
}
