/* =========================================================
   KHO PHONG THỦY – Dữ liệu tĩnh (không cần backend)
   Sửa thông tin cửa hàng / sản phẩm tại file này.
   ========================================================= */

const SHOP = {
  name: "Kho Phong Thủy",
  address: "1727 Đỗ Mười, Phường Tân Thới Hiệp, Quận 12, Thành phố Hồ Chí Minh",
  hours: "8h – 18h (tất cả các ngày)",
  hotline: "0900 000 000",          // TODO: thay số hotline thật
  zalo: "https://zalo.me/0900000000", // TODO: thay link Zalo thật
  price: 99000,
  siteUrl: "https://ten-mien-cua-ban.vn" // TODO: thay tên miền thật (dùng cho SEO, sitemap) rồi chạy: node build.js
};

const PRODUCTS = [
  {
    id: "moc-khoa-ty-huu",
    name: "Móc Khóa Tỳ Hưu Chiêu Tài",
    menu: "Móc khóa tỳ hưu",
    group: "vat-pham",
    tag: "Linh vật · Chiêu tài",
    images: ["mockhoatyhuuchieutai1.webp"],
    short:
      "Tỳ Hưu – thần thú “nạp tài bốn phương, chỉ vào không ra”. Thỉnh một linh vật nhỏ theo bên mình trên chìa khóa, túi xách để tài lộc tụ về, đường đi thuận lợi, gia chủ an lòng.",
    highlights: [
      "Nạp tài bốn phương – giữ lộc không thất thoát",
      "Trấn trạch, hộ thân trên mọi nẻo đường",
      "Nhỏ gọn, theo chủ nhân mỗi ngày",
      "Quà khai trương, tân gia đầy thiện ý"
    ],
    meaning: [
      "Tương truyền Tỳ Hưu là người con thứ chín của Rồng, mình mang uy lực, miệng rộng nuốt trọn vàng bạc châu báu mà không có hậu môn – vật gì đã vào thì không bao giờ ra. Bởi vậy từ cung đình đến dân gian, Tỳ Hưu được tôn làm thần thú giữ của, nạp tài, là linh vật không thể thiếu của người làm ăn buôn bán.",
      "Không chỉ chiêu tài, Tỳ Hưu còn có tên gọi “Bích Tà” – xua tà, trừ hung. Người xưa đặt Tỳ Hưu trước cửa phủ để trấn trạch, giữ yên gia đạo. Một chiếc móc khóa Tỳ Hưu theo bên mình cũng như có một vị thần hộ vệ nhỏ, âm thầm thu nạp vượng khí và che chắn những điều không lành trên mỗi bước đường gia chủ đi qua."
    ],
    benefits: [
      { title: "Nạp tài – tụ lộc", text: "Tỳ Hưu hút tài khí bốn phương, giúp việc làm ăn hanh thông, tiền vào như nước, buôn may bán đắt." },
      { title: "Giữ của bền lâu", text: "Ý nghĩa “chỉ vào không ra” giúp gia chủ giữ được lộc đã có, chi tiêu chừng mực, tích lũy vững bền." },
      { title: "Hộ thân đi đường", text: "Treo nơi chìa khóa xe giúp xuất hành bình an, tránh va chạm, xua tà khí trên những chuyến đi xa." },
      { title: "Vững tâm khi giao thương", text: "Mang linh vật mình đặt trọn niềm tin, gia chủ thêm tự tin khi gặp gỡ, đàm phán, ký kết." }
    ],
    usage: [
      "Thỉnh về, lau sạch bằng khăn mềm; theo lệ xưa có thể mang lên chùa nhờ thầy khai quang điểm nhãn để linh vật “thức tỉnh”.",
      "Treo nơi chìa khóa xe, chìa khóa nhà, túi xách hoặc balo – vật luôn theo gia chủ ra vào mỗi ngày.",
      "Khi đặt cố định, xoay đầu Tỳ Hưu hướng ra cửa chính hoặc ra đường lớn để đón tài lộc bên ngoài mang về.",
      "Thỉnh thoảng vuốt nhẹ từ đầu đến đuôi Tỳ Hưu và thầm khấn điều mong cầu – dân gian tin rằng như vậy linh vật sẽ nhận chủ."
    ],
    notes: [
      "Tỳ Hưu nhận chủ – không nên để người khác cầm nắm, vuốt ve linh vật của mình.",
      "Tránh mang vào nơi ô uế như nhà vệ sinh, đám tang; không để chung với rác bẩn.",
      "Không đặt đầu Tỳ Hưu hướng thẳng vào giường ngủ, bàn thờ hay gương soi.",
      "Giữ linh vật sạch sẽ, tránh va đập mạnh và hóa chất tẩy rửa."
    ],
    specs: [
      ["Loại vật phẩm", "Móc khóa linh vật Tỳ Hưu"],
      ["Hợp với", "Mọi tuổi – đặc biệt người kinh doanh, buôn bán"],
      ["Nơi mang theo", "Chìa khóa xe, túi xách, balo"],
      ["Dịp biếu tặng", "Khai trương, tân gia, sinh nhật, đầu xuân"]
    ]
  },
  {
    id: "la-bo-de-phat-vang",
    name: "Lá Bồ Đề Phật Vàng",
    menu: "Lá bồ đề phật vàng",
    group: "vat-pham",
    tag: "Hộ thân · Bình an",
    images: ["labode1.webp", "labode2.webp", "labode3.webp"],
    short:
      "Chiếc lá Bồ Đề dát sắc vàng, khắc tôn tượng Đức Phật từ bi – biểu tượng của giác ngộ và an lạc. Thỉnh về đặt trong ví, nơi điện thoại hay trên xe để được che chở, tâm an, trí sáng.",
    highlights: [
      "Lá Bồ Đề – biểu tượng giác ngộ của nhà Phật",
      "Hộ thân bình an cho bản thân và gia quyến",
      "Mỏng nhẹ, an vị trong ví, ốp điện thoại, xe",
      "Quà tâm linh trang nghiêm, gửi trọn thiện ý"
    ],
    meaning: [
      "Hơn hai nghìn năm trăm năm trước, Thái tử Tất Đạt Đa ngồi thiền dưới cội cây Bồ Đề suốt bốn mươi chín ngày đêm và thành đạo, trở thành Đức Phật Thích Ca Mâu Ni. Từ đó, cây Bồ Đề được xem là cây giác ngộ, và chiếc lá hình trái tim của nó trở thành biểu tượng thiêng liêng của trí tuệ, từ bi và sự tỉnh thức.",
      "Lá Bồ Đề Phật Vàng mang tôn tượng Đức Phật an tọa trên nền lá sắc vàng – sắc màu của sự viên mãn, cát tường. Người con Phật thỉnh lá Bồ Đề theo bên mình như một lá bùa hộ thân, nguyện cầu ơn trên gia hộ: đi đâu cũng gặp người tốt, việc lành; tâm luôn an, trí luôn sáng trước mọi thăng trầm của cuộc đời."
    ],
    benefits: [
      { title: "Hộ thân – tiêu tai", text: "Mang theo bên mình như được Phật lực che chở, tránh xa tai ương, hung hiểm khi ra ngoài." },
      { title: "Khai mở trí tuệ", text: "Biểu tượng giác ngộ giúp tâm trí minh mẫn, hợp với học trò, người làm việc trí óc, người cần quyết đoán." },
      { title: "Tâm an, phiền não nhẹ", text: "Mỗi lần nhìn lá Bồ Đề là một lần nhắc mình sống chậm, buông bỏ sân si, giữ lòng thiện lành." },
      { title: "Cát tường, như ý", text: "Sắc vàng viên mãn mang lại may mắn, khởi đầu hanh thông cho mọi dự định." }
    ],
    usage: [
      "Thỉnh về, có thể đặt lên bàn thờ Phật thắp nén hương, khấn nguyện trước khi mang theo bên mình.",
      "An vị trong ví, bóp tiền – vừa hộ thân vừa cầu tài lộc đủ đầy.",
      "Đặt phía sau điện thoại, trong ốp lưng để luôn mang theo ra vào mỗi ngày.",
      "Đặt trên taplo ô tô, cốp xe máy để cầu xuất hành bình an, thượng lộ thuận lợi."
    ],
    notes: [
      "Vật phẩm mang hình tượng Phật – luôn giữ nơi sạch sẽ, trang nghiêm, không để chỗ ô uế.",
      "Không bẻ cong, gấp lá để giữ trọn hình tượng và lớp sắc vàng.",
      "Tránh ngâm nước, tiếp xúc hóa chất trong thời gian dài.",
      "Thành tâm là gốc – vật phẩm linh ứng nhất khi người mang giữ được lòng kính và tâm thiện."
    ],
    specs: [
      ["Loại vật phẩm", "Lá Bồ Đề hộ thân sắc vàng"],
      ["Hợp với", "Mọi tuổi, mọi mệnh"],
      ["Nơi an vị", "Ví, ốp điện thoại, ô tô, bàn làm việc"],
      ["Dịp biếu tặng", "Ông bà, cha mẹ, người thân đi xa, đầu năm"]
    ]
  },
  {
    id: "vong-tay-108-hat",
    name: "Vòng Tay 108 Hạt",
    menu: "Vòng tay 108 hạt",
    group: "vat-pham",
    tag: "Vòng tay · Niệm Phật",
    images: ["vong108hat.webp", "vong108hat2.webp"],
    short:
      "Chuỗi tràng hạt 108 hạt – mỗi hạt một câu niệm, mỗi vòng buông một phiền não. Đeo bên mình để tâm lắng, ý tịnh, năng lượng hài hòa, bình an theo từng hơi thở.",
    highlights: [
      "108 hạt – đoạn trừ 108 phiền não",
      "Bạn đồng hành khi niệm Phật, thiền định",
      "Quấn tay nhiều vòng hoặc đeo cổ",
      "Mộc mạc, trang nhã – hợp cả nam và nữ"
    ],
    meaning: [
      "Nhà Phật dạy rằng con người có 108 phiền não: sáu căn (mắt, tai, mũi, lưỡi, thân, ý) tiếp xúc sáu trần, sinh ra ba thọ vui – khổ – không vui không khổ, lại thêm hai tâm nhiễm – tịnh, trải khắp ba đời quá khứ, hiện tại, vị lai. Chuỗi 108 hạt ra đời để người tu tập lần qua từng hạt, mỗi hạt một câu “Nam mô A Di Đà Phật”, như mỗi lần gột đi một hạt bụi trong tâm.",
      "Ngày nay, tràng hạt 108 không chỉ theo chân người xuất gia nơi cửa chùa mà còn theo người tại gia giữa phố thị bộn bề. Đeo chuỗi hạt trên tay là mang theo một lời nhắc nhở dịu dàng: chậm lại, thở sâu, giữ chánh niệm – để giữa muôn vàn lo toan, lòng vẫn an như mặt hồ phẳng lặng."
    ],
    benefits: [
      { title: "Tâm lắng, ý tịnh", text: "Lần hạt cùng hơi thở đều giúp xua tan lo âu, căng thẳng sau một ngày dài bộn bề." },
      { title: "Trợ duyên tu tập", text: "Giúp đếm số câu niệm Phật, trì chú, giữ tâm chuyên nhất trong lúc thiền định, tụng kinh." },
      { title: "Hộ thân – an lành", text: "Được xem như pháp khí hộ mệnh, xua đi năng lượng xấu, giữ cho người đeo bình yên." },
      { title: "Hướng thiện mỗi ngày", text: "Chuỗi hạt trên tay nhắc mình nói lời lành, làm việc thiện, sống khoan dung." }
    ],
    usage: [
      "Thỉnh về, có thể đặt lên bàn thờ Phật, thắp hương khấn nguyện rồi mới đeo; hoặc nhờ chư Tăng trì chú gia trì.",
      "Đeo tay: quấn 3–5 vòng tùy cổ tay; người xưa thường đeo tay trái – tay “nhận” năng lượng an lành.",
      "Khi niệm Phật: dùng ngón cái lần từng hạt hướng vào lòng bàn tay, mỗi hạt một câu niệm, trọn một vòng là 108 câu.",
      "Khi không đeo, đặt chuỗi hạt nơi cao ráo, sạch sẽ – tốt nhất là trên bàn thờ hoặc hộp riêng."
    ],
    notes: [
      "Tháo chuỗi hạt khi tắm, bơi, làm việc nặng hoặc tiếp xúc hóa chất để giữ hạt bền đẹp.",
      "Theo lệ dân gian, nên tháo ra khi vào nơi ô uế, khi gần gũi vợ chồng.",
      "Không cho người khác mượn đeo – chuỗi hạt gắn với năng lượng và lời nguyện của riêng mình.",
      "Nếu dây đứt, gom đủ hạt và xâu lại; tránh để hạt rơi vãi nơi không sạch."
    ],
    specs: [
      ["Loại vật phẩm", "Chuỗi tràng hạt 108 hạt"],
      ["Hợp với", "Nam, nữ, mọi tuổi"],
      ["Cách đeo", "Quấn tay nhiều vòng hoặc đeo cổ"],
      ["Dịp biếu tặng", "Ông bà, cha mẹ, người tu tập, mừng thọ"]
    ]
  },
  {
    id: "dong-xu-hoa-mai",
    name: "Đồng Xu Hoa Mai",
    menu: "Đồng xu hoa mai",
    group: "vat-pham",
    tag: "Vật phẩm · Tài lộc",
    images: ["dongxuhoamai1.webp", "dongxuhoamai2.webp"],
    short:
      "Năm cánh mai – năm điều phúc: Phú, Quý, Thọ, Khang, Ninh. Đồng xu Hoa Mai là “tiền cái” giữ lộc trong ví, trong két, là phong bao đầu xuân gửi trọn lời chúc vạn sự hanh thông.",
    highlights: [
      "Ngũ phúc lâm môn – năm phúc gõ cửa",
      "“Tiền cái” giữ lộc trong ví, két sắt",
      "Khí xuân hoa mai – khởi đầu như ý",
      "Lì xì đầu năm, mừng khai trương đắc lộc"
    ],
    meaning: [
      "Hoa mai nở giữa tiết xuân, khi đất trời giao hòa, vạn vật đâm chồi – vì thế mai là sứ giả của mùa xuân, của khởi đầu mới và vận may. Năm cánh mai được người xưa ví với Ngũ Phúc: Phú (giàu sang), Quý (hiển vinh), Thọ (trường thọ), Khang (an khang), Ninh (bình yên) – năm điều phúc mà gia đình nào cũng mong đón vào cửa.",
      "Đồng xu từ ngàn đời là biểu tượng của tiền tài, sung túc. Ông bà ta có lệ giữ một đồng “tiền cái” trong ví, không bao giờ tiêu đi, để tiền “mẹ đẻ tiền con”, lộc luôn còn mãi. Đồng xu Hoa Mai hội tụ cả hai tầng ý nghĩa ấy: vừa giữ của, vừa rước phúc, như một lời chúc “xuân về – phúc đến – lộc đầy” gửi đến gia chủ."
    ],
    benefits: [
      { title: "Giữ lộc – sinh tài", text: "Đặt làm “tiền cái” trong ví, tiền bạc được giữ lại và sinh sôi, không hao hụt, không cạn túi." },
      { title: "Ngũ phúc lâm môn", text: "Cầu gia đạo đủ đầy năm phúc: giàu sang, hiển vinh, sống lâu, mạnh khỏe và bình yên." },
      { title: "Khởi sự hanh thông", text: "Mang khí xuân của hoa mai, hợp cho đầu năm, khai trương, nhận việc mới, xuất hành." },
      { title: "Buôn may bán đắt", text: "Đặt nơi két tiền, quầy thu ngân giúp khách ra vào tấp nập, tài chính vững vàng." }
    ],
    usage: [
      "Chọn ngày đẹp (mùng một, ngày rằm hoặc ngày vía Thần Tài), đặt đồng xu lên bàn thờ Thần Tài – Thổ Địa thắp hương khấn nguyện.",
      "Sau đó cất một đồng trong ví làm “tiền cái” – giữ mãi, không tiêu, không cho ai.",
      "Đặt trong két sắt, ngăn kéo đựng tiền hoặc dưới khay quầy thu ngân để giữ lộc cửa hàng.",
      "Dùng làm phong bao lì xì đầu năm, mừng tuổi con trẻ, biếu khai trương – gửi kèm lời chúc an khang thịnh vượng."
    ],
    notes: [
      "Đồng xu là vật giữ lộc – tuyệt đối không dùng để chi tiêu, mua bán.",
      "Giữ nơi sạch sẽ, không vứt bừa bãi, không để rơi xuống đất bẩn.",
      "Lau bằng khăn mềm, tránh hóa chất làm xỉn màu.",
      "Khi biếu tặng, trao bằng hai tay cùng lời chúc lành để trọn ý nghĩa."
    ],
    specs: [
      ["Loại vật phẩm", "Đồng xu phong thủy Hoa Mai"],
      ["Hợp với", "Mọi tuổi, mọi mệnh"],
      ["Nơi an vị", "Ví tiền, két sắt, quầy thu ngân, bàn Thần Tài"],
      ["Dịp biếu tặng", "Lì xì Tết, khai trương, tân gia"]
    ]
  },
  {
    id: "vong-tay-ngu-sac",
    name: "Vòng Tay Ngũ Sắc",
    menu: "Vòng tay ngũ sắc",
    group: "vat-pham",
    tag: "Vòng tay · Hộ mệnh",
    images: ["vongtayngusac.jpg"],
    short:
      "Năm sắc chỉ – năm hành Kim, Mộc, Thủy, Hỏa, Thổ quyện vào nhau. Vòng tay ngũ sắc là sợi chỉ hộ mệnh bao đời, giúp trừ tà, giải hạn, giữ bình an cho cả người lớn lẫn trẻ thơ.",
    highlights: [
      "Ngũ hành tương sinh – năng lượng hài hòa",
      "Trừ tà, giải hạn, tránh điều xui rủi",
      "Hộ mệnh cho người lớn và trẻ nhỏ",
      "Mềm nhẹ, đeo hằng ngày thoải mái"
    ],
    meaning: [
      "Sợi chỉ ngũ sắc gồm năm màu: trắng – Kim, xanh lá – Mộc, xanh lam hay đen – Thủy, đỏ – Hỏa, vàng – Thổ. Năm sắc hòa quyện là ngũ hành tương sinh, âm dương điều hòa, như vòng tuần hoàn của trời đất được gói trọn nơi cổ tay. Vì đủ cả năm hành, vòng ngũ sắc hợp với mọi mệnh, không cần kén chọn.",
      "Ở làng quê Việt, sáng mùng năm tháng năm – Tết Đoan Ngọ, các bà các mẹ vẫn buộc chỉ ngũ sắc vào tay con trẻ để “giết sâu bọ”, trừ tà khí giữa tiết giao mùa. Trong nhà Phật, sợi chỉ ngũ sắc được chư Tăng trì chú, trao cho Phật tử như sợi dây hộ mệnh. Mỗi vòng tay ngũ sắc vì thế mang theo cả lời nguyện cầu bình an của người trao lẫn người nhận."
    ],
    benefits: [
      { title: "Hộ mệnh – trừ tà", text: "Xua đuổi tà khí, năng lượng xấu; che chở người đeo, đặc biệt là trẻ nhỏ và người yếu bóng vía." },
      { title: "Điều hòa ngũ hành", text: "Năm sắc tương sinh giúp cân bằng khí vận, hợp mọi mệnh mà không phải chọn màu." },
      { title: "Giải hạn, gánh xui", text: "Dân gian tin rằng khi vòng tự đứt là đã thay chủ nhân gánh đi một điều không may." },
      { title: "Cầu bình an, thuận duyên", text: "Giữ lòng an tâm, gặp người tốt, việc lành trong học hành, công việc và gia đạo." }
    ],
    usage: [
      "Chọn ngày đẹp để buộc vòng: mùng một, ngày rằm, Tết Đoan Ngọ hoặc đầu năm mới; thành tâm khấn nguyện điều mong cầu.",
      "Theo lệ phổ biến: nam đeo tay trái, nữ đeo tay phải.",
      "Với trẻ nhỏ, buộc ở cổ tay hoặc cổ chân, vừa vặn không quá chặt.",
      "Khi vòng tự đứt, gỡ ra gói gọn, thả xuống dòng nước sạch hoặc hóa (đốt) đi, rồi buộc vòng mới để tiếp tục được hộ trì."
    ],
    notes: [
      "Không tự ý cắt vòng khi chưa cần thiết – hãy để vòng tự đứt theo duyên.",
      "Hạn chế để vòng tiếp xúc xà phòng, hóa chất mạnh để giữ sắc chỉ bền màu.",
      "Với trẻ nhỏ, luôn có người lớn để mắt, tránh để bé ngậm hoặc kéo vòng.",
      "Không vứt vòng cũ vào thùng rác hay nơi ô uế."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng tay chỉ ngũ sắc"],
      ["Hợp với", "Người lớn, trẻ em, mọi mệnh"],
      ["Cách đeo", "Nam tay trái – nữ tay phải"],
      ["Dịp biếu tặng", "Trẻ nhỏ, người thân, Tết Đoan Ngọ, đầu năm"]
    ]
  },
  {
    id: "goi-xong-nha-tay-ue",
    name: "Gói Xông Nhà Tẩy Uế Mang Tài Lộc",
    menu: "Gói xông nhà tẩy uế",
    group: "xong-nha",
    tag: "Xông nhà · Tẩy uế",
    images: ["xongnhatayue.jpg", "xongnhatayue2.jpg"],
    short:
      "Làn khói thảo mộc theo lệ xưa – quét sạch trược khí, xua tan âm khí, mở lối cho vượng khí và tài lộc vào nhà. Nhà thơm, khí sạch, gia đạo yên vui, làm ăn hanh thông.",
    highlights: [
      "Thảo mộc thiên nhiên – hương thơm thanh khiết",
      "Tẩy uế, xua trược khí, âm khí lâu ngày",
      "Mở đường vượng khí, rước tài lộc vào nhà",
      "Dùng cho nhà ở, cửa hàng, văn phòng, nhà mới"
    ],
    meaning: [
      "Từ bao đời, mỗi dịp cuối năm, về nhà mới hay sau những biến cố, ông bà ta lại đốt nắm thảo mộc – quế, hồi, sả, ngải cứu, bồ kết, lá bưởi, vỏ quýt – cầm đi khắp các gian nhà. Làn khói thơm len vào từng góc tối, đuổi đi trược khí, uế khí và những năng lượng nặng nề tích tụ, trả lại cho ngôi nhà sự thanh sạch vốn có.",
      "Phong thủy coi ngôi nhà như một cơ thể sống: khí có lưu thông thì người mới khỏe, việc mới thông. Khi uế khí được tẩy sạch, sinh khí và vượng khí mới có chỗ tìm về – gia chủ ngủ ngon, tinh thần nhẹ nhõm, gia đạo êm ấm, công việc làm ăn cũng theo đó mà hanh thông. Gói xông nhà được chuẩn bị sẵn theo lệ xưa, gia chủ chỉ cần thành tâm thắp lửa."
    ],
    benefits: [
      { title: "Tẩy uế – thanh lọc", text: "Xua tan uế khí, mùi ẩm mốc, trược khí lâu ngày; trả lại không gian trong lành, thơm mát." },
      { title: "Rước vượng khí, tài lộc", text: "Xông đầu năm, đầu tháng để khai thông tài vận cho gia đình, cửa hàng, công ty." },
      { title: "Hóa giải điều không thuận", text: "Hợp khi nhà có chuyện buồn, làm ăn trắc trở, người nhà hay ốm đau, ngủ không yên giấc." },
      { title: "An thần, nhẹ lòng", text: "Hương thảo mộc ấm áp giúp tinh thần thư thái, xua mệt mỏi, cả nhà thêm gắn kết." }
    ],
    usage: [
      "Chọn ngày giờ tốt; quét dọn nhà cửa sạch sẽ, thắp nén hương trên bàn thờ gia tiên xin phép trước khi xông.",
      "Khép bớt cửa; cho thảo mộc vào đĩa sứ hoặc lư chịu nhiệt, châm lửa cho tỏa khói đều (không để bùng lửa lớn).",
      "Cầm đĩa đi từ trong ra ngoài, từ tầng trên xuống tầng dưới, qua tất cả các phòng, góc khuất, gầm giường, bếp và tủ.",
      "Xông 15–30 phút rồi mở toàn bộ cửa cho khói cùng uế khí theo gió ra ngoài, đón sinh khí mới vào nhà.",
      "Thời điểm nên xông: về nhà mới, tất niên – đầu xuân, mùng một và ngày rằm, sau tang sự, khi làm ăn không thuận."
    ],
    notes: [
      "Luôn có người trông khi đốt; để xa rèm cửa, giấy tờ và đồ dễ cháy.",
      "Để xa tầm tay trẻ nhỏ, thú cưng; người bị hen suyễn, phụ nữ mang thai nên tránh khu vực đang xông.",
      "Tạm che thiết bị báo khói (nếu có) và nhớ mở lại sau khi xông xong.",
      "Đợi tro tàn nguội hẳn mới đổ bỏ – có thể rải xuống gốc cây ngoài sân."
    ],
    specs: [
      ["Loại vật phẩm", "Gói thảo mộc xông nhà"],
      ["Thành phần", "Hỗn hợp thảo mộc thiên nhiên"],
      ["Hợp với", "Nhà ở, cửa hàng, văn phòng, nhà mới"],
      ["Dịp biếu tặng", "Tân gia, khai trương, tất niên"]
    ]
  }
];

const GROUPS = [
  { id: "vat-pham", label: "Vật phẩm" },
  { id: "xong-nha", label: "Xông nhà" }
];
