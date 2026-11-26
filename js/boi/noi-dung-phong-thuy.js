/* =========================================================
   NỘI DUNG PHONG THỦY & TÂM LINH (bổ sung cho phần luận giải)
   - yNghiaNapAm[tên nạp âm]: hình tượng của mệnh, hiện ở phần thông tin năm sinh
   - phongThuy[hành][chủ đề]: lời khuyên bài trí, hướng hợp mệnh – mỗi ô 2 biến thể
     (chỉ nói về hướng, cách bài trí, nếp nhà; màu sắc & đá đã nằm ở ketLuan)
   - loiNhan[chủ đề]: câu người xưa / lời Phật dạy kèm suy ngẫm – mỗi chủ đề 5 biến thể
   Hướng theo ngũ hành phương vị: Kim – Tây, Tây Bắc · Mộc – Đông, Đông Nam ·
   Thủy – Bắc · Hỏa – Nam · Thổ – Đông Bắc, Tây Nam, trung cung.
   ========================================================= */
var NOI_DUNG_PHONG_THUY = {
  yNghiaNapAm: {
    "Hải Trung Kim": "Hải Trung Kim là vàng trong lòng biển – quý giá nhưng ẩn mình, cần thời gian và cơ duyên để tỏa sáng.",
    "Lư Trung Hỏa": "Lư Trung Hỏa là lửa trong lò – ngọn lửa được nuôi giữ bền bỉ, ấm áp và có sức rèn luyện mọi thứ.",
    "Đại Lâm Mộc": "Đại Lâm Mộc là cây trong rừng lớn – vững vàng giữa tập thể, che chở và nâng đỡ những người xung quanh.",
    "Lộ Bàng Thổ": "Lộ Bàng Thổ là đất ven đường – rộng rãi, bao dung, âm thầm làm nền cho bao bước chân đi qua.",
    "Kiếm Phong Kim": "Kiếm Phong Kim là vàng nơi mũi kiếm – sắc bén, quyết đoán và mang khí chất mạnh mẽ.",
    "Sơn Đầu Hỏa": "Sơn Đầu Hỏa là lửa trên đỉnh núi – sáng rực giữa đất trời, tỏa ấm và soi đường cho người khác.",
    "Giản Hạ Thủy": "Giản Hạ Thủy là nước dưới khe suối – trong trẻo, mát lành và bền bỉ chảy mãi không ngừng.",
    "Thành Đầu Thổ": "Thành Đầu Thổ là đất trên tường thành – vững chãi, đáng tin, là chỗ dựa che chở cho nhiều người.",
    "Bạch Lạp Kim": "Bạch Lạp Kim là vàng trong nến trắng – tinh khiết, sáng trong, càng được tôi luyện càng quý.",
    "Dương Liễu Mộc": "Dương Liễu Mộc là cây dương liễu – mềm mại, uyển chuyển mà vẫn bền bỉ trước gió mưa.",
    "Tuyền Trung Thủy": "Tuyền Trung Thủy là nước giữa dòng suối – tươi mát, dồi dào, nuôi dưỡng mọi thứ quanh mình.",
    "Ốc Thượng Thổ": "Ốc Thượng Thổ là đất trên mái nhà – che mưa chắn nắng, mang lại sự an toàn cho tổ ấm.",
    "Tích Lịch Hỏa": "Tích Lịch Hỏa là lửa sấm sét – mạnh mẽ, bừng sáng, mang năng lượng khai mở và đổi mới.",
    "Tùng Bách Mộc": "Tùng Bách Mộc là cây tùng cây bách – hiên ngang, trường tồn, giữ vững khí tiết qua bốn mùa.",
    "Trường Lưu Thủy": "Trường Lưu Thủy là dòng nước chảy dài – bền bỉ, rộng lượng, đi xa mà không bao giờ cạn.",
    "Sa Trung Kim": "Sa Trung Kim là vàng trong cát – giá trị thật nằm bên trong, chờ được sàng lọc để tỏa sáng.",
    "Sơn Hạ Hỏa": "Sơn Hạ Hỏa là lửa dưới chân núi – ấm áp, gần gũi, âm thầm sưởi ấm những người bên cạnh.",
    "Bình Địa Mộc": "Bình Địa Mộc là cây nơi đồng bằng – mộc mạc, dễ gần, sinh sôi và mang lại bóng mát cho đời.",
    "Bích Thượng Thổ": "Bích Thượng Thổ là đất trên vách tường – kiên cố, nề nếp, giữ gìn sự bình yên cho ngôi nhà.",
    "Kim Bạch Kim": "Kim Bạch Kim là vàng pha bạc – thanh nhã, sáng giá, mang vẻ đẹp tinh tế và cao quý.",
    "Phú Đăng Hỏa": "Phú Đăng Hỏa là lửa ngọn đèn – nhỏ mà bền, soi sáng trong đêm và mang lại sự ấm cúng.",
    "Thiên Hà Thủy": "Thiên Hà Thủy là nước trên trời – như cơn mưa tưới mát muôn loài, mang lại sinh khí và sự tươi mới.",
    "Đại Trạch Thổ": "Đại Trạch Thổ là đất đầm lớn – rộng rãi, màu mỡ, bao dung và nuôi dưỡng vạn vật.",
    "Thoa Xuyến Kim": "Thoa Xuyến Kim là vàng làm trang sức – đẹp đẽ, duyên dáng, được nâng niu và trân quý.",
    "Tang Đố Mộc": "Tang Đố Mộc là cây dâu tằm – cần mẫn, hữu ích, lặng lẽ làm nên những điều quý giá.",
    "Đại Khê Thủy": "Đại Khê Thủy là nước khe lớn – mạnh mẽ, tràn đầy sức sống, luôn tìm được lối đi riêng.",
    "Sa Trung Thổ": "Sa Trung Thổ là đất pha cát – linh hoạt, dễ thích nghi, ẩn chứa nhiều tiềm năng chờ khai phá.",
    "Thiên Thượng Hỏa": "Thiên Thượng Hỏa là lửa trên trời – như ánh mặt trời rực rỡ, chính trực, mang ánh sáng đến khắp nơi.",
    "Thạch Lựu Mộc": "Thạch Lựu Mộc là cây thạch lựu – cứng cáp, sai quả, tượng trưng cho sự sung túc và con cháu đầy đàn.",
    "Đại Hải Thủy": "Đại Hải Thủy là nước biển lớn – bao la, sâu rộng, có sức chứa và tầm nhìn rộng mở."
  },

  phongThuy: {
    Kim: {
      taiLoc: [
        "Theo ngũ hành phương vị, hướng Tây và Tây Bắc thuộc Kim, là nơi khí tài của bạn dễ tụ lại; bạn có thể đặt két tiền, ngăn kéo giữ tiền hoặc một vật phẩm chiêu tài ở góc này. Giữ lối cửa chính sạch sẽ, sáng sủa cũng là cách để “minh đường” rộng mở, tài khí dễ vào nhà.",
        "Người mệnh Kim nên giữ góc Tây Bắc trong nhà hoặc nơi làm việc gọn gàng, tránh để đồ cũ hỏng chất đống, bởi nơi khí bị tắc thì lộc khó lưu thông. Mỗi dịp mùng một, ngày rằm, thắp nén hương trên bàn thờ Thần Tài – Thổ Địa với lòng thành cũng là nếp xưa giúp tâm vững, việc làm ăn thêm thuận."
      ],
      tinhDuyen: [
        "Trong phong thủy, góc Tây Nam thường được xem là cung tình duyên; với mệnh Kim, đặt ở đây một đôi vật phẩm sóng đôi bằng gốm hoặc kim loại sáng màu là gợi ý mang ý nghĩa gắn kết. Phòng ngủ nên thoáng đãng, tránh để gương soi thẳng vào giường để giấc ngủ của hai người được yên ổn.",
        "Bạn có thể chọn hướng Tây hoặc Tây Bắc cho những buổi hẹn hò, trò chuyện quan trọng, nơi khí Kim của bạn được nâng đỡ, lời nói thêm phần chân thành, mạch lạc. Một bình hoa tươi trong phòng khách cũng giúp không gian dịu dàng, dễ mở lòng hơn."
      ],
      suNghiep: [
        "Khi kê bàn làm việc, bạn nên chọn thế “lưng tựa núi” – phía sau là tường vững, trước mặt thoáng – và nếu được thì ngồi quay về hướng Tây hoặc Tây Bắc hợp mệnh Kim. Bàn làm việc gọn gàng, giấy tờ ngăn nắp cũng giúp đầu óc sáng suốt, quyết định dứt khoát hơn.",
        "Góc Bắc của văn phòng thường được xem là cung sự nghiệp; giữ nơi này sạch sẽ, đủ ánh sáng sẽ giúp vận công danh hanh thông. Người mệnh Kim có thể đặt trên bàn một vật nhỏ bằng kim loại sáng để nhắc mình giữ vững nguyên tắc và mục tiêu."
      ],
      sucKhoe: [
        "Phòng ngủ của người mệnh Kim nên đón gió từ hướng Tây hoặc Tây Bắc, giữ cửa sổ mở vào buổi sáng để không khí luôn trong lành. Đầu giường nên tựa vào tường chắc chắn, tránh kê ngay dưới xà ngang hay đối diện cửa ra vào để giấc ngủ sâu và yên.",
        "Theo quan niệm xưa, nhà cửa thông thoáng thì người an khang; bạn có thể định kỳ dọn dẹp, mở cửa đón nắng và xông nhà bằng thảo mộc để xua đi khí ẩm nặng nề. Một chậu cây lá tròn đặt góc Tây phòng khách vừa làm dịu mắt vừa giữ cho không gian cân bằng."
      ],
      giaDao: [
        "Bàn thờ gia tiên là nơi giữ phúc khí của cả nhà; giữ bàn thờ sạch sẽ, hương khói đều đặn vào ngày rằm, mùng một là cách người mệnh Kim gìn giữ nếp nhà. Phòng khách nên có điểm sáng ở hướng Tây hoặc Tây Bắc, nơi cả nhà quây quần chuyện trò mỗi tối.",
        "Trung tâm ngôi nhà thường được xem là nơi hội tụ khí của gia đình, vì vậy nên để khoảng này thoáng đãng, không chất đồ nặng nề. Treo một bức ảnh gia đình vui vẻ ở phòng khách là cách giản dị để nhắc mọi người về sợi dây gắn kết."
      ]
    },
    Mộc: {
      taiLoc: [
        "Theo ngũ hành phương vị, hướng Đông và Đông Nam thuộc Mộc; góc Đông Nam còn được xem là cung tài lộc, rất hợp để bạn đặt một chậu cây xanh tươi tốt hoặc vật phẩm chiêu tài. Cây càng xanh, lá càng mượt thì càng tượng trưng cho tài vận sinh sôi, nên nhớ chăm tưới đều đặn.",
        "Người mệnh Mộc nên giữ lối vào nhà thoáng đãng, có thể đặt đôi chậu cây hai bên cửa như lời chào đón vượng khí. Mỗi dịp mùng một, ngày rằm, thắp nén hương trên bàn thờ Thần Tài – Thổ Địa với lòng thành cũng là nếp xưa giúp tâm vững, việc làm ăn thêm thuận."
      ],
      tinhDuyen: [
        "Góc Tây Nam thường được xem là cung tình duyên; với mệnh Mộc, một bình hoa tươi hoặc đôi cây nhỏ đặt ở đây mang ý nghĩa tình cảm luôn được vun tưới. Hãy thay nước, tỉa lá héo thường xuyên, như cách bạn chăm chút cho mối quan hệ mỗi ngày.",
        "Bạn có thể chọn những nơi có cây xanh, hướng Đông đón nắng sớm cho những buổi hẹn hò, nơi khí Mộc của bạn tươi mới và dễ mở lòng. Phòng ngủ nên gọn gàng, tránh để đồ đạc dưới gầm giường để năng lượng tình cảm được lưu thông nhẹ nhàng."
      ],
      suNghiep: [
        "Khi kê bàn làm việc, bạn nên chọn thế “lưng tựa núi” – phía sau là tường vững, trước mặt thoáng – và nếu được thì ngồi quay về hướng Đông hoặc Đông Nam hợp mệnh Mộc. Một chậu cây nhỏ như kim tiền, trầu bà trên bàn giúp không gian làm việc thêm sinh khí.",
        "Góc Bắc của văn phòng thường được xem là cung sự nghiệp, mà Thủy ở phương Bắc lại sinh Mộc, nên giữ nơi này sạch sẽ, thoáng đãng sẽ nâng đỡ vận công danh của bạn. Bày một kệ sách gọn gàng cũng là cách nuôi dưỡng trí tuệ, đúng với tinh thần vươn lên của hành Mộc."
      ],
      sucKhoe: [
        "Phòng ngủ của người mệnh Mộc nên đón nắng sớm từ hướng Đông, mở cửa sổ mỗi sáng để sinh khí tràn vào. Đầu giường nên tựa vào tường chắc chắn, tránh kê đối diện cửa ra vào hay gương soi để giấc ngủ được trọn vẹn.",
        "Theo quan niệm xưa, nhà có cây xanh, có gió lành thì người khỏe; bạn có thể bố trí vài chậu cây lọc khí ở phòng khách và ban công hướng Đông. Định kỳ xông nhà bằng thảo mộc cũng giúp xua tan khí ẩm, mang lại cảm giác thư thái cho cả nhà."
      ],
      giaDao: [
        "Bàn thờ gia tiên là nơi giữ phúc khí của cả nhà; giữ bàn thờ sạch sẽ, hương khói đều đặn vào ngày rằm, mùng một là cách người mệnh Mộc gìn giữ nếp nhà. Phòng khách hướng Đông hoặc có nhiều cây xanh sẽ là nơi cả nhà thích quây quần mỗi tối.",
        "Trung tâm ngôi nhà thường được xem là nơi hội tụ khí của gia đình, vì vậy nên để khoảng này thoáng đãng, sáng sủa. Cùng người thân trồng và chăm một chậu cây chung là cách giản dị để vun đắp tình thân, đúng với tinh thần sinh sôi của hành Mộc."
      ]
    },
    Thủy: {
      taiLoc: [
        "Theo ngũ hành phương vị, hướng Bắc thuộc Thủy, là nơi tài khí của bạn dễ hội tụ; một bể cá nhỏ, thác nước mini hoặc vật phẩm chiêu tài đặt ở góc này mang ý nghĩa dòng tiền lưu thông. Nước nên luôn trong sạch, chảy nhẹ hướng vào trong nhà, tượng trưng cho tài lộc chảy về.",
        "Người mệnh Thủy nên giữ lối cửa chính sạch sẽ, không để vật cản chắn lối, để khí tài như dòng nước được tự do chảy vào. Mỗi dịp mùng một, ngày rằm, thắp nén hương trên bàn thờ Thần Tài – Thổ Địa với lòng thành cũng là nếp xưa giúp tâm vững, việc làm ăn thêm thuận."
      ],
      tinhDuyen: [
        "Góc Tây Nam thường được xem là cung tình duyên; với mệnh Thủy, một đôi vật phẩm sóng đôi hoặc bình hoa đặt ở đây mang ý nghĩa tình cảm êm đềm, bền lâu. Phòng ngủ nên có ánh sáng dịu, tránh để gương chiếu thẳng vào giường cho giấc ngủ của hai người được yên ổn.",
        "Bạn có thể chọn những nơi gần mặt nước, ven hồ hay quán có tiểu cảnh nước cho những buổi hẹn hò, nơi khí Thủy của bạn dịu dàng, lời nói thêm tinh tế. Giữ phòng ngủ gọn gàng, thoáng mát cũng giúp năng lượng tình cảm lưu chuyển nhẹ nhàng."
      ],
      suNghiep: [
        "Khi kê bàn làm việc, bạn nên chọn thế “lưng tựa núi” – phía sau là tường vững, trước mặt thoáng – và nếu được thì ngồi quay về hướng Bắc hợp mệnh Thủy. Góc Bắc cũng là cung sự nghiệp, nên một bàn làm việc ở đây được xem là rất thuận cho bạn.",
        "Giữ góc Bắc văn phòng sạch sẽ, đủ ánh sáng và gọn gàng sẽ giúp nâng đỡ vận công danh của người mệnh Thủy. Bàn làm việc nên thoáng, dây điện giấu kín, để dòng suy nghĩ của bạn luôn thông suốt như nước chảy."
      ],
      sucKhoe: [
        "Phòng ngủ của người mệnh Thủy nên mát mẻ, thông gió tốt, có thể chọn hướng Bắc để giấc ngủ yên tĩnh. Đầu giường nên tựa vào tường chắc chắn, tránh kê dưới xà ngang hay sát nhà vệ sinh để cơ thể được nghỉ ngơi trọn vẹn.",
        "Theo quan niệm xưa, nước sạch thì nhà an; bạn nên giữ bếp, nhà tắm khô ráo, vòi nước không rò rỉ để khí trong nhà luôn trong lành. Định kỳ mở cửa đón nắng và xông nhà bằng thảo mộc cũng giúp xua tan khí ẩm nặng nề."
      ],
      giaDao: [
        "Bàn thờ gia tiên là nơi giữ phúc khí của cả nhà; giữ bàn thờ sạch sẽ, nước cúng thay mới vào ngày rằm, mùng một là cách người mệnh Thủy gìn giữ nếp nhà. Phòng khách có một tiểu cảnh nước nhỏ hướng Bắc sẽ giúp không khí gia đình thêm êm dịu.",
        "Trung tâm ngôi nhà thường được xem là nơi hội tụ khí của gia đình, vì vậy nên để khoảng này thoáng đãng, không chất đồ nặng nề. Những bữa cơm chung với chén canh nóng, chuyện trò nhẹ nhàng chính là dòng nước âm thầm nuôi dưỡng tình thân."
      ]
    },
    Hỏa: {
      taiLoc: [
        "Theo ngũ hành phương vị, hướng Nam thuộc Hỏa, là nơi khí tài của bạn dễ bừng sáng; bạn có thể đặt đèn sáng, vật phẩm chiêu tài hoặc tranh mặt trời mọc ở góc này. Giữ lối cửa chính rộng rãi, đủ ánh sáng là cách để vượng khí và tài lộc dễ tìm đến.",
        "Người mệnh Hỏa nên giữ cho cửa hàng, nơi làm việc luôn sáng sủa, đèn không để hỏng, bởi ánh sáng tượng trưng cho sinh khí và sự hưng thịnh. Mỗi dịp mùng một, ngày rằm, thắp nén hương trên bàn thờ Thần Tài – Thổ Địa với lòng thành cũng là nếp xưa giúp tâm vững, việc làm ăn thêm thuận."
      ],
      tinhDuyen: [
        "Góc Tây Nam thường được xem là cung tình duyên; với mệnh Hỏa, một chiếc đèn ngủ ánh vàng ấm hoặc đôi nến thơm đặt ở đây mang ý nghĩa ngọn lửa yêu thương luôn được giữ ấm. Phòng ngủ nên gọn gàng, tránh để gương soi thẳng vào giường cho giấc ngủ yên ổn.",
        "Bạn có thể chọn hướng Nam, nơi nhiều ánh sáng cho những buổi hẹn hò, trò chuyện quan trọng, nơi khí Hỏa của bạn rạng rỡ, ấm áp nhất. Một bình hoa tươi trong phòng khách cũng giúp không gian thêm nồng ấm."
      ],
      suNghiep: [
        "Khi kê bàn làm việc, bạn nên chọn thế “lưng tựa núi” – phía sau là tường vững, trước mặt thoáng – và nếu được thì ngồi quay về hướng Nam hợp mệnh Hỏa. Ánh sáng trên bàn đầy đủ giúp tinh thần minh mẫn, ý tưởng sáng tạo dễ nảy sinh.",
        "Góc Bắc của văn phòng thường được xem là cung sự nghiệp; giữ nơi này sạch sẽ, thoáng đãng sẽ giúp vận công danh hanh thông. Người mệnh Hỏa có thể đặt trên bàn một chậu cây nhỏ, bởi Mộc sinh Hỏa, giúp nhiệt huyết của bạn luôn được tiếp sức."
      ],
      sucKhoe: [
        "Phòng ngủ của người mệnh Hỏa nên thoáng mát, rèm che nắng gắt buổi chiều để cơ thể không bị quá nhiệt khi nghỉ ngơi. Đầu giường nên tựa vào tường chắc chắn, tránh kê sát bếp hay đối diện cửa ra vào để giấc ngủ được sâu.",
        "Theo quan niệm xưa, âm dương cân bằng thì người an khang; người mệnh Hỏa nên điểm thêm cây xanh, tiểu cảnh nước nhỏ để làm dịu không gian. Định kỳ mở cửa đón gió và xông nhà bằng thảo mộc cũng giúp không khí trong nhà thêm trong lành."
      ],
      giaDao: [
        "Bàn thờ gia tiên là nơi giữ phúc khí của cả nhà; giữ bàn thờ sạch sẽ, đèn thờ luôn sáng, hương khói đều đặn vào ngày rằm, mùng một là cách người mệnh Hỏa gìn giữ nếp nhà. Gian bếp ấm cúng, đỏ lửa mỗi bữa cũng là biểu tượng của một gia đình sum vầy.",
        "Trung tâm ngôi nhà thường được xem là nơi hội tụ khí của gia đình, vì vậy nên để khoảng này thoáng đãng, đủ ánh sáng. Những buổi tối cả nhà quây quần dưới ánh đèn vàng ấm là cách giản dị giữ lửa cho tổ ấm."
      ]
    },
    Thổ: {
      taiLoc: [
        "Theo ngũ hành phương vị, hướng Đông Bắc và Tây Nam thuộc Thổ, là nơi khí tài của bạn dễ tích tụ; bạn có thể đặt két tiền, bình gốm hoặc vật phẩm chiêu tài ở những góc này. Đất vững thì của bền, nên giữ các góc này chắc chắn, gọn gàng, không để trống trải hay ẩm thấp.",
        "Người mệnh Thổ nên giữ lối cửa chính sạch sẽ, sáng sủa để “minh đường” rộng mở, tài khí dễ vào nhà. Mỗi dịp mùng một, ngày rằm, thắp nén hương trên bàn thờ Thần Tài – Thổ Địa với lòng thành cũng là nếp xưa giúp tâm vững, việc làm ăn thêm thuận."
      ],
      tinhDuyen: [
        "Góc Tây Nam vừa thuộc Thổ vừa được xem là cung tình duyên, nên đây là góc đặc biệt hợp với bạn; một đôi bình gốm hay đôi vật phẩm sóng đôi đặt ở đây mang ý nghĩa tình cảm vững bền. Phòng ngủ nên ấm cúng, tránh để gương soi thẳng vào giường cho giấc ngủ của hai người được yên ổn.",
        "Bạn có thể chọn những không gian mộc mạc, gần gũi như quán gốm, vườn cây cho những buổi hẹn hò, nơi khí Thổ của bạn được nâng đỡ, lòng chân thành dễ được cảm nhận. Giữ phòng ngủ gọn gàng, ga gối sạch sẽ cũng giúp tình cảm thêm êm ấm."
      ],
      suNghiep: [
        "Khi kê bàn làm việc, bạn nên chọn thế “lưng tựa núi” – phía sau là tường vững, trước mặt thoáng – và nếu được thì ngồi quay về hướng Đông Bắc hoặc Tây Nam hợp mệnh Thổ. Một vật phẩm bằng gốm sứ hay đá tự nhiên trên bàn giúp bạn thêm vững vàng trước áp lực.",
        "Góc Bắc của văn phòng thường được xem là cung sự nghiệp; giữ nơi này sạch sẽ, đủ ánh sáng sẽ giúp vận công danh hanh thông. Người mệnh Thổ nên giữ bàn làm việc ngăn nắp, tài liệu xếp gọn, để từng bước tiến của mình luôn chắc chắn."
      ],
      sucKhoe: [
        "Phòng ngủ của người mệnh Thổ nên khô ráo, ấm áp, có thể chọn hướng Đông Bắc hoặc Tây Nam để giấc ngủ yên ổn. Đầu giường nên tựa vào tường chắc chắn, tránh kê dưới xà ngang hay đối diện cửa ra vào để cơ thể được nghỉ ngơi trọn vẹn.",
        "Theo quan niệm xưa, nhà ráo thì người khỏe; bạn nên giữ nền nhà sạch, khô, tránh để góc nào ẩm mốc lâu ngày. Định kỳ mở cửa đón nắng và xông nhà bằng thảo mộc cũng giúp xua tan khí nặng, mang lại cảm giác thư thái."
      ],
      giaDao: [
        "Bàn thờ gia tiên là nơi giữ phúc khí của cả nhà; giữ bàn thờ sạch sẽ, hương khói đều đặn vào ngày rằm, mùng một là cách người mệnh Thổ gìn giữ nếp nhà. Trung cung của ngôi nhà thuộc Thổ, nên để khoảng giữa nhà thoáng đãng, vững chãi như nền móng của gia đình.",
        "Phòng khách là nơi cả nhà quây quần, vì vậy nên bày biện ấm cúng với bàn ghế gỗ, đồ gốm mộc mạc hợp mệnh Thổ. Giữ nếp ăn cơm chung, hỏi han nhau mỗi ngày chính là cách vun bồi nền tảng gia đạo bền lâu."
      ]
    }
  },

  loiNhan: {
    taiLoc: [
      "Người xưa dạy: “Có đức mặc sức mà ăn.” Tiền tài đến từ sức lực và cái tâm ngay thẳng thì mới bền, mới ấm lòng người giữ của.",
      "“Tích tiểu thành đại” – mỗi đồng tiền làm ra bằng sự chân chính, dành dụm bằng sự chừng mực, rồi sẽ thành nền móng vững vàng cho mai sau.",
      "Nhà Phật có câu: “Bố thí là gieo phước.” Biết sẻ chia một phần nhỏ những gì mình có, phúc lộc thường quay về theo những cách không ngờ.",
      "“Của bền tại người” – giữ được tài lộc không chỉ nhờ vận may, mà nhờ cách ta trân trọng, chi dùng và vun đắp nó mỗi ngày.",
      "“Phúc do tâm tạo” – khi lòng thanh thản, làm việc tận tâm, tài lộc tự khắc tìm đến như nước chảy về chỗ trũng."
    ],
    tinhDuyen: [
      "Người xưa nói: “Hữu duyên thiên lý năng tương ngộ.” Có duyên thì nghìn dặm vẫn gặp; điều quan trọng là khi gặp rồi, ta biết trân trọng và vun đắp.",
      "Nhà Phật dạy rằng yêu thương chân thật là mong người kia được an vui. Khi tình cảm bắt đầu từ sự thấu hiểu, mối duyên tự khắc thêm bền chặt.",
      "“Thuận vợ thuận chồng, tát biển Đông cũng cạn” – một lời nhường nhịn, một ánh nhìn cảm thông có sức mạnh lớn hơn mọi lời hứa hẹn.",
      "“Duyên do trời định, phận tại người tu” – trời cho cơ hội gặp gỡ, còn giữ được nhau hay không là ở tấm lòng và sự bao dung của mỗi người.",
      "“Tâm an thì tình an” – khi mỗi người tự nuôi dưỡng sự bình yên trong lòng, tình cảm trao đi cũng trở nên dịu dàng, ấm áp hơn."
    ],
    suNghiep: [
      "Người xưa dạy: “Có công mài sắt, có ngày nên kim.” Sự nghiệp bền vững luôn được dựng nên từ những bước nhỏ kiên trì mỗi ngày.",
      "“Thiên thời, địa lợi, nhân hòa” – thời cơ và vị trí là duyên, còn sự hòa hợp với mọi người xung quanh là điều ta có thể chủ động vun đắp.",
      "Nhà Phật nói về “chánh tinh tấn” – nỗ lực đúng hướng, không buông lơi mà cũng không nóng vội, chính là con đường đưa công việc đến thành tựu.",
      "“Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao” – những người đồng hành tốt chính là quý nhân lớn nhất trên đường công danh.",
      "“Mưu sự tại nhân, thành sự tại thiên” – hãy làm hết phần việc của mình bằng cả tấm lòng, rồi bình thản đón nhận kết quả đến đúng lúc."
    ],
    sucKhoe: [
      "Người xưa nói: “Tâm an vạn sự an.” Một tâm hồn thư thái là liều thuốc quý, giúp cơ thể tự tìm lại sự cân bằng vốn có.",
      "Nhà Phật dạy về chánh niệm: ăn biết mình đang ăn, thở biết mình đang thở. Sống chậm lại một chút, cơ thể sẽ đáp lại bằng sự khỏe khoắn.",
      "“Sức khỏe là vàng” – mọi dự định, mọi niềm vui đều cần một thân thể khỏe mạnh làm điểm tựa, nên chăm sóc bản thân cũng là một cách tu tập.",
      "“Ăn có giờ, ngủ có giấc” – nếp sinh hoạt điều độ mà ông bà dặn dò từ xưa vẫn là bí quyết giản dị nhất để giữ gìn thân tâm.",
      "“Thân an nhờ tâm tịnh” – mỗi ngày dành vài phút ngồi yên, hít thở sâu, lắng nghe chính mình là cách nuôi dưỡng sinh khí từ bên trong."
    ],
    giaDao: [
      "Người xưa dạy: “Gia hòa vạn sự hưng.” Nhà có hòa khí thì mọi việc đều hanh thông, phúc lộc tự tìm về.",
      "“Uống nước nhớ nguồn” – nén hương dâng lên tổ tiên mỗi ngày rằm, mùng một là sợi dây nối các thế hệ, giữ cho nếp nhà luôn ấm áp.",
      "Nhà Phật dạy rằng hiếu thảo với cha mẹ là phước báu lớn. Một lời hỏi han, một bữa cơm chung cũng là cách gieo phúc cho cả gia đình.",
      "“Một điều nhịn, chín điều lành” – trong gia đình, sự nhường nhịn không phải là thua thiệt, mà là cách giữ cho tổ ấm luôn yên vui.",
      "“Lá lành đùm lá rách” – khi người thân biết nâng đỡ nhau lúc khó khăn, gia đạo sẽ vững như cây có cội, như sông có nguồn."
    ]
  }
};

if (typeof module !== "undefined") module.exports = NOI_DUNG_PHONG_THUY;
