/* =========================================================
   NHÃN GỢI Ý VẬT PHẨM THEO MỆNH & CHỦ ĐỀ
   Tên, ảnh, link sản phẩm lấy từ PRODUCTS trong js/data.js (khóa = id sản phẩm).
   Muốn thêm sản phẩm: thêm vào PRODUCTS trước, rồi thêm 1 mục cùng id ở đây.

   QUY ƯỚC BAN ĐẦU (chỉnh tự do):
   - Móc khóa Tỳ Hưu: Tài lộc, Sự nghiệp. Hợp mọi mệnh, ưu tiên Kim và Thủy.
   - Lá bồ đề Phật vàng: Bình an, Sức khỏe, Gia đạo. Hợp Kim và Thổ (màu vàng).
   - Vòng tay 108 hạt: Sức khỏe, Bình an. Mệnh tùy màu/chất liệu hạt → tạm đặt mọi mệnh.
   - Đồng xu hoa mai: Tài lộc, May mắn. Hợp Kim (đồng) và Thổ (Thổ sinh Kim).
   - Vòng tay ngũ sắc: Bình an, Tình duyên, Gia đạo. Đủ 5 màu nên hợp cả 5 mệnh.
   - Gói xông nhà tẩy uế: Gia đạo, Tài lộc. Hợp mọi mệnh.

   Ý nghĩa các trường:
   - menh:    các hành được ưu tiên (Kim, Mộc, Thủy, Hỏa, Thổ)
   - moiMenh: true nếu vật phẩm hợp mọi mệnh (được cộng điểm nền cho mọi người)
   - chuDe:   chủ đề liên quan. 5 chủ đề chính: taiLoc, tinhDuyen, suNghiep, sucKhoe, giaDao.
              Nhãn phụ "binhAn", "mayMan" được quy đổi qua CHU_DE_PHU bên dưới.
   - loiGoiY: 2 biến thể câu giải thích; {menh} sẽ được thay bằng hành của người xem.
   ========================================================= */
var VAT_PHAM_GOI_Y = {
  "moc-khoa-ty-huu": {
    menh: ["Kim", "Thủy"],
    moiMenh: true,
    chuDe: ["taiLoc", "suNghiep"],
    loiGoiY: [
      "Tỳ Hưu là linh vật nạp tài, giữ lộc; với người mệnh {menh}, một chiếc móc khóa nhỏ theo bên mình là lời nhắc về tinh thần chăm chỉ, tích lũy mỗi ngày.",
      "Thường được chọn để cầu tài lộc và sự nghiệp hanh thông, Tỳ Hưu là gợi ý dễ mang theo cho người mệnh {menh}."
    ]
  },
  "la-bo-de-phat-vang": {
    menh: ["Kim", "Thổ"],
    moiMenh: false,
    chuDe: ["binhAn", "sucKhoe", "giaDao"],
    loiGoiY: [
      "Lá Bồ Đề sắc vàng tượng trưng cho bình an và trí tuệ, hợp với người mệnh {menh} muốn giữ tâm an, gia đạo êm ấm.",
      "Với người mệnh {menh}, lá Bồ Đề Phật vàng là vật hộ thân nhẹ nhàng, có thể đặt trong ví hay ốp điện thoại để luôn theo bên mình."
    ]
  },
  "vong-tay-108-hat": {
    menh: [],
    moiMenh: true,
    chuDe: ["sucKhoe", "binhAn"],
    loiGoiY: [
      "Chuỗi 108 hạt giúp tĩnh tâm, cân bằng năng lượng – một người bạn đồng hành nhẹ nhàng cho người mệnh {menh} trong nhịp sống bận rộn.",
      "Người mệnh {menh} có thể đeo vòng 108 hạt như lời nhắc sống chậm, giữ gìn sức khỏe và sự bình an mỗi ngày."
    ]
  },
  "dong-xu-hoa-mai": {
    menh: ["Kim", "Thổ"],
    moiMenh: false,
    chuDe: ["taiLoc", "mayMan"],
    loiGoiY: [
      "Đồng xu Hoa Mai mang ý nghĩa Ngũ Phúc và giữ lộc; với người mệnh {menh}, đặt một đồng trong ví là nét đẹp truyền thống cầu sung túc.",
      "Thường được dùng làm “tiền cái” giữ lộc, đồng xu Hoa Mai là gợi ý may mắn cho người mệnh {menh} trong chuyện tài chính."
    ]
  },
  "vong-tay-ngu-sac": {
    menh: ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
    moiMenh: true,
    chuDe: ["binhAn", "tinhDuyen", "giaDao"],
    loiGoiY: [
      "Năm sắc chỉ tượng trưng đủ ngũ hành nên hợp với người mệnh {menh}, thường được đeo để cầu bình an và thuận duyên.",
      "Vòng tay ngũ sắc giúp điều hòa ngũ hành, là món hộ mệnh nhẹ nhàng cho người mệnh {menh} trong tình duyên và gia đạo."
    ]
  },
  "goi-xong-nha-tay-ue": {
    menh: [],
    moiMenh: true,
    chuDe: ["giaDao", "taiLoc"],
    loiGoiY: [
      "Gói xông nhà giúp thanh lọc không gian, đón vượng khí; người mệnh {menh} có thể dùng vào đầu tháng hay dịp đầu năm cho gia đạo thêm yên vui.",
      "Theo lệ xưa, xông nhà giúp tẩy uế và mở đường cho tài lộc – một gợi ý hợp với mọi mệnh, trong đó có người mệnh {menh}."
    ]
  }
};

/* Nhãn phụ → chủ đề chính được cộng nửa điểm */
var CHU_DE_PHU = {
  binhAn: ["sucKhoe", "giaDao"],
  mayMan: ["taiLoc", "suNghiep"]
};

/* Ưu tiên nhẹ theo giới tính (cộng 0,5 điểm) – để trống nếu không muốn dùng */
var GIOI_TINH_UU_TIEN = {
  nam: ["moc-khoa-ty-huu"],
  nu: ["vong-tay-ngu-sac"]
};

/* Điểm chấm gợi ý */
var DIEM_GOI_Y = {
  dungMenh: 3,       // vật phẩm ưu tiên đúng hành của người xem
  menhTuongSinh: 2,  // vật phẩm ưu tiên hành sinh ra hành của người xem (VD: Thổ sinh Kim)
  moiMenh: 1,        // vật phẩm hợp mọi mệnh
  dungChuDe: 3,      // khớp chủ đề đang xem
  chuDePhu: 1.5,     // khớp qua nhãn phụ (bình an, may mắn)
  gioiTinh: 0.5,
  soLuong: 3         // số vật phẩm hiển thị
};

if (typeof module !== "undefined") module.exports = { VAT_PHAM_GOI_Y, CHU_DE_PHU, GIOI_TINH_UU_TIEN, DIEM_GOI_Y };
