/* =========================================================
   NỘI DUNG LUẬN GIẢI THEO CON GIÁP
   - gioiThieu[con giáp]: 1 câu ngắn hiện ở phần thông tin năm sinh
   - nhanDinh[con giáp][chủ đề]: phần 2 của kết quả, mỗi ô 3 biến thể
   Chủ đề: taiLoc, tinhDuyen, suNghiep, sucKhoe, giaDao
   ========================================================= */
var NOI_DUNG_CON_GIAP = {
  gioiThieu: {
    "Tý": "Tuổi Tý thường lanh lợi, nhạy bén và giỏi xoay xở, luôn biết cách tìm ra cơ hội trong mọi hoàn cảnh.",
    "Sửu": "Tuổi Sửu thường chăm chỉ, bền bỉ và đáng tin cậy, làm việc gì cũng chắc chắn đến nơi đến chốn.",
    "Dần": "Tuổi Dần thường mạnh mẽ, can đảm và giàu khí chất, dám đương đầu với thử thách để bảo vệ điều mình tin.",
    "Mão": "Tuổi Mão thường hiền hòa, tinh tế và khéo léo, được nhiều người quý mến nhờ cách cư xử nhã nhặn.",
    "Thìn": "Tuổi Thìn thường tự tin, có hoài bão lớn và tràn đầy năng lượng, dễ trở thành tâm điểm của tập thể.",
    "Tỵ": "Tuổi Tỵ thường sâu sắc, điềm tĩnh và trí tuệ, suy nghĩ thấu đáo trước khi hành động.",
    "Ngọ": "Tuổi Ngọ thường phóng khoáng, nhiệt tình và yêu tự do, luôn muốn khám phá những chân trời mới.",
    "Mùi": "Tuổi Mùi thường hiền lành, giàu lòng trắc ẩn và yêu cái đẹp, mang đến cảm giác dễ chịu cho người xung quanh.",
    "Thân": "Tuổi Thân thường thông minh, hoạt bát và linh hoạt, giỏi tìm ra cách giải quyết sáng tạo cho mọi vấn đề.",
    "Dậu": "Tuổi Dậu thường chăm chỉ, chu đáo và thẳng thắn, coi trọng sự ngăn nắp và đúng giờ.",
    "Tuất": "Tuổi Tuất thường trung thành, chính trực và tận tâm, luôn sẵn lòng giúp đỡ người mình yêu quý.",
    "Hợi": "Tuổi Hợi thường hiền hậu, rộng lượng và lạc quan, sống chân thành nên dễ gặp được người tốt."
  },

  nhanDinh: {
    "Tý": {
      taiLoc: [
        "Tuổi Tý vốn nhanh nhạy với những biến động xung quanh, nên bạn có xu hướng nắm bắt cơ hội kiếm tiền khá sớm, nhất là khi biết lắng nghe thông tin từ nhiều nguồn.",
        "Với tính cách tiết kiệm và biết tích trữ, người tuổi Tý thường xây dựng được khoản dự phòng vững vàng, giúp bạn tự tin hơn trước những kế hoạch lớn.",
        "Sự khéo léo trong tính toán giúp tuổi Tý thường tìm ra những cách sinh lời nhỏ mà đều đặn; bạn nên cân nhắc ưu tiên những kênh mình thực sự hiểu rõ."
      ],
      tinhDuyen: [
        "Tuổi Tý thường duyên dáng và có khiếu hài hước, dễ khiến người khác cảm thấy vui vẻ, thoải mái khi ở bên bạn.",
        "Người tuổi Tý có xu hướng quan tâm chu đáo đến người mình thương, ghi nhớ cả những chi tiết nhỏ khiến đối phương cảm động.",
        "Trong tình cảm, tuổi Tý thường cần cảm giác an toàn và sự tin tưởng; khi hai bên cởi mở chia sẻ, mối quan hệ có xu hướng ngày càng khăng khít."
      ],
      suNghiep: [
        "Tuổi Tý thường giỏi quan sát và thích ứng nhanh, nên dễ tìm ra hướng đi phù hợp ngay cả khi môi trường làm việc thay đổi.",
        "Sự tháo vát của người tuổi Tý giúp bạn xử lý nhiều việc cùng lúc, một lợi thế ở những vị trí cần sự linh hoạt và nhạy bén.",
        "Người tuổi Tý có xu hướng xây dựng mạng lưới quan hệ rộng, và chính những kết nối ấy thường mở ra cơ hội thăng tiến cho bạn."
      ],
      sucKhoe: [
        "Tuổi Tý thường năng động và ít khi chịu ngồi yên, vì vậy bạn nên cân nhắc dành ra những khoảng nghỉ thật sự để cơ thể được hồi phục.",
        "Người tuổi Tý có xu hướng suy nghĩ nhanh và nhiều, nên một thói quen thư giãn trước giờ ngủ như đọc sách hay nghe nhạc nhẹ sẽ rất hữu ích.",
        "Với tính chăm chút, tuổi Tý thường để ý đến bữa ăn của cả nhà; dành sự quan tâm tương tự cho chính mình cũng là cách giữ gìn sức khỏe lâu dài."
      ],
      giaDao: [
        "Tuổi Tý thường gắn bó với gia đình và luôn muốn mọi người được đủ đầy, bạn hay chủ động lo toan những việc chung trong nhà.",
        "Người tuổi Tý có xu hướng giữ cho tổ ấm ngăn nắp, gọn gàng, tạo nên không gian sống dễ chịu cho cả nhà.",
        "Sự hoạt bát của tuổi Tý thường mang lại không khí vui tươi cho gia đình, giúp các thành viên thêm gần gũi nhau hơn."
      ]
    },
    "Sửu": {
      taiLoc: [
        "Tuổi Sửu thường kiếm tiền bằng sự chăm chỉ và bền bỉ, nên thành quả có xu hướng đến chậm mà chắc, ít khi bị hao hụt bất ngờ.",
        "Người tuổi Sửu có thói quen chi tiêu cẩn thận và lên kế hoạch rõ ràng, giúp tài chính của bạn thường ổn định qua từng năm.",
        "Với sự kiên trì vốn có, tuổi Sửu thường gặt hái tốt từ những công việc dài hạn; bạn nên cân nhắc kiên định với hướng đi đã chọn thay vì chạy theo lời mời gọi làm giàu nhanh."
      ],
      tinhDuyen: [
        "Tuổi Sửu thường không giỏi nói lời ngọt ngào nhưng luôn thể hiện tình cảm bằng sự chăm lo thầm lặng và bền bỉ.",
        "Người tuổi Sửu có xu hướng chung thủy và nghiêm túc trong tình yêu, coi trọng sự ổn định hơn những rung động thoáng qua.",
        "Trong tình cảm, tuổi Sửu thường cần thời gian để mở lòng; khi đã tin tưởng, bạn là người bạn đời đáng tin cậy và tận tụy."
      ],
      suNghiep: [
        "Tuổi Sửu thường được đánh giá cao nhờ tác phong làm việc cẩn thận, đúng hẹn và có trách nhiệm đến cùng.",
        "Người tuổi Sửu có xu hướng thăng tiến vững chắc nhờ tích lũy chuyên môn sâu, trở thành người không thể thiếu trong tập thể.",
        "Sự nhẫn nại của tuổi Sửu giúp bạn vượt qua những giai đoạn khó khăn trong công việc mà không nản lòng."
      ],
      sucKhoe: [
        "Tuổi Sửu thường có sức bền tốt nhưng cũng hay làm việc quá sức, vì vậy bạn nên cân nhắc lắng nghe cơ thể và nghỉ ngơi khi cần.",
        "Người tuổi Sửu có xu hướng giữ nếp sinh hoạt đều đặn, một nền tảng tốt để duy trì sức khỏe ổn định lâu dài.",
        "Với tuổi Sửu, những hoạt động vận động nhẹ nhàng mà đều đặn như đi bộ buổi sáng thường mang lại hiệu quả hơn những buổi tập dồn dập."
      ],
      giaDao: [
        "Tuổi Sửu thường là người gánh vác việc nhà một cách thầm lặng, luôn đặt sự ổn định của gia đình lên hàng đầu.",
        "Người tuổi Sửu có xu hướng coi trọng truyền thống và nề nếp, giúp gia đình giữ được sự gắn kết qua nhiều thế hệ.",
        "Sự chân chất và đáng tin của tuổi Sửu khiến người thân luôn cảm thấy yên tâm khi có bạn bên cạnh."
      ]
    },
    "Dần": {
      taiLoc: [
        "Tuổi Dần thường dám nghĩ dám làm, nên tài lộc có xu hướng đến từ những quyết định mạnh dạn khi bạn đã chuẩn bị kỹ lưỡng.",
        "Người tuổi Dần có khí chất của người dẫn đầu, thường tìm được nguồn thu tốt khi tự chủ công việc hoặc đảm nhận vai trò quan trọng.",
        "Với sự tự tin vốn có, tuổi Dần thường không ngại thử thách mới; bạn nên cân nhắc giữ một khoản dự phòng để yên tâm theo đuổi những dự định lớn."
      ],
      tinhDuyen: [
        "Tuổi Dần thường yêu mãnh liệt và thẳng thắn, sẵn sàng bảo vệ người mình thương bằng tất cả sự chân thành.",
        "Người tuổi Dần có sức cuốn hút mạnh mẽ, dễ tạo ấn tượng ngay từ lần gặp đầu tiên nhờ phong thái tự tin.",
        "Trong tình cảm, tuổi Dần thường hợp với người biết lắng nghe và tôn trọng sự tự do; khi được thấu hiểu, bạn có xu hướng gắn bó rất sâu sắc."
      ],
      suNghiep: [
        "Tuổi Dần thường có tố chất lãnh đạo, dám đứng ra nhận trách nhiệm và truyền động lực cho những người xung quanh.",
        "Người tuổi Dần có xu hướng tỏa sáng trong môi trường có tính thử thách, nơi sự quyết đoán và lòng can đảm được ghi nhận.",
        "Sự nhiệt huyết của tuổi Dần giúp bạn khởi đầu nhiều dự án ấn tượng; kết hợp thêm sự kiên nhẫn sẽ giúp thành quả thêm trọn vẹn."
      ],
      sucKhoe: [
        "Tuổi Dần thường tràn đầy năng lượng và thích vận động, những môn thể thao ngoài trời rất hợp để bạn giải tỏa áp lực.",
        "Người tuổi Dần có xu hướng làm việc hết mình, vì vậy bạn nên cân nhắc cân bằng giữa những giai đoạn bứt tốc và thời gian thư giãn.",
        "Với tuổi Dần, giữ tâm trạng bình thản trước những việc không như ý là cách giúp tinh thần và cơ thể luôn khỏe khoắn."
      ],
      giaDao: [
        "Tuổi Dần thường là người che chở cho gia đình, luôn sẵn sàng đứng ra khi người thân cần giúp đỡ.",
        "Người tuổi Dần có xu hướng mang đến cho tổ ấm sự sôi nổi và những trải nghiệm mới, như những chuyến đi chơi cùng nhau.",
        "Sự hào sảng của tuổi Dần giúp các thành viên trong nhà cảm nhận được tình thương rõ ràng và ấm áp."
      ]
    },
    "Mão": {
      taiLoc: [
        "Tuổi Mão thường khéo léo trong giao tiếp, nên tài lộc có xu hướng đến từ các mối quan hệ tốt đẹp và sự tín nhiệm của mọi người.",
        "Người tuổi Mão có óc thẩm mỹ tinh tế, đôi khi chính sở thích về cái đẹp có thể mở ra cho bạn hướng kiếm thêm thu nhập.",
        "Với sự cẩn trọng vốn có, tuổi Mão thường tránh được những quyết định tài chính vội vàng; bạn nên cân nhắc tin vào cảm nhận của mình khi đã tìm hiểu kỹ."
      ],
      tinhDuyen: [
        "Tuổi Mão thường dịu dàng và lãng mạn, biết cách tạo nên những khoảnh khắc ngọt ngào giản dị cho người mình thương.",
        "Người tuổi Mão có xu hướng trân trọng sự hòa hợp, luôn cố gắng giữ cho mối quan hệ êm ấm và nhẹ nhàng.",
        "Trong tình cảm, tuổi Mão thường cần cảm giác được nâng niu; khi được quan tâm đúng cách, bạn sẽ đáp lại bằng tất cả sự chân thành."
      ],
      suNghiep: [
        "Tuổi Mão thường làm việc tỉ mỉ, chu đáo và có gu thẩm mỹ, phù hợp với những công việc cần sự tinh tế.",
        "Người tuổi Mão có xu hướng được đồng nghiệp quý mến nhờ cách cư xử mềm mỏng, giúp công việc chung diễn ra suôn sẻ.",
        "Sự khéo léo của tuổi Mão là lợi thế trong đàm phán và hợp tác, nơi bạn có thể tạo ra kết quả đôi bên cùng có lợi."
      ],
      sucKhoe: [
        "Tuổi Mão thường nhạy cảm với không gian xung quanh, nên một nơi ở thoáng đãng, yên tĩnh sẽ giúp bạn nghỉ ngơi trọn vẹn hơn.",
        "Người tuổi Mão có xu hướng dễ lo nghĩ, vì vậy dành thời gian cho sở thích nhẹ nhàng như cắm hoa, vẽ tranh là cách thư giãn rất hợp.",
        "Với tuổi Mão, duy trì giấc ngủ đều đặn và ăn uống thanh đạm thường giúp cơ thể nhẹ nhõm, tinh thần tươi tắn."
      ],
      giaDao: [
        "Tuổi Mão thường là người giữ hòa khí trong nhà, biết cách nói lời nhẹ nhàng để mọi người dễ cảm thông.",
        "Người tuổi Mão có xu hướng chăm chút cho không gian sống, khiến tổ ấm luôn gọn gàng và đầy thẩm mỹ.",
        "Sự hiếu thuận và tinh tế của tuổi Mão giúp bạn gắn kết các thế hệ trong gia đình một cách tự nhiên."
      ]
    },
    "Thìn": {
      taiLoc: [
        "Tuổi Thìn thường có tầm nhìn lớn và tham vọng rõ ràng, nên tài lộc có xu hướng đến khi bạn dám đặt mục tiêu cao và kiên trì theo đuổi.",
        "Người tuổi Thìn có sức hút tự nhiên, dễ thu hút cộng sự và cơ hội hợp tác mang lại nguồn thu đáng kể.",
        "Với sự tự tin vốn có, tuổi Thìn thường mạnh dạn trong các quyết định tiền bạc; bạn nên cân nhắc lắng nghe thêm góp ý của người tin cậy trước những khoản lớn."
      ],
      tinhDuyen: [
        "Tuổi Thìn thường nồng nhiệt và hào phóng trong tình yêu, luôn muốn dành cho người mình thương những điều tốt đẹp nhất.",
        "Người tuổi Thìn có xu hướng thu hút sự chú ý ở bất cứ đâu, nhưng lại trân trọng người hiểu được con người thật bên trong mình.",
        "Trong tình cảm, tuổi Thìn thường hợp với người biết đồng hành và chia sẻ hoài bão; khi cùng nhìn về một hướng, hai người có xu hướng rất gắn bó."
      ],
      suNghiep: [
        "Tuổi Thìn thường mang khí chất của người dẫn dắt, có khả năng truyền cảm hứng và quy tụ tập thể hướng tới mục tiêu chung.",
        "Người tuổi Thìn có xu hướng thành công ở những lĩnh vực cần tầm nhìn và sự táo bạo, nơi bạn được tự do thể hiện năng lực.",
        "Năng lượng dồi dào của tuổi Thìn giúp bạn theo đuổi nhiều dự định cùng lúc; tập trung vào điều quan trọng nhất sẽ giúp kết quả thêm nổi bật."
      ],
      sucKhoe: [
        "Tuổi Thìn thường có thể lực tốt và tinh thần mạnh mẽ, những hoạt động thể thao mang tính thử thách rất hợp với bạn.",
        "Người tuổi Thìn có xu hướng ôm đồm nhiều việc, vì vậy bạn nên cân nhắc chia sẻ bớt trách nhiệm để giữ cho mình sự thư thái.",
        "Với tuổi Thìn, những phút tĩnh tâm mỗi ngày giúp cân bằng nguồn năng lượng mạnh mẽ bên trong và giữ tinh thần sáng suốt."
      ],
      giaDao: [
        "Tuổi Thìn thường là niềm tự hào của gia đình, luôn nỗ lực để người thân có cuộc sống đủ đầy.",
        "Người tuổi Thìn có xu hướng hào phóng với người nhà, sẵn lòng hỗ trợ khi anh chị em hay cha mẹ cần.",
        "Sự nhiệt tình của tuổi Thìn giúp những dịp sum họp gia đình thêm rộn ràng và đáng nhớ."
      ]
    },
    "Tỵ": {
      taiLoc: [
        "Tuổi Tỵ thường suy tính kỹ lưỡng trước khi hành động, nên các quyết định tài chính của bạn có xu hướng chắc chắn và ít rủi ro.",
        "Người tuổi Tỵ có trực giác nhạy bén, đôi khi giúp bạn nhận ra giá trị của những cơ hội mà người khác chưa để ý.",
        "Với sự kín đáo vốn có, tuổi Tỵ thường tích lũy tài sản một cách lặng lẽ mà hiệu quả; bạn nên cân nhắc kiên trì với kế hoạch dài hạn đã đặt ra."
      ],
      tinhDuyen: [
        "Tuổi Tỵ thường có nét cuốn hút sâu lắng, khiến người khác muốn tìm hiểu và gần gũi bạn hơn.",
        "Người tuổi Tỵ có xu hướng yêu sâu sắc và chung thủy, coi trọng sự tin tưởng tuyệt đối trong mối quan hệ.",
        "Trong tình cảm, tuổi Tỵ thường cần không gian riêng để suy ngẫm; khi được tôn trọng điều đó, bạn sẽ mở lòng một cách trọn vẹn."
      ],
      suNghiep: [
        "Tuổi Tỵ thường có tư duy chiến lược và khả năng phân tích sắc sảo, phù hợp với những công việc cần sự suy xét kỹ càng.",
        "Người tuổi Tỵ có xu hướng làm việc độc lập hiệu quả, âm thầm tạo ra những kết quả khiến người khác bất ngờ.",
        "Sự điềm tĩnh của tuổi Tỵ giúp bạn giữ được cái đầu lạnh trong những tình huống căng thẳng, một phẩm chất quý ở vị trí quan trọng."
      ],
      sucKhoe: [
        "Tuổi Tỵ thường có lối sống chừng mực, và duy trì sự điều độ ấy là chìa khóa giúp bạn luôn khỏe mạnh.",
        "Người tuổi Tỵ có xu hướng giữ nhiều suy nghĩ trong lòng, vì vậy viết nhật ký hay trò chuyện với người tin cậy là cách giải tỏa nên cân nhắc.",
        "Với tuổi Tỵ, những bộ môn tĩnh như thiền, yoga hay đi bộ chậm rãi thường giúp cơ thể và tâm trí đạt được sự cân bằng."
      ],
      giaDao: [
        "Tuổi Tỵ thường quan tâm gia đình theo cách sâu lắng, luôn để ý và chăm lo những điều người thân thật sự cần.",
        "Người tuổi Tỵ có xu hướng là người cố vấn sáng suốt trong nhà, đưa ra lời khuyên điềm đạm khi gia đình cần quyết định việc lớn.",
        "Sự chu đáo của tuổi Tỵ giúp tổ ấm luôn được sắp đặt hợp lý, tạo cảm giác yên bình cho mọi người."
      ]
    },
    "Ngọ": {
      taiLoc: [
        "Tuổi Ngọ thường năng nổ và chịu khó xông pha, nên tài lộc có xu hướng đến từ những công việc cần di chuyển, giao lưu và mở rộng.",
        "Người tuổi Ngọ có tinh thần lạc quan, giúp bạn nhanh chóng đứng dậy và tìm hướng mới khi kế hoạch tài chính chưa như ý.",
        "Với tính cách phóng khoáng, tuổi Ngọ thường rộng rãi với bạn bè; bạn nên cân nhắc lập ngân sách rõ ràng để vừa vui vẻ vừa tích lũy được."
      ],
      tinhDuyen: [
        "Tuổi Ngọ thường yêu nhiệt thành và tự nhiên, mang đến cho người bên cạnh nhiều niềm vui và những chuyến phiêu lưu đáng nhớ.",
        "Người tuổi Ngọ có xu hướng thu hút người khác bằng sự cởi mở và năng lượng tích cực tỏa ra từ mình.",
        "Trong tình cảm, tuổi Ngọ thường trân trọng sự tự do và tin tưởng lẫn nhau; khi được thấu hiểu, bạn gắn bó rất chân thành."
      ],
      suNghiep: [
        "Tuổi Ngọ thường làm việc nhanh nhẹn và đầy nhiệt huyết, phù hợp với môi trường năng động, nhiều thử thách mới.",
        "Người tuổi Ngọ có xu hướng giỏi giao tiếp và thuyết phục, một lợi thế lớn trong các công việc liên quan đến con người.",
        "Tinh thần cầu tiến của tuổi Ngọ giúp bạn không ngừng học hỏi; giữ sự kiên định với mục tiêu sẽ giúp bạn tiến xa hơn nữa."
      ],
      sucKhoe: [
        "Tuổi Ngọ thường yêu thích vận động, và những môn như chạy bộ, đạp xe hay bơi lội rất hợp để bạn giữ dáng và giải tỏa năng lượng.",
        "Người tuổi Ngọ có xu hướng bận rộn với nhiều kế hoạch, vì vậy bạn nên cân nhắc dành ra những ngày nghỉ trọn vẹn để nạp lại sức.",
        "Với tuổi Ngọ, ăn uống đúng bữa dù lịch trình dày đặc là thói quen nhỏ mà mang lại lợi ích lớn cho sức khỏe."
      ],
      giaDao: [
        "Tuổi Ngọ thường mang lại không khí vui tươi cho gia đình, luôn có những ý tưởng thú vị cho các dịp sum vầy.",
        "Người tuổi Ngọ có xu hướng thương gia đình theo cách phóng khoáng, cho người thân sự tự do và tin tưởng.",
        "Dù hay bận rộn bên ngoài, tuổi Ngọ thường dành những khoảnh khắc ý nghĩa để trở về quây quần bên người thân."
      ]
    },
    "Mùi": {
      taiLoc: [
        "Tuổi Mùi thường hiền hòa và được nhiều người yêu mến, nên tài lộc có xu hướng đến từ sự giúp đỡ của quý nhân và các mối quan hệ tốt.",
        "Người tuổi Mùi có năng khiếu nghệ thuật và óc sáng tạo, đôi khi có thể biến đam mê thành nguồn thu nhập ổn định.",
        "Với tấm lòng rộng rãi, tuổi Mùi thường sẵn lòng chia sẻ với người khác; bạn nên cân nhắc cân đối giữa giúp đỡ và giữ lại phần tích lũy cho mình."
      ],
      tinhDuyen: [
        "Tuổi Mùi thường dịu dàng, chu đáo và giàu cảm xúc, luôn chăm sóc người mình thương bằng cả trái tim.",
        "Người tuổi Mùi có xu hướng tìm kiếm sự bình yên trong tình yêu, trân trọng những khoảnh khắc giản dị bên nhau.",
        "Trong tình cảm, tuổi Mùi thường cần được lắng nghe và động viên; khi cảm thấy an toàn, bạn sẽ yêu thương rất trọn vẹn."
      ],
      suNghiep: [
        "Tuổi Mùi thường làm việc tận tâm và có óc thẩm mỹ, phù hợp với những công việc cần sự sáng tạo và tỉ mỉ.",
        "Người tuổi Mùi có xu hướng hòa đồng và hợp tác tốt, giúp tập thể làm việc trong không khí dễ chịu.",
        "Sự kiên nhẫn của tuổi Mùi giúp bạn hoàn thành tốt những công việc đòi hỏi sự cẩn thận; tự tin thể hiện ý kiến sẽ giúp bạn được ghi nhận nhiều hơn."
      ],
      sucKhoe: [
        "Tuổi Mùi thường nhạy cảm về cảm xúc, nên giữ tâm trạng vui vẻ, gần gũi những người tích cực là cách chăm sóc bản thân rất hợp.",
        "Người tuổi Mùi có xu hướng thích sự yên tĩnh, vì vậy những buổi dạo bộ nơi thiên nhiên hay làm vườn giúp bạn thư thái hơn.",
        "Với tuổi Mùi, duy trì bữa ăn ấm nóng, đủ chất và ngủ đủ giấc thường giúp cơ thể luôn dồi dào sinh khí."
      ],
      giaDao: [
        "Tuổi Mùi thường là người giàu tình thương trong gia đình, luôn chăm sóc từng thành viên một cách tận tình.",
        "Người tuổi Mùi có xu hướng biến ngôi nhà thành nơi ấm cúng, đầy những chi tiết nhỏ xinh mang dấu ấn riêng.",
        "Sự hiền hậu của tuổi Mùi giúp gia đình giữ được không khí hòa thuận, ai cũng muốn trở về sau một ngày dài."
      ]
    },
    "Thân": {
      taiLoc: [
        "Tuổi Thân thường thông minh và nhanh trí, nên tài lộc có xu hướng đến từ những ý tưởng sáng tạo và cách làm mới mẻ.",
        "Người tuổi Thân có khả năng xoay chuyển tình thế linh hoạt, giúp bạn tìm ra hướng giải quyết khi tài chính gặp khúc mắc.",
        "Với sự đa tài vốn có, tuổi Thân thường có nhiều nguồn thu khác nhau; bạn nên cân nhắc tập trung vào những hướng mang lại giá trị bền vững."
      ],
      tinhDuyen: [
        "Tuổi Thân thường vui vẻ, hóm hỉnh và biết cách làm người khác cười, khiến mối quan hệ luôn đầy sức sống.",
        "Người tuổi Thân có xu hướng thích những điều mới mẻ trong tình yêu, luôn biết cách tạo bất ngờ thú vị cho người mình thương.",
        "Trong tình cảm, tuổi Thân thường hợp với người có thể cùng trò chuyện và khám phá; khi tìm được sự đồng điệu, bạn sẽ gắn bó rất chân thành."
      ],
      suNghiep: [
        "Tuổi Thân thường học hỏi nhanh và giỏi giải quyết vấn đề, phù hợp với những công việc cần tư duy linh hoạt.",
        "Người tuổi Thân có xu hướng tỏa sáng trong môi trường sáng tạo, nơi những ý tưởng độc đáo của bạn được khuyến khích.",
        "Sự nhanh nhạy của tuổi Thân giúp bạn nắm bắt cơ hội sớm; kiên trì đến cùng với một mục tiêu sẽ giúp thành quả thêm vững chắc."
      ],
      sucKhoe: [
        "Tuổi Thân thường hiếu động và nhiều năng lượng, những môn thể thao vui nhộn, linh hoạt rất hợp để bạn duy trì vóc dáng.",
        "Người tuổi Thân có xu hướng làm nhiều việc cùng lúc, vì vậy bạn nên cân nhắc dành thời gian cho đầu óc được nghỉ ngơi thực sự.",
        "Với tuổi Thân, giữ thói quen đi ngủ đúng giờ và hạn chế dùng điện thoại trước khi ngủ giúp tinh thần sảng khoái mỗi sáng."
      ],
      giaDao: [
        "Tuổi Thân thường là người khuấy động không khí gia đình, mang đến tiếng cười trong những bữa cơm chung.",
        "Người tuổi Thân có xu hướng giỏi giải quyết những việc lặt vặt trong nhà, giúp mọi thứ vận hành trơn tru.",
        "Sự hoạt bát của tuổi Thân giúp gắn kết các thế hệ, từ ông bà đến con cháu đều thấy vui khi ở cạnh bạn."
      ]
    },
    "Dậu": {
      taiLoc: [
        "Tuổi Dậu thường chăm chỉ và có kế hoạch rõ ràng, nên tài lộc có xu hướng tăng đều nhờ sự cần mẫn mỗi ngày.",
        "Người tuổi Dậu có thói quen ghi chép, quản lý chi tiêu cẩn thận, giúp bạn luôn nắm rõ tình hình tài chính của mình.",
        "Với tính cầu toàn vốn có, tuổi Dậu thường xem xét kỹ trước mỗi khoản chi lớn; bạn nên cân nhắc tin vào sự chuẩn bị của mình khi cơ hội tốt đến."
      ],
      tinhDuyen: [
        "Tuổi Dậu thường thẳng thắn và chân thành, luôn nói rõ cảm xúc của mình để mối quan hệ được minh bạch.",
        "Người tuổi Dậu có xu hướng chăm chút cho người mình thương từ những điều nhỏ, thể hiện tình cảm qua sự chu đáo.",
        "Trong tình cảm, tuổi Dậu thường đặt kỳ vọng cao; khi biết linh hoạt và bao dung hơn một chút, mối quan hệ có xu hướng thêm êm ấm."
      ],
      suNghiep: [
        "Tuổi Dậu thường làm việc ngăn nắp, đúng giờ và chú ý chi tiết, phù hợp với những công việc đòi hỏi sự chính xác.",
        "Người tuổi Dậu có xu hướng được tin tưởng giao những nhiệm vụ quan trọng nhờ tác phong chuyên nghiệp.",
        "Sự cần cù của tuổi Dậu giúp bạn tích lũy kinh nghiệm vững chắc, từ đó mở ra con đường thăng tiến rõ ràng."
      ],
      sucKhoe: [
        "Tuổi Dậu thường có nếp sinh hoạt quy củ, và việc dậy sớm tập thể dục rất hợp với nhịp sống của bạn.",
        "Người tuổi Dậu có xu hướng đặt nhiều áp lực cho bản thân, vì vậy bạn nên cân nhắc cho phép mình nghỉ ngơi mà không áy náy.",
        "Với tuổi Dậu, một chế độ ăn uống cân bằng, nhiều rau xanh và trái cây thường giúp cơ thể nhẹ nhàng, tràn đầy sức sống."
      ],
      giaDao: [
        "Tuổi Dậu thường là người giữ cho nhà cửa ngăn nắp, mọi việc trong gia đình đều được sắp xếp đâu ra đấy.",
        "Người tuổi Dậu có xu hướng quan tâm đến từng thành viên một cách chu đáo, từ bữa ăn đến giấc ngủ.",
        "Sự tận tụy của tuổi Dậu giúp gia đình luôn vận hành nề nếp, tạo cảm giác yên tâm cho người thân."
      ]
    },
    "Tuất": {
      taiLoc: [
        "Tuổi Tuất thường làm ăn chân chính và giữ chữ tín, nên tài lộc có xu hướng bền vững nhờ được mọi người tin tưởng.",
        "Người tuổi Tuất có tinh thần trách nhiệm cao, giúp bạn quản lý tài chính gia đình một cách cẩn thận và an toàn.",
        "Với tính cách thật thà, tuổi Tuất thường hợp với những cách kiếm tiền minh bạch; bạn nên cân nhắc tìm hiểu kỹ trước khi nhận lời các đề nghị hợp tác."
      ],
      tinhDuyen: [
        "Tuổi Tuất thường chung thủy và tận tâm, luôn là người bạn đời đáng tin cậy trong mọi hoàn cảnh.",
        "Người tuổi Tuất có xu hướng yêu bằng hành động, âm thầm bảo vệ và chăm lo cho người mình thương.",
        "Trong tình cảm, tuổi Tuất thường coi trọng sự chân thành hơn hết; khi được đáp lại bằng lòng tin, bạn có xu hướng gắn bó rất bền lâu."
      ],
      suNghiep: [
        "Tuổi Tuất thường làm việc chính trực và tận tụy, phù hợp với những vị trí cần sự trung thực và trách nhiệm.",
        "Người tuổi Tuất có xu hướng được cấp trên và đồng nghiệp tin cậy nhờ sự nhất quán giữa lời nói và việc làm.",
        "Tinh thần đồng đội của tuổi Tuất giúp bạn trở thành điểm tựa của tập thể; mạnh dạn nhận thêm vai trò dẫn dắt sẽ giúp bạn phát triển hơn."
      ],
      sucKhoe: [
        "Tuổi Tuất thường lo cho người khác trước, vì vậy bạn nên cân nhắc dành sự quan tâm tương tự cho sức khỏe của chính mình.",
        "Người tuổi Tuất có xu hướng năng động và thích hoạt động ngoài trời, những buổi đi bộ, leo núi nhẹ rất hợp với bạn.",
        "Với tuổi Tuất, giữ tinh thần lạc quan và chia sẻ lo lắng với người thân giúp cơ thể và tâm trí luôn nhẹ nhõm."
      ],
      giaDao: [
        "Tuổi Tuất thường là người bảo vệ gia đình tận tụy, luôn sẵn sàng vun vén vì hạnh phúc của người thân.",
        "Người tuổi Tuất có xu hướng gắn bó sâu sắc với cha mẹ, anh chị em, coi trọng tình thân hơn mọi điều.",
        "Sự trung hậu của tuổi Tuất giúp gia đình luôn đoàn kết, cùng nhau vượt qua những giai đoạn thử thách."
      ]
    },
    "Hợi": {
      taiLoc: [
        "Tuổi Hợi thường có phúc khí và lạc quan, nên tài lộc có xu hướng đến một cách tự nhiên khi bạn làm việc bằng cả tấm lòng.",
        "Người tuổi Hợi có lòng tốt và sự hào phóng, nhờ vậy thường nhận được sự hỗ trợ của quý nhân vào những thời điểm quan trọng.",
        "Với tính cách dễ tin người, tuổi Hợi nên cân nhắc tìm hiểu kỹ trước các quyết định tiền bạc lớn để giữ vững thành quả đã có."
      ],
      tinhDuyen: [
        "Tuổi Hợi thường chân thành, hiền hậu và hết lòng vì người mình thương, mang lại cảm giác ấm áp, dễ chịu.",
        "Người tuổi Hợi có xu hướng sống tình cảm và biết vun vén, trân trọng từng khoảnh khắc hạnh phúc bên nhau.",
        "Trong tình cảm, tuổi Hợi thường bao dung và dễ tha thứ; khi gặp người biết trân trọng, mối quan hệ có xu hướng bền chặt và êm đềm."
      ],
      suNghiep: [
        "Tuổi Hợi thường làm việc chăm chỉ, chân thành và dễ hợp tác, được mọi người trong tập thể quý mến.",
        "Người tuổi Hợi có xu hướng gặp thuận lợi khi làm việc trong môi trường thân thiện, nơi sự tận tâm của bạn được ghi nhận.",
        "Sự kiên trì của tuổi Hợi giúp bạn hoàn thành tốt công việc được giao; chủ động đề xuất ý tưởng sẽ giúp bạn có thêm cơ hội thăng tiến."
      ],
      sucKhoe: [
        "Tuổi Hợi thường có tinh thần lạc quan, và chính sự vui vẻ ấy là nền tảng tốt cho sức khỏe lâu dài.",
        "Người tuổi Hợi có xu hướng yêu thích ẩm thực, vì vậy bạn nên cân nhắc ăn uống điều độ, ưu tiên món thanh đạm và nhiều rau xanh.",
        "Với tuổi Hợi, duy trì thói quen vận động nhẹ mỗi ngày như đi bộ sau bữa tối giúp cơ thể luôn nhẹ nhàng, khỏe khoắn."
      ],
      giaDao: [
        "Tuổi Hợi thường mang lại không khí ấm áp, sum vầy cho gia đình, ai cũng thích quây quần bên bạn.",
        "Người tuổi Hợi có xu hướng chăm lo cho người thân bằng sự rộng lượng, sẵn lòng chia sẻ những gì mình có.",
        "Sự hiền hòa của tuổi Hợi giúp gia đình giữ được sự yên ấm, ít khi để những bất đồng nhỏ kéo dài."
      ]
    }
  }
};

if (typeof module !== "undefined") module.exports = NOI_DUNG_CON_GIAP;
