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
  },
  "vong-tay-a-di-da": {
    menh: [],
    moiMenh: true,
    chuDe: ["binhAn", "giaDao"],
    loiGoiY: [
      "Vòng tay in chữ “A Di Đà Phật” là lời nhắc giữ tâm an mỗi ngày; người mệnh {menh} có thể chọn màu mình yêu thích và chia tặng người thân.",
      "Với người mệnh {menh}, combo vòng A Di Đà Phật là món quà nhỏ gửi lời chúc bình an cho cả gia đình."
    ]
  },
  "chi-ngu-sac-chi-do": {
    menh: ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
    moiMenh: true,
    chuDe: ["binhAn", "tinhDuyen"],
    loiGoiY: [
      "Chỉ ngũ sắc đủ năm hành nên hợp người mệnh {menh}; tự tay tết một chiếc vòng là cách gửi lời nguyện bình an cho mình và người thân.",
      "Người mệnh {menh} có thể dùng chỉ đỏ tết vòng cầu duyên, hoặc chỉ ngũ sắc tết vòng hộ mệnh cho con trẻ."
    ]
  },
  "day-do-may-man": {
    menh: ["Hỏa", "Thổ"],
    moiMenh: true,
    chuDe: ["mayMan", "tinhDuyen"],
    loiGoiY: [
      "Sắc đỏ mang sinh khí hành Hỏa, hợp người mệnh {menh} muốn cầu may mắn và thuận duyên trong tình cảm.",
      "Dây đỏ điểm đồng xu ngũ sắc là món vật nhỏ xinh giúp người mệnh {menh} thêm tự tin, vui vẻ mỗi ngày."
    ]
  },
  "nhang-tram": {
    menh: ["Mộc"],
    moiMenh: true,
    chuDe: ["giaDao", "binhAn"],
    loiGoiY: [
      "Nén nhang trầm thắp sáng tối giúp không gian thờ cúng trang nghiêm; người mệnh {menh} có thể dùng để giữ nếp nhà và gia đạo êm ấm.",
      "Hương trầm thanh nhẹ giúp tâm tĩnh lại, là gợi ý hợp người mệnh {menh} khi muốn ngôi nhà thêm ấm cúng, yên vui."
    ]
  },
  "tien-ma-dao-thanh-cong": {
    menh: ["Kim", "Thổ"],
    moiMenh: false,
    chuDe: ["suNghiep", "taiLoc"],
    loiGoiY: [
      "Tờ tiền “Mã Đáo Thành Công” mang lời chúc công việc hanh thông; người mệnh {menh} có thể kẹp trong ví như một lời nhắc về mục tiêu của mình.",
      "Đàn tuấn mã sắc vàng tượng trưng cho khí thế tiến lên, là gợi ý cầu sự nghiệp thuận lợi cho người mệnh {menh}."
    ]
  },
  "vong-tay-tai-loc-phat": {
    menh: ["Hỏa", "Thổ"],
    moiMenh: false,
    chuDe: ["taiLoc", "binhAn"],
    loiGoiY: [
      "Túi phúc vàng trên dây đỏ mang ý nghĩa tài lộc đầy đặn, hợp người mệnh {menh} muốn cầu làm ăn phát đạt mà vẫn bình an.",
      "Với người mệnh {menh}, vòng Tài Lộc Phát là món phụ kiện nhỏ gửi gắm mong ước sung túc và an yên."
    ]
  },
  "la-bo-de-tai-loc-binh-an": {
    menh: ["Kim", "Thổ"],
    moiMenh: false,
    chuDe: ["taiLoc", "binhAn"],
    loiGoiY: [
      "Lá Bồ Đề sắc vàng thư pháp “Tài Lộc Bình An” hợp người mệnh {menh}, có thể treo xe hay túi xách để luôn theo bên mình.",
      "Người mệnh {menh} có thể treo lá Bồ Đề Tài Lộc Bình An ở góc làm việc như lời chúc lộc đầy, lòng an."
    ]
  },
  "vong-co-phat-ban-menh": {
    menh: [],
    moiMenh: true,
    chuDe: ["binhAn", "suNghiep"],
    loiGoiY: [
      "Mỗi con giáp có một vị Phật bản mệnh riêng; người mệnh {menh} có thể chọn đúng vị theo tuổi để đeo bên mình cầu bình an.",
      "Vòng cổ Phật bản mệnh là vật hộ thân mang nhiều ý nghĩa, hợp người mệnh {menh} mong gặp quý nhân và vững vàng trong công việc."
    ]
  },
  "vong-go-hoa-sen": {
    menh: ["Mộc", "Hỏa"],
    moiMenh: false,
    chuDe: ["sucKhoe", "binhAn"],
    loiGoiY: [
      "Hạt gỗ mang năng lượng hành Mộc, đóa sen tượng trưng sự thanh tịnh – một gợi ý nhẹ nhàng cho người mệnh {menh} muốn sống chậm, giữ tâm an.",
      "Với người mệnh {menh}, vòng gỗ hoa sen là lời nhắc chăm sóc bản thân và giữ lòng an nhiên giữa nhịp sống bận rộn."
    ]
  },
  "vong-than-chu-sau-am-tiet": {
    menh: ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
    moiMenh: true,
    chuDe: ["binhAn", "sucKhoe"],
    loiGoiY: [
      "Hạt nhiều màu khắc thần chú “Om Mani Padme Hum” hợp với người mệnh {menh}, thường được đeo để tịnh tâm và cầu bình an.",
      "Người mệnh {menh} có thể đeo vòng thần chú sáu âm tiết như lời nhắc sống từ bi, nhẹ nhàng mỗi ngày."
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
