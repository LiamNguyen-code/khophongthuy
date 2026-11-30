/* =========================================================
   KHO PHONG THỦY – Dữ liệu tĩnh (không cần backend)
   Sửa thông tin cửa hàng / sản phẩm tại file này.
   ========================================================= */

const SHOP = {
  name: "Kho Phong Thủy",
  address: "1727 Đỗ Mười, Phường Tân Thới Hiệp, Quận 12, Thành phố Hồ Chí Minh",
  hours: "8h – 18h (tất cả các ngày)",
  hotline: "0388 653 287",
  zalo: "https://zalo.me/0388653287",
  price: 99000,
  siteUrl: "https://khophongthuy.com" // tên miền thật (dùng cho SEO, sitemap, ảnh xem trước khi chia sẻ link) – sửa xong chạy: node build.js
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
    subMenu: true,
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
  },

  /* ---------- Sản phẩm mới (hiện sau sản phẩm cũ; nằm trong menu "Sản phẩm khác") ---------- */
  {
    id: "vong-tay-a-di-da",
    name: "Combo 10 Vòng Tay A Di Đà Phật",
    menu: "Vòng tay A Di Đà Phật",
    group: "vat-pham",
    subMenu: true,
    tag: "Vòng tay · Niệm Phật",
    images: ["vong-tay-a-di-da-1.webp", "vong-tay-a-di-da-2.webp", "vong-tay-a-di-da-3.webp", "vong-tay-a-di-da-4.webp", "vong-tay-a-di-da-5.webp"],
    short:
      "Combo 10 vòng tay dẻo in sáu chữ “A Di Đà Phật” cùng hoa sen vàng – câu niệm an lành luôn theo bên cổ tay. Nhiều màu tươi tắn, đeo cả nhà, tặng bạn bè, phát tâm kết duyên lành.",
    highlights: [
      "Combo 10 vòng – nhiều màu để chọn, để tặng",
      "In chữ “A Di Đà Phật” và hoa sen vàng nổi bật",
      "Chất liệu dẻo, ôm tay, không sợ nước",
      "Hợp cả người lớn, thanh niên, học sinh"
    ],
    meaning: [
      "“A Di Đà Phật” là câu niệm quen thuộc nhất của người con Phật Việt Nam – dùng để chào nhau, để cảm ơn, để nhắc mình buông bỏ phiền muộn. Đức Phật A Di Đà tượng trưng cho ánh sáng vô lượng và thọ mạng vô lượng, là niềm tin về một cõi an lành, nơi lòng người được thanh tịnh.",
      "Chiếc vòng tay in sáu chữ thiêng cùng đóa sen vàng là cách giản dị để mang câu niệm theo bên mình. Mỗi khi nhìn xuống cổ tay, ta lại được nhắc: nói lời hiền, nghĩ điều thiện, giữ tâm bình. Combo 10 vòng nhiều màu càng ý nghĩa khi chia cho người thân, bạn bè – mỗi chiếc vòng trao đi là một lời chúc bình an được gửi trao."
    ],
    benefits: [
      { title: "Nhắc tâm niệm Phật", text: "Câu “A Di Đà Phật” trên tay giúp giữ chánh niệm, lắng lòng giữa những lúc bộn bề, nóng giận." },
      { title: "Hộ thân – bình an", text: "Được nhiều người đeo như vật hộ thân giản dị, cầu đi đâu cũng gặp điều lành." },
      { title: "Kết duyên lành", text: "Combo 10 vòng tiện chia cho gia đình, bạn bè, đồng nghiệp, phát tâm ấn tống tại chùa." },
      { title: "Bền, tiện, dễ đeo", text: "Chất liệu dẻo, không sợ nước, đeo cả khi rửa tay, đi mưa, chơi thể thao." }
    ],
    usage: [
      "Thỉnh về, có thể đặt lên bàn thờ Phật thắp nén hương, khấn nguyện trước khi đeo hoặc trước khi trao tặng.",
      "Chọn màu mình thích hoặc màu hợp mệnh, đeo ở cổ tay trái hay phải đều được.",
      "Mỗi khi nhìn thấy vòng, thầm niệm “A Di Đà Phật” một lần để nhắc tâm an trở lại.",
      "Chia tặng những chiếc còn lại cho người thân, bạn bè kèm lời chúc bình an."
    ],
    notes: [
      "Vật phẩm in danh hiệu Phật – giữ sạch sẽ, không vứt bừa bãi hay để nơi ô uế.",
      "Có thể tháo vòng khi vào nhà vệ sinh hoặc nơi không trang nghiêm theo lệ dân gian.",
      "Vệ sinh bằng nước sạch và khăn mềm, tránh dung môi làm mờ chữ.",
      "Khi vòng cũ hư, không vứt vào thùng rác mà gói lại, hóa đi hoặc gửi lên chùa."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng tay dẻo in chữ A Di Đà Phật"],
      ["Số lượng", "Combo 10 vòng, nhiều màu"],
      ["Hợp với", "Nam, nữ, mọi tuổi, mọi mệnh"],
      ["Dịp biếu tặng", "Người thân, bạn bè, ấn tống, lễ chùa đầu năm"]
    ]
  },
  {
    id: "chi-ngu-sac-chi-do",
    name: "Chỉ Ngũ Sắc – Chỉ Đỏ Tết Vòng",
    menu: "Chỉ ngũ sắc, chỉ đỏ",
    group: "vat-pham",
    subMenu: true,
    tag: "Chỉ tết vòng · Hộ mệnh",
    images: ["chi-ngu-sac-chi-do-1.webp", "chi-ngu-sac-chi-do-2.webp"],
    short:
      "Cuộn chỉ ngũ sắc và chỉ đỏ se chắc, bền màu – để tự tay tết vòng hộ mệnh cho mình, cho con trẻ và người thân. Một sợi chỉ, trăm lời nguyện cầu bình an, may mắn.",
    highlights: [
      "Hai loại: chỉ ngũ sắc và chỉ đỏ",
      "Sợi se chắc, mềm tay, bền màu",
      "Tự tết vòng tay, vòng chân, dây đeo",
      "Dùng nhiều lần, buộc cho cả nhà"
    ],
    meaning: [
      "Chỉ ngũ sắc gồm năm màu tượng trưng cho ngũ hành Kim, Mộc, Thủy, Hỏa, Thổ – năm sắc quyện vào nhau là âm dương điều hòa, vạn vật tương sinh. Từ xa xưa, các bà các mẹ đã buộc chỉ ngũ sắc cho con trẻ vào Tết Đoan Ngọ để trừ tà khí, giữ cho con hay ăn chóng lớn.",
      "Chỉ đỏ lại là sợi chỉ của nhân duyên và may mắn. Sắc đỏ thuộc hành Hỏa, tượng trưng cho sinh khí, niềm vui và hỷ sự. Người xưa tin rằng sợi chỉ đỏ buộc nơi cổ tay giữ lại phúc khí, xua đi điều không lành, và kết nối những mối duyên tốt đẹp. Tự tay tết vòng từ cuộn chỉ là gửi trọn tâm ý của mình vào từng nút thắt."
    ],
    benefits: [
      { title: "Hộ mệnh cho cả nhà", text: "Một cuộn chỉ tết được nhiều vòng – buộc cho con trẻ, ông bà, cha mẹ cùng được che chở." },
      { title: "Điều hòa ngũ hành", text: "Chỉ ngũ sắc đủ năm hành nên hợp mọi mệnh, giúp khí vận cân bằng, hài hòa." },
      { title: "Cầu duyên, cầu may", text: "Chỉ đỏ mang sinh khí hành Hỏa, thường được buộc để cầu nhân duyên và hỷ sự." },
      { title: "Tự tay làm, trọn tâm ý", text: "Vòng tự tết mang năng lượng và lời nguyện của chính người làm – món quà ý nghĩa nhất." }
    ],
    usage: [
      "Chọn ngày đẹp như mùng một, ngày rằm, Tết Đoan Ngọ; rửa tay sạch, giữ tâm thanh tịnh trước khi tết vòng.",
      "Cắt đoạn chỉ vừa cổ tay, tết kiểu dây đơn, dây bện hoặc thắt nút trượt để dễ điều chỉnh.",
      "Có thể xỏ thêm hạt, đồng xu hay charm nhỏ để vòng thêm đẹp và thêm ý nghĩa.",
      "Theo lệ phổ biến: nam đeo tay trái, nữ đeo tay phải; trẻ nhỏ có thể buộc cổ tay hoặc cổ chân."
    ],
    notes: [
      "Với trẻ nhỏ, buộc vừa vặn, không quá chặt và luôn có người lớn để mắt.",
      "Cất cuộn chỉ nơi khô ráo, sạch sẽ, tránh ẩm mốc làm phai màu.",
      "Khi vòng tự đứt, gói lại và hóa đi hoặc thả xuống dòng nước sạch, không vứt vào thùng rác.",
      "Hạn chế để vòng tiếp xúc xà phòng, hóa chất mạnh."
    ],
    specs: [
      ["Loại vật phẩm", "Cuộn chỉ ngũ sắc / chỉ đỏ tết vòng"],
      ["Phân loại", "Chỉ ngũ sắc, chỉ đỏ"],
      ["Hợp với", "Người lớn, trẻ em, mọi mệnh"],
      ["Dịp dùng", "Tết Đoan Ngọ, đầu năm, làm quà handmade"]
    ]
  },
  {
    id: "day-do-may-man",
    name: "Dây Đỏ May Mắn",
    menu: "Dây đỏ may mắn",
    group: "vat-pham",
    subMenu: true,
    tag: "Vòng tay · May mắn",
    images: ["day-do-may-man-1.webp"],
    short:
      "Sợi dây đỏ thắt nút như ý, quấn chỉ ngũ sắc hai đầu, điểm đồng xu năm sắc cùng hạt vàng ở giữa. Đeo để cầu may mắn, bình an và thuận duyên trong mọi việc.",
    highlights: [
      "Dây đỏ – sắc màu của may mắn, hỷ sự",
      "Đồng xu ngũ sắc điểm giữa, quấn chỉ ngũ sắc",
      "Nút thắt rút, chỉnh vừa mọi cổ tay",
      "Nhỏ xinh, hợp cả nam, nữ và trẻ em"
    ],
    meaning: [
      "Trong văn hóa phương Đông, màu đỏ là màu của sinh khí, của niềm vui và vận may. Sợi dây đỏ buộc nơi cổ tay được xem như một lá chắn nhỏ, xua đi điều không lành và giữ phúc khí ở lại bên người đeo. Người xưa còn tin vào “sợi chỉ đỏ nhân duyên” nối những người có duyên với nhau.",
      "Ở giữa vòng là đồng xu năm sắc tượng trưng ngũ hành viên mãn, hai bên quấn chỉ ngũ sắc và hạt vàng – gửi gắm mong ước tài lộc tròn đầy, ngũ hành hài hòa. Những nút thắt như ý cuộn chặt như lời chúc “vạn sự như ý” trọn vẹn dành cho người đeo."
    ],
    benefits: [
      { title: "Cầu may mắn", text: "Sắc đỏ mang sinh khí, giúp người đeo thêm tự tin, gặp nhiều cơ hội tốt." },
      { title: "Thuận duyên", text: "Dây đỏ là biểu tượng nhân duyên, hợp người đang mong cầu tình cảm, gia đạo êm ấm." },
      { title: "Ngũ hành hài hòa", text: "Đồng xu và chỉ ngũ sắc điều hòa năng lượng, hợp với nhiều mệnh khác nhau." },
      { title: "Đeo hằng ngày", text: "Dây mềm, nút rút điều chỉnh dễ dàng, đeo đi học, đi làm đều gọn đẹp." }
    ],
    usage: [
      "Thỉnh về, chọn ngày đẹp, thành tâm khấn nguyện điều mong cầu rồi đeo vào cổ tay.",
      "Kéo hai nút thắt để điều chỉnh độ rộng vừa vặn, không quá chặt.",
      "Theo lệ phổ biến: nam đeo tay trái, nữ đeo tay phải.",
      "Có thể đeo cùng vòng hạt, đồng hồ để phối đồ mà vẫn giữ trọn ý nghĩa."
    ],
    notes: [
      "Tháo vòng khi tắm biển, bơi, làm việc với hóa chất để dây bền màu.",
      "Không cho người khác mượn đeo – vòng gắn với lời nguyện của riêng mình.",
      "Khi dây đứt hoặc cũ, gói lại và hóa đi, không vứt nơi ô uế.",
      "Trẻ nhỏ đeo cần người lớn để mắt, tránh ngậm hạt, đồng xu."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng dây đỏ thắt nút"],
      ["Điểm nhấn", "Đồng xu ngũ sắc, hạt vàng, chỉ ngũ sắc quấn hai đầu"],
      ["Hợp với", "Nam, nữ, trẻ em, mọi mệnh"],
      ["Dịp biếu tặng", "Đầu năm, sinh nhật, quà tặng người yêu"]
    ]
  },
  {
    id: "nhang-tram",
    name: "Nhang Trầm Hương Sạch",
    menu: "Nhang trầm",
    group: "xong-nha",
    subMenu: true,
    tag: "Nhang · Trầm hương",
    images: ["nhang-tram-1.webp"],
    short:
      "Nhang sạch làm từ trầm hương Đại Lộc – Quảng Nam: không phụ gia, không hóa chất, không hương liệu. Khói nhẹ, hương trầm ấm thanh, dâng cúng gia tiên, Phật, Thần Tài thêm trang nghiêm.",
    highlights: [
      "Trầm hương nguyên chất, làng nghề Đại Lộc – Quảng Nam",
      "Không phụ gia, không hóa chất, không hương liệu",
      "Khói nhẹ, hương trầm dịu, không cay mắt",
      "Dùng cho bàn thờ gia tiên, Phật, Thần Tài"
    ],
    meaning: [
      "Nén nhang là nhịp cầu nối giữa người sống với tổ tiên, giữa lòng người với chư Phật, chư thần. Người Việt có câu “Đất có Thổ Công, sông có Hà Bá” – mỗi sáng mỗi tối, nén nhang thắp lên là một lần gửi lòng thành kính và nỗi nhớ về cội nguồn.",
      "Trầm hương từ lâu được xem là “vua của các loại hương”. Hương trầm ấm áp, thanh khiết, có tác dụng thanh lọc không khí, làm tinh thần thư thái và không gian thờ tự thêm trang nghiêm. Nhang trầm sạch không dùng hóa chất, không hương liệu tổng hợp nên khói nhẹ, an toàn cho cả gia đình khi thắp hằng ngày."
    ],
    benefits: [
      { title: "Dâng hương trang nghiêm", text: "Hương trầm thanh tao giúp không gian thờ cúng ấm cúng, trọn lòng thành kính." },
      { title: "Thanh lọc không gian", text: "Khói trầm nhẹ giúp xua đi mùi ẩm, uế khí, mang lại cảm giác sạch sẽ, dễ chịu." },
      { title: "An thần, thư giãn", text: "Hương trầm dịu nhẹ giúp tâm tĩnh lại, hợp khi thiền định, tụng kinh, đọc sách." },
      { title: "Sạch, an toàn", text: "Không phụ gia, không hóa chất, không hương liệu – yên tâm thắp hằng ngày trong nhà." }
    ],
    usage: [
      "Thắp nhang vào buổi sáng và buổi tối, mùng một, ngày rằm, ngày giỗ, lễ Tết.",
      "Thắp số lẻ: 1, 3 hoặc 5 nén; cắm ngay ngắn giữa bát hương.",
      "Dùng xông nhẹ phòng khách, phòng làm việc khi cần không gian tĩnh lặng.",
      "Kết hợp cùng gói xông nhà tẩy uế vào dịp tân gia, tất niên để nhà thêm sạch khí."
    ],
    notes: [
      "Luôn có người trông khi thắp; để xa rèm, giấy và đồ dễ cháy.",
      "Để xa tầm tay trẻ nhỏ; mở cửa thông thoáng khi thắp trong phòng kín.",
      "Bảo quản nơi khô ráo, kín gió để nhang giữ được mùi thơm lâu.",
      "Chân nhang tàn nên rút bớt định kỳ để bát hương luôn gọn gàng, sạch sẽ."
    ],
    specs: [
      ["Loại vật phẩm", "Nhang trầm hương sạch"],
      ["Xuất xứ", "Đại Lộc – Quảng Nam"],
      ["Thành phần", "Trầm hương, không phụ gia, không hóa chất"],
      ["Dùng cho", "Bàn thờ gia tiên, Phật, Thần Tài, thiền định"]
    ]
  },
  {
    id: "tien-ma-dao-thanh-cong",
    name: "Tiền Mã Đáo Thành Công",
    menu: "Tiền mã đáo thành công",
    group: "vat-pham",
    subMenu: true,
    tag: "Tiền lộc · Thành công",
    images: ["tien-ma-dao-thanh-cong-1.webp", "tien-ma-dao-thanh-cong-2.webp"],
    short:
      "Tờ tiền lưu niệm sắc vàng in đàn tuấn mã phi nước đại cùng bốn chữ “Mã Đáo Thành Công”. Kẹp ví giữ lộc, lì xì đầu năm, mừng khai trương – chúc mọi việc tới đâu thành công tới đó.",
    highlights: [
      "Đàn ngựa phi – khí thế thần tốc, mạnh mẽ",
      "Bốn chữ “Mã Đáo Thành Công” ép kim nổi bật",
      "Kẹp ví làm “tiền cái” giữ lộc",
      "Lì xì Tết, mừng khai trương, thăng chức"
    ],
    meaning: [
      "“Mã đáo thành công” – ngựa vừa tới, công đã thành. Thời xưa, khi quân lính cưỡi ngựa chiến thắng trở về, tin vui đến cùng tiếng vó ngựa; từ đó câu chúc này trở thành lời cầu cho mọi việc nhanh chóng, suôn sẻ, gặt hái thành quả. Ngựa còn là biểu tượng của sức bền, tinh thần tiến lên không ngừng và sự trung thành.",
      "Tờ tiền Mã Đáo Thành Công sắc vàng rực rỡ in đàn tuấn mã phi nước đại giữa núi non, mang khí thế hanh thông, thăng tiến. Đặt trong ví như một “tiền cái” giữ lộc, hay trao tặng làm lì xì, đây là lời chúc khởi đầu thuận lợi, công danh sự nghiệp vững vàng gửi đến người nhận."
    ],
    benefits: [
      { title: "Sự nghiệp hanh thông", text: "Biểu tượng tuấn mã phi nhanh, cầu công việc thuận lợi, sớm thành công, thăng tiến." },
      { title: "Giữ lộc trong ví", text: "Kẹp trong ví làm “tiền cái”, cầu tiền bạc luôn có, chi tiêu không thiếu hụt." },
      { title: "Khởi sự thuận lợi", text: "Hợp dịp khai trương, ký hợp đồng, nhận việc mới, thi cử, xuất hành đầu năm." },
      { title: "Quà lì xì ý nghĩa", text: "Đẹp, sang, mang lời chúc rõ ràng – hợp mừng tuổi, tặng đối tác, nhân viên." }
    ],
    usage: [
      "Chọn ngày đẹp, đặt tờ tiền lên bàn thờ Thần Tài – Thổ Địa thắp hương khấn nguyện.",
      "Gấp gọn hoặc để phẳng trong ngăn riêng của ví, giữ làm “tiền cái”, không tiêu dùng.",
      "Đặt trong két sắt, ngăn kéo quầy thu ngân để cầu buôn bán thuận lợi.",
      "Bỏ vào phong bao lì xì đầu năm, mừng khai trương, thăng chức kèm lời chúc “Mã đáo thành công”."
    ],
    notes: [
      "Tiền lưu niệm – không có giá trị thanh toán, không dùng để mua bán.",
      "Giữ nơi sạch sẽ, không vò nát, không để rơi xuống đất.",
      "Tránh để ướt, gần nhiệt độ cao làm bong lớp ép kim.",
      "Khi trao tặng, trao bằng hai tay cùng lời chúc tốt lành."
    ],
    specs: [
      ["Loại vật phẩm", "Tiền lưu niệm phong thủy Mã Đáo Thành Công"],
      ["Họa tiết", "Đàn tuấn mã, chữ Hán ép kim sắc vàng"],
      ["Nơi an vị", "Ví tiền, két sắt, quầy thu ngân, bàn Thần Tài"],
      ["Dịp biếu tặng", "Lì xì Tết, khai trương, thăng chức, thi cử"]
    ]
  },
  {
    id: "vong-tay-tai-loc-phat",
    name: "Vòng Tay Tài Lộc Phát",
    menu: "Vòng tay tài lộc phát",
    group: "vat-pham",
    subMenu: true,
    tag: "Vòng tay · Tài lộc",
    images: ["vong-tay-tai-loc-phat-1.webp"],
    short:
      "Vòng dây đỏ thắt nút, điểm túi phúc mạ vàng khắc chữ “Bình An” giữa hai hạt vàng tròn và chỉ ngũ sắc. Túi phúc đầy lộc, dây đỏ đầy may – đeo để tài lộc vào như nước, bình an trọn năm.",
    highlights: [
      "Túi phúc vàng – túi tiền đầy, lộc tràn",
      "Chữ “Bình An” – an yên đi cùng tài lộc",
      "Dây đỏ, chỉ ngũ sắc – may mắn, hài hòa",
      "Nút rút điều chỉnh, vừa mọi cổ tay"
    ],
    meaning: [
      "Túi phúc (túi tiền) là hình ảnh của sự sung túc: túi càng căng tròn, lộc càng đầy đặn. Ông bà ta tin rằng giữ bên mình một chiếc túi phúc là giữ được tài lộc, tiền vào nhiều mà ra ít, làm ăn có của ăn của để. Chữ “Bình An” khắc trên túi nhắc rằng tài lộc chỉ thật trọn vẹn khi đi cùng sức khỏe và sự an yên.",
      "Sợi dây đỏ mang sinh khí, may mắn; chỉ ngũ sắc quấn hai đầu giữ ngũ hành hài hòa; hai hạt vàng tròn như hai đồng tiền tụ lộc hai bên. Tất cả gói lại thành lời chúc “Tài lộc phát – Bình an đến” dành cho người đeo."
    ],
    benefits: [
      { title: "Chiêu tài, tụ lộc", text: "Túi phúc vàng tượng trưng túi tiền đầy, cầu công việc làm ăn phát đạt." },
      { title: "Bình an hộ thân", text: "Chữ “Bình An” cầu người đeo đi đâu cũng thuận lợi, gặp người tốt, việc lành." },
      { title: "May mắn mỗi ngày", text: "Dây đỏ và chỉ ngũ sắc mang sinh khí, giúp tinh thần phấn chấn, tự tin." },
      { title: "Quà tặng tinh tế", text: "Thiết kế xinh xắn, hợp làm quà đầu năm, sinh nhật, khai trương cho người thân." }
    ],
    usage: [
      "Thỉnh về, chọn ngày đẹp, đặt vòng lên bàn thờ Thần Tài hoặc bàn thờ gia tiên thắp hương khấn nguyện.",
      "Đeo vòng vào cổ tay, kéo nút thắt để điều chỉnh độ rộng vừa vặn.",
      "Người cầu tài thường đeo tay trái – tay “nhận” năng lượng tốt lành.",
      "Thỉnh thoảng lau túi phúc bằng khăn mềm để giữ sắc vàng sáng đẹp."
    ],
    notes: [
      "Tháo vòng khi tắm, bơi, rửa bát, tiếp xúc hóa chất để charm và dây bền màu.",
      "Không cho người khác mượn đeo – vòng gắn với lời nguyện của riêng mình.",
      "Tránh va đập mạnh làm trầy lớp mạ trên túi phúc.",
      "Khi dây cũ, có thể thay dây mới và giữ lại túi phúc để tiếp tục đeo."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng tay dây đỏ charm túi phúc"],
      ["Điểm nhấn", "Túi phúc mạ vàng khắc chữ Bình An, hạt vàng, chỉ ngũ sắc"],
      ["Hợp với", "Nam, nữ – đặc biệt người kinh doanh, buôn bán"],
      ["Dịp biếu tặng", "Đầu năm, khai trương, sinh nhật"]
    ]
  },
  {
    id: "la-bo-de-tai-loc-binh-an",
    name: "Lá Bồ Đề Tài Lộc Bình An",
    menu: "Lá bồ đề tài lộc bình an",
    group: "vat-pham",
    subMenu: true,
    tag: "Treo xe · Bình an",
    images: ["la-bo-de-tai-loc-binh-an-2.webp", "la-bo-de-tai-loc-binh-an-1.webp"],
    short:
      "Lá Bồ Đề sắc vàng thư pháp bốn chữ “Tài Lộc Bình An”, kèm tua rua vàng mềm mại. Treo xe, treo túi, treo bàn làm việc – vừa xinh vừa gửi gắm lời chúc lộc đầy, an yên.",
    highlights: [
      "Thư pháp “Tài Lộc Bình An” mềm mại",
      "Lá Bồ Đề hình trái tim – biểu tượng giác ngộ",
      "Tua rua vàng, móc treo tiện lợi",
      "Treo ô tô, xe máy, túi xách, balo"
    ],
    meaning: [
      "Lá Bồ Đề gắn với giây phút Đức Phật thành đạo dưới cội cây Bồ Đề, từ đó trở thành biểu tượng của trí tuệ, từ bi và an lạc. Chiếc lá hình trái tim còn được xem là biểu tượng của tấm lòng thiện lành, rộng mở.",
      "Bốn chữ “Tài Lộc Bình An” viết theo lối thư pháp là ước nguyện giản dị mà trọn vẹn của mỗi gia đình Việt: có của ăn của để, cả nhà khỏe mạnh, ra đường bình yên. Sắc vàng tượng trưng sự viên mãn, cát tường; tua rua vàng đung đưa như mang theo may mắn trên mỗi chặng đường."
    ],
    benefits: [
      { title: "Xuất hành bình an", text: "Treo trong xe như lời chúc thượng lộ bình an, đi đến nơi về đến chốn." },
      { title: "Cầu tài lộc", text: "Bốn chữ “Tài Lộc” nhắc mong ước công việc thuận lợi, làm ăn phát đạt." },
      { title: "Tâm an, trí sáng", text: "Hình ảnh lá Bồ Đề giúp lòng nhẹ nhàng, bình tĩnh trước mọi việc." },
      { title: "Trang trí xinh xắn", text: "Màu vàng tươi, tua rua mềm, làm điểm nhấn đẹp cho xe, túi, góc làm việc." }
    ],
    usage: [
      "Thỉnh về, có thể đặt lên bàn thờ Phật hoặc bàn thờ gia tiên thắp nén hương khấn nguyện.",
      "Treo ở gương chiếu hậu trong ô tô, móc xe máy hoặc khóa kéo túi xách, balo.",
      "Treo ở bàn làm việc, quầy thu ngân, cửa phòng để cầu tài lộc và bình an.",
      "Làm quà tặng kèm lời chúc cho người thân mua xe mới, đi xa, khai trương."
    ],
    notes: [
      "Treo nơi sạch sẽ, trang nghiêm; không treo trong nhà vệ sinh.",
      "Không treo che tầm nhìn khi lái xe; buộc chắc để không rơi khi xe chạy.",
      "Lau bằng khăn mềm, tránh hóa chất làm mờ chữ.",
      "Hạn chế để dưới nắng gắt quá lâu để giữ màu bền đẹp."
    ],
    specs: [
      ["Loại vật phẩm", "Lá Bồ Đề treo thư pháp Tài Lộc Bình An"],
      ["Điểm nhấn", "Lá vàng hình trái tim, tua rua vàng"],
      ["Nơi treo", "Ô tô, xe máy, túi xách, bàn làm việc"],
      ["Dịp biếu tặng", "Mua xe mới, đầu năm, khai trương, tân gia"]
    ]
  },
  {
    id: "vong-co-phat-ban-menh",
    name: "Vòng Cổ Phật Bản Mệnh",
    menu: "Vòng cổ phật bản mệnh",
    group: "vat-pham",
    subMenu: true,
    tag: "Mặt dây · Hộ mệnh",
    images: ["vong-co-phat-ban-menh-1.webp", "vong-co-phat-ban-menh-2.webp", "vong-co-phat-ban-menh-3.webp", "vong-co-phat-ban-menh-4.webp"],
    short:
      "Mặt dây chuyền hình lá Bồ Đề sắc vàng trong, khắc nổi tôn tượng Phật bản mệnh theo 12 con giáp, kèm dây chuỗi hạt. Mỗi tuổi một vị Phật hộ mệnh – đeo bên mình để được che chở, bình an.",
    highlights: [
      "8 vị Phật bản mệnh ứng với 12 con giáp",
      "Mặt lá Bồ Đề sắc vàng trong, khắc nổi tinh xảo",
      "Kèm dây chuỗi hạt, đeo cổ trang nhã",
      "Quà ý nghĩa cho người thân đúng tuổi"
    ],
    meaning: [
      "Theo quan niệm Phật giáo phương Đông, mỗi người sinh ra đều có một vị Phật hoặc Bồ Tát bản mệnh theo tuổi, luôn âm thầm gia hộ, che chở. Tám vị Phật bản mệnh ứng với 12 con giáp: Tý – Thiên Thủ Thiên Nhãn Quan Âm; Sửu, Dần – Hư Không Tạng Bồ Tát; Mão – Văn Thù Bồ Tát; Thìn, Tỵ – Phổ Hiền Bồ Tát; Ngọ – Đại Thế Chí Bồ Tát; Mùi, Thân – Đại Nhật Như Lai; Dậu – Bất Động Minh Vương; Tuất, Hợi – A Di Đà Phật.",
      "Mặt dây chuyền khắc tôn tượng trên nền lá Bồ Đề – biểu tượng giác ngộ – với sắc vàng trong ấm áp. Đeo Phật bản mệnh trước ngực là luôn mang theo niềm tin và sự che chở của vị hộ mệnh: gặp nạn hóa lành, gặp khó có quý nhân, tâm luôn hướng thiện."
    ],
    benefits: [
      { title: "Hộ mệnh theo tuổi", text: "Mỗi con giáp có vị Phật bản mệnh riêng, đeo đúng tuổi để được gia hộ, che chở." },
      { title: "Bình an, gặp quý nhân", text: "Cầu đi đâu cũng thuận lợi, gặp người tốt giúp đỡ, việc khó hóa dễ." },
      { title: "Khai trí, vững tâm", text: "Nhiều vị bản mệnh tượng trưng trí tuệ, nghị lực – hợp người đi học, đi làm, kinh doanh." },
      { title: "Quà tặng đúng người", text: "Chọn đúng vị Phật theo tuổi người nhận – món quà đầy tâm ý cho cha mẹ, con cái, người yêu." }
    ],
    usage: [
      "Xác định con giáp theo năm sinh âm lịch, chọn đúng vị Phật bản mệnh của mình (có thể nhờ cửa hàng tư vấn).",
      "Thỉnh về, đặt lên bàn thờ Phật thắp hương khấn nguyện, hoặc mang lên chùa nhờ quý thầy chú nguyện.",
      "Đeo mặt Phật trước ngực, ngang tim; có thể cho vào trong áo hoặc để ngoài áo.",
      "Khi không đeo, đặt nơi cao ráo, sạch sẽ – tốt nhất trong hộp riêng hoặc trên bàn thờ."
    ],
    notes: [
      "Tháo ra khi tắm, khi ngủ, khi vào nơi ô uế hoặc khi gần gũi vợ chồng theo lệ dân gian.",
      "Không đeo mặt Phật thấp dưới thắt lưng hay treo ở chỗ không trang nghiêm.",
      "Tránh va đập mạnh, tránh rơi xuống nền cứng.",
      "Lau bằng khăn mềm, khô; không ngâm hóa chất tẩy rửa."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng cổ mặt Phật bản mệnh"],
      ["Mẫu", "8 vị Phật bản mệnh theo 12 con giáp"],
      ["Hợp với", "Nam, nữ, mọi tuổi (chọn theo con giáp)"],
      ["Dịp biếu tặng", "Sinh nhật, đầu năm, mừng thọ, tặng con cháu"]
    ]
  },
  {
    id: "vong-go-hoa-sen",
    name: "Vòng Gỗ Hoa Sen",
    menu: "Vòng gỗ hoa sen",
    group: "vat-pham",
    subMenu: true,
    tag: "Vòng gỗ · Thanh tịnh",
    images: ["vong-go-hoa-sen-1.webp", "vong-go-hoa-sen-2.webp", "vong-go-hoa-sen-3.webp", "vong-go-hoa-sen-4.webp"],
    short:
      "Chuỗi hạt gỗ bách vân đẹp, điểm đóa sen gỗ chạm khắc ở giữa – mộc mạc, ấm tay, thoang thoảng hương gỗ. Hoa sen thanh tịnh giữa bùn lầy, đeo để tâm an, sống hiền hòa. Nam nữ đều đeo đẹp.",
    highlights: [
      "Hạt gỗ bách vân tự nhiên, ấm tay",
      "Charm hoa sen gỗ chạm khắc tinh tế",
      "Mộc mạc, trang nhã – hợp cả nam và nữ",
      "Nhẹ, đeo cả ngày không vướng víu"
    ],
    meaning: [
      "Hoa sen mọc lên từ bùn mà không hôi tanh mùi bùn – trong nhà Phật, sen là biểu tượng của sự thanh tịnh, giác ngộ và tâm hồn vượt lên trên những bụi bặm đời thường. Đức Phật thường được tạc ngồi trên tòa sen, và người Việt yêu sen như yêu nét thanh cao, hiền hòa của chính dân tộc mình.",
      "Gỗ thuộc hành Mộc – hành của sự sinh sôi, phát triển và sức sống. Chuỗi hạt gỗ ôm lấy đóa sen giữa vòng như lời nhắc người đeo: dù cuộc sống có nhiều bộn bề, hãy giữ cho lòng mình trong sạch, nhẹ nhàng, an nhiên như hoa sen giữa đầm."
    ],
    benefits: [
      { title: "Tâm an, thanh tịnh", text: "Hình ảnh hoa sen giúp giữ lòng nhẹ nhàng, bớt sân si, sống chậm và an nhiên hơn." },
      { title: "Năng lượng hành Mộc", text: "Gỗ tự nhiên mang sinh khí, hợp người mệnh Mộc, mệnh Hỏa (Mộc sinh Hỏa)." },
      { title: "Hướng thiện mỗi ngày", text: "Đóa sen trên tay nhắc mình nói lời hiền, làm việc lành, giữ tâm trong sáng." },
      { title: "Phối đồ dễ dàng", text: "Sắc gỗ trầm ấm, kiểu dáng gọn – hợp đi làm, đi chùa, dạo phố." }
    ],
    usage: [
      "Thỉnh về, có thể đặt lên bàn thờ Phật thắp nén hương khấn nguyện trước khi đeo.",
      "Đeo ở cổ tay trái hoặc phải đều được, đóa sen hướng lên trên mu bàn tay.",
      "Thỉnh thoảng lần hạt, xoa nhẹ để hạt gỗ lên nước bóng đẹp theo thời gian.",
      "Khi không đeo, cất nơi khô ráo, sạch sẽ, tránh ẩm."
    ],
    notes: [
      "Gỗ tự nhiên kỵ nước – tháo vòng khi tắm, rửa tay, đi mưa, tập thể thao ra nhiều mồ hôi.",
      "Tránh nước hoa, kem dưỡng, hóa chất tiếp xúc trực tiếp với hạt gỗ.",
      "Không để dưới nắng gắt lâu ngày làm khô, nứt gỗ.",
      "Mỗi hạt gỗ có vân riêng, màu sắc có thể khác đôi chút so với ảnh."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng tay hạt gỗ charm hoa sen"],
      ["Chất liệu", "Hạt gỗ bách, hoa sen gỗ chạm khắc"],
      ["Hợp với", "Nam, nữ – đặc biệt mệnh Mộc, mệnh Hỏa"],
      ["Dịp biếu tặng", "Người thân, bạn bè, người tu tập, đi lễ chùa"]
    ]
  },
  {
    id: "vong-than-chu-sau-am-tiet",
    name: "Vòng Tay Thần Chú Sáu Âm Tiết",
    menu: "Vòng thần chú sáu âm tiết",
    group: "vat-pham",
    subMenu: true,
    tag: "Vòng tay · Thần chú",
    images: ["vong-than-chu-sau-am-tiet-1.webp", "vong-than-chu-sau-am-tiet-2.webp", "vong-than-chu-sau-am-tiet-3.webp", "vong-than-chu-sau-am-tiet-4.webp"],
    short:
      "Chuỗi hạt nhiều màu trong suốt khắc chữ Phạn mạ vàng của Lục Tự Đại Minh Chân Ngôn “Om Mani Padme Hum”. Chữ không phai, nhiều kích cỡ cho nam và nữ – đeo để tâm an, trí sáng, bình an hộ thân.",
    highlights: [
      "Khắc thần chú “Om Mani Padme Hum” mạ vàng",
      "Hạt nhiều màu trong suốt, chữ không phai",
      "Nhiều kích cỡ hạt: 8 ly, 12 ly, 14 ly",
      "Hợp cả nam và nữ, mọi mệnh"
    ],
    meaning: [
      "“Om Mani Padme Hum” (Án Ma Ni Bát Di Hồng) là Lục Tự Đại Minh Chân Ngôn – câu thần chú sáu âm tiết của Đức Quán Thế Âm Bồ Tát, biểu tượng của lòng từ bi vô lượng. Câu chú thường được dịch là “Ngọc quý trong hoa sen”, nhắc rằng trí tuệ và lòng từ luôn có sẵn trong tâm mỗi người, như viên ngọc nằm giữa đóa sen.",
      "Mỗi âm tiết được tin là giúp tịnh hóa một phiền não trong tâm. Chuỗi hạt khắc thần chú trên tay như một bánh xe kinh luôn chuyển động: mỗi lần chạm vào hạt là một lần thầm niệm, nhắc mình sống từ bi, bao dung và an nhiên. Những hạt nhiều màu còn tượng trưng cho ngũ hành hài hòa, nên vòng hợp với mọi mệnh."
    ],
    benefits: [
      { title: "Bình an hộ thân", text: "Thần chú của Bồ Tát Quán Thế Âm được tin là che chở người đeo, giúp tai qua nạn khỏi." },
      { title: "Tịnh tâm, giảm lo âu", text: "Lần hạt, thầm niệm chú giúp tâm lắng lại, bớt căng thẳng, ngủ ngon hơn." },
      { title: "Khai mở từ bi, trí tuệ", text: "Nhắc người đeo sống bao dung, nhẹ nhàng, sáng suốt trước mọi việc." },
      { title: "Hài hòa ngũ hành", text: "Hạt nhiều màu đủ sắc, hợp mọi mệnh mà không cần kén chọn." }
    ],
    usage: [
      "Chọn kích cỡ phù hợp: hạt nhỏ 8 ly hợp nữ, 12 ly hợp nam, 14 ly cho người thích bản to.",
      "Thỉnh về, đặt lên bàn thờ Phật thắp hương, thầm niệm “Om Mani Padme Hum” rồi đeo.",
      "Đeo tay trái để “nhận” năng lượng an lành; lúc rảnh lần từng hạt và niệm chú.",
      "Khi không đeo, cất nơi cao ráo, sạch sẽ, tốt nhất trong hộp riêng."
    ],
    notes: [
      "Vật phẩm khắc thần chú – giữ sạch sẽ, tháo ra khi vào nơi ô uế.",
      "Tháo vòng khi tắm, bơi, làm việc nặng để dây chun bền và hạt không va đập.",
      "Không cho người khác mượn đeo – vòng gắn với năng lượng và lời nguyện của riêng mình.",
      "Nếu dây đứt, gom đủ hạt và xâu lại, không để hạt rơi vãi nơi không sạch."
    ],
    specs: [
      ["Loại vật phẩm", "Vòng tay hạt khắc thần chú Om Mani Padme Hum"],
      ["Kích cỡ hạt", "8 ly (nữ), 12 ly (nam), 14 ly"],
      ["Hợp với", "Nam, nữ, mọi mệnh"],
      ["Dịp biếu tặng", "Người thân, người tu tập, đầu năm, sinh nhật"]
    ]
  }
];

const GROUPS = [
  { id: "vat-pham", label: "Vật phẩm" },
  { id: "xong-nha", label: "Xông nhà" }
];
