/* =========================================================
   NỘI DUNG LUẬN GIẢI THEO MỆNH (ngũ hành nạp âm)
   - moDau[hành][chủ đề]: câu mở đầu, mỗi ô 4 biến thể (phần 1 của kết quả)
   - ketLuan[hành]: câu kết gợi ý màu / đá hợp mệnh, nhắc nhẹ tới vật phẩm (phần 4)
   Chủ đề: taiLoc (Tài lộc), tinhDuyen (Tình duyên), suNghiep (Sự nghiệp),
           sucKhoe (Sức khỏe), giaDao (Gia đạo)
   Sửa tay thoải mái: mỗi câu là một chuỗi độc lập, viết trọn câu, có dấu chấm cuối.
   ========================================================= */
var NOI_DUNG_MENH = {
  moDau: {
    Kim: {
      taiLoc: [
        "Người mệnh Kim thường có óc tính toán rõ ràng và nguyên tắc trong chi tiêu, nhờ vậy chuyện tiền bạc có xu hướng được quản lý chặt chẽ, ít bị cuốn theo những khoản chi bốc đồng.",
        "Với bản tính kỷ luật của hành Kim, bạn thường tích lũy tài chính theo cách bền bỉ, từng bước một, và có xu hướng gặt hái thành quả rõ nét về lâu dài.",
        "Hành Kim gắn với sự sắc bén và quyết đoán, nên khi đứng trước cơ hội tài chính, bạn thường nhìn ra điểm mấu chốt khá nhanh và biết lúc nào nên dừng lại.",
        "Người mệnh Kim có xu hướng coi trọng sự minh bạch trong tiền bạc, và chính sự rõ ràng ấy thường giúp bạn giữ được niềm tin của đối tác cũng như người thân."
      ],
      tinhDuyen: [
        "Người mệnh Kim thường yêu bằng sự chân thành và trách nhiệm, ít khi nói lời hoa mỹ nhưng luôn giữ lời hứa với người mình thương.",
        "Trong chuyện tình cảm, hành Kim mang đến cho bạn sự thẳng thắn và rõ ràng, giúp các mối quan hệ có xu hướng minh bạch, ít khúc mắc ngầm.",
        "Bạn thuộc mệnh Kim nên thường cẩn trọng khi mở lòng, nhưng một khi đã tin tưởng thì tình cảm của bạn thường bền chặt và sâu sắc.",
        "Sự kiên định của hành Kim giúp bạn trở thành chỗ dựa vững vàng cho người bên cạnh, nhất là trong những lúc họ cần một lời khuyên tỉnh táo."
      ],
      suNghiep: [
        "Người mệnh Kim thường làm việc có phương pháp, coi trọng kỷ luật và hiệu quả, nên dễ được tin tưởng giao những việc đòi hỏi sự chính xác.",
        "Hành Kim mang lại cho bạn khả năng ra quyết định dứt khoát, một phẩm chất thường được đánh giá cao ở vị trí quản lý hoặc điều phối.",
        "Với tinh thần trách nhiệm đặc trưng của mệnh Kim, bạn có xu hướng theo đuổi mục tiêu đến cùng và hoàn thành công việc chỉn chu.",
        "Người mệnh Kim thường có tiêu chuẩn cao cho bản thân, và chính sự cầu toàn ấy là động lực giúp bạn tiến bộ đều đặn trên con đường sự nghiệp."
      ],
      sucKhoe: [
        "Người mệnh Kim thường có ý chí mạnh mẽ, nên khi đã đặt ra nếp sinh hoạt điều độ thì bạn có xu hướng duy trì khá tốt.",
        "Theo quan niệm ngũ hành, hành Kim gắn với hơi thở, vì vậy những bài tập hít thở sâu và đi bộ nơi thoáng đãng thường rất hợp với bạn.",
        "Bạn thuộc mệnh Kim nên thường gánh vác nhiều trách nhiệm, và việc dành thời gian nghỉ ngơi đúng lúc sẽ giúp bạn giữ được sự minh mẫn vốn có.",
        "Tính kỷ luật của hành Kim là lợi thế lớn khi bạn muốn xây dựng thói quen tốt như ngủ đúng giờ, ăn uống cân bằng và vận động đều đặn."
      ],
      giaDao: [
        "Người mệnh Kim thường là người giữ nếp trong gia đình, coi trọng sự ngăn nắp và những nguyên tắc chung giúp nhà cửa êm ấm.",
        "Hành Kim mang lại cho bạn tinh thần trách nhiệm với người thân, bạn thường âm thầm lo liệu những việc lớn để cả nhà được yên tâm.",
        "Sự rõ ràng của mệnh Kim giúp bạn giải quyết việc nhà một cách công bằng, nhờ vậy các thành viên thường cảm thấy được tôn trọng.",
        "Bạn thuộc mệnh Kim nên có xu hướng bảo vệ gia đình rất mạnh mẽ, và sự hiện diện của bạn thường mang lại cảm giác an toàn cho người thân."
      ]
    },
    Mộc: {
      taiLoc: [
        "Người mệnh Mộc thường có tư duy phát triển như cây xanh vươn lên, nên tài lộc có xu hướng đến từ sự kiên trì vun đắp hơn là may rủi nhất thời.",
        "Hành Mộc gắn với sự sinh sôi, vì vậy những khoản đầu tư cho kiến thức, kỹ năng và các mối quan hệ tốt thường mang lại cho bạn quả ngọt về sau.",
        "Bạn thuộc mệnh Mộc nên thường có óc sáng tạo, và những ý tưởng mới mẻ của bạn có thể trở thành nguồn thu nhập nếu được nuôi dưỡng đúng cách.",
        "Người mệnh Mộc có xu hướng hào phóng và sống tình nghĩa, nhờ đó thường nhận được sự hỗ trợ từ quý nhân khi cần xoay xở tài chính."
      ],
      tinhDuyen: [
        "Người mệnh Mộc thường dịu dàng, biết quan tâm và lắng nghe, nên dễ tạo được cảm giác ấm áp cho người bên cạnh.",
        "Hành Mộc mang đến cho bạn tấm lòng bao dung, giúp tình cảm có xu hướng lớn dần theo thời gian như cây non được chăm bón mỗi ngày.",
        "Bạn thuộc mệnh Mộc nên thường lãng mạn và giàu cảm xúc, biết cách làm mới mối quan hệ bằng những điều nhỏ bé mà tinh tế.",
        "Sự chân thành của người mệnh Mộc thường là sợi dây gắn kết bền lâu, giúp hai người dễ cảm thông và cùng nhau trưởng thành."
      ],
      suNghiep: [
        "Người mệnh Mộc thường có tầm nhìn dài hạn và tinh thần cầu tiến, phù hợp với những công việc cần sự sáng tạo và phát triển bền vững.",
        "Hành Mộc gắn với sự vươn lên, nên bạn có xu hướng tiến bộ đều đặn khi được làm việc trong môi trường khuyến khích học hỏi.",
        "Bạn thuộc mệnh Mộc nên thường giỏi kết nối và nâng đỡ người khác, một phẩm chất quý ở những vai trò dẫn dắt hay đào tạo.",
        "Sự kiên nhẫn của người mệnh Mộc giúp bạn theo đuổi những dự án dài hơi mà nhiều người dễ bỏ cuộc giữa chừng."
      ],
      sucKhoe: [
        "Người mệnh Mộc thường có sức sống dồi dào khi được gần gũi thiên nhiên, nên những buổi dạo bộ dưới tán cây có thể giúp bạn phục hồi năng lượng.",
        "Theo quan niệm ngũ hành, hành Mộc gắn với sự thư thái của tinh thần, vì vậy giữ tâm trạng nhẹ nhàng, hạn chế nóng giận là điều nên cân nhắc.",
        "Bạn thuộc mệnh Mộc nên có xu hướng làm việc say mê, và việc xen kẽ những khoảng nghỉ ngắn sẽ giúp cơ thể luôn dẻo dai.",
        "Sự linh hoạt của hành Mộc rất hợp với những bộ môn nhẹ nhàng như yoga, giãn cơ hay thái cực quyền để giữ thân tâm cân bằng."
      ],
      giaDao: [
        "Người mệnh Mộc thường là chất keo gắn kết trong gia đình, biết quan tâm đến cảm xúc của từng thành viên.",
        "Hành Mộc mang lại cho bạn sự ấm áp và bao dung, giúp không khí gia đình có xu hướng hòa thuận, dễ cảm thông.",
        "Bạn thuộc mệnh Mộc nên thường chú trọng vun vén tổ ấm, từ những bữa cơm chung đến việc chăm chút cây cối trong nhà.",
        "Tấm lòng nhân hậu của người mệnh Mộc thường khiến người thân tìm đến bạn để chia sẻ, nhờ vậy gia đạo thêm phần gắn bó."
      ]
    },
    Thủy: {
      taiLoc: [
        "Người mệnh Thủy thường linh hoạt như dòng nước, biết thích nghi với hoàn cảnh nên dễ nhận ra những cơ hội tài chính mà người khác bỏ qua.",
        "Hành Thủy gắn với sự lưu thông, vì vậy tài lộc của bạn có xu hướng đến từ giao thương, kết nối và trao đổi thông tin.",
        "Bạn thuộc mệnh Thủy nên thường có trực giác nhạy bén, và khi kết hợp với sự tính toán cẩn thận thì những quyết định tiền bạc thường khá sáng suốt.",
        "Người mệnh Thủy có khả năng giao tiếp khéo léo, một lợi thế thường giúp bạn mở ra nhiều nguồn thu nhập đa dạng."
      ],
      tinhDuyen: [
        "Người mệnh Thủy thường tinh tế và thấu hiểu, dễ cảm nhận được những điều người kia chưa kịp nói thành lời.",
        "Hành Thủy mang đến cho bạn sự mềm mại và uyển chuyển, giúp các mối quan hệ có xu hướng êm đềm, ít va chạm.",
        "Bạn thuộc mệnh Thủy nên thường có sức hút tự nhiên, nhẹ nhàng mà sâu lắng, khiến người khác muốn ở bên lâu dài.",
        "Sự khéo léo trong lời nói của người mệnh Thủy giúp bạn hóa giải hiểu lầm nhanh chóng và giữ cho tình cảm luôn trong trẻo."
      ],
      suNghiep: [
        "Người mệnh Thủy thường thông minh, nhanh nhạy và giỏi xử lý tình huống, phù hợp với những công việc cần sự linh hoạt.",
        "Hành Thủy gắn với trí tuệ và giao tiếp, nên bạn có xu hướng tỏa sáng ở các lĩnh vực liên quan đến kết nối, tư vấn hay truyền thông.",
        "Bạn thuộc mệnh Thủy nên thường biết nhu biết cương đúng lúc, giúp công việc tiến triển thuận lợi ngay cả khi gặp trở ngại.",
        "Khả năng thích nghi của người mệnh Thủy là lợi thế lớn trong môi trường nhiều thay đổi, nơi bạn có thể tìm ra lối đi riêng."
      ],
      sucKhoe: [
        "Người mệnh Thủy thường nhạy cảm với thay đổi của thời tiết và cảm xúc, nên giữ ấm cơ thể và giữ tâm trạng thư thái là điều nên cân nhắc.",
        "Theo quan niệm ngũ hành, hành Thủy gắn với sự cân bằng nước trong cơ thể, vì vậy uống đủ nước và nghỉ ngơi đúng giờ rất hợp với bạn.",
        "Bạn thuộc mệnh Thủy nên thường suy nghĩ nhiều, và những phút tĩnh lặng như thiền, nghe nhạc nhẹ có thể giúp tinh thần thêm sáng suốt.",
        "Sự mềm mại của hành Thủy rất hợp với các bộ môn như bơi lội hay đi bộ ven hồ, giúp cơ thể thư giãn và tràn đầy sinh khí."
      ],
      giaDao: [
        "Người mệnh Thủy thường là người hòa giải khéo léo trong gia đình, biết cách làm dịu những căng thẳng nhỏ.",
        "Hành Thủy mang lại cho bạn sự thấu hiểu, giúp các thành viên có xu hướng cởi mở chia sẻ với nhau hơn.",
        "Bạn thuộc mệnh Thủy nên thường nuôi dưỡng tổ ấm bằng sự quan tâm nhẹ nhàng, như dòng nước âm thầm tưới mát mọi điều.",
        "Sự linh hoạt của người mệnh Thủy giúp gia đình dễ thích nghi với những thay đổi, cùng nhau bước vào giai đoạn mới."
      ]
    },
    Hỏa: {
      taiLoc: [
        "Người mệnh Hỏa thường nhiệt huyết và dám nghĩ dám làm, nên tài lộc có xu hướng đến khi bạn mạnh dạn theo đuổi những dự định đã ấp ủ.",
        "Hành Hỏa gắn với sự bừng sáng, vì vậy những công việc giúp bạn thể hiện năng lực và tạo dấu ấn cá nhân thường mang lại nguồn thu tốt.",
        "Bạn thuộc mệnh Hỏa nên thường nhanh nhạy trước thời cơ, và khi kết hợp thêm sự kiên nhẫn thì thành quả tài chính có xu hướng bền vững hơn.",
        "Người mệnh Hỏa có sức truyền cảm hứng mạnh mẽ, giúp bạn dễ quy tụ cộng sự và cùng nhau tạo ra giá trị."
      ],
      tinhDuyen: [
        "Người mệnh Hỏa thường yêu nồng nhiệt và chân thành, luôn mang đến cho người bên cạnh nguồn năng lượng tích cực.",
        "Hành Hỏa mang đến cho bạn sự cuốn hút rực rỡ, giúp bạn dễ tạo ấn tượng và khơi gợi niềm vui trong mối quan hệ.",
        "Bạn thuộc mệnh Hỏa nên thường thể hiện tình cảm một cách thẳng thắn, khiến người kia cảm nhận rõ sự quan tâm của bạn.",
        "Sự ấm áp của người mệnh Hỏa như ngọn lửa sưởi ấm, giúp tình cảm có xu hướng thêm gắn bó qua những trải nghiệm cùng nhau."
      ],
      suNghiep: [
        "Người mệnh Hỏa thường giàu năng lượng và tinh thần tiên phong, phù hợp với những công việc cần sự chủ động và sáng tạo.",
        "Hành Hỏa gắn với khả năng lãnh đạo, nên bạn có xu hướng được mọi người tin tưởng khi cần người đứng ra dẫn dắt.",
        "Bạn thuộc mệnh Hỏa nên thường làm việc với niềm đam mê lớn, và chính ngọn lửa ấy giúp bạn vượt qua nhiều thử thách.",
        "Sự nhanh nhạy của người mệnh Hỏa là lợi thế trong môi trường cạnh tranh, nơi tốc độ và quyết tâm được đánh giá cao."
      ],
      sucKhoe: [
        "Người mệnh Hỏa thường tràn đầy sinh lực, và giữ nhịp sinh hoạt điều độ là điều nên cân nhắc để ngọn lửa ấy cháy bền lâu.",
        "Theo quan niệm ngũ hành, hành Hỏa gắn với nhịp tim và sự lưu thông, vì vậy giữ tâm trạng bình thản và vận động vừa sức rất hợp với bạn.",
        "Bạn thuộc mệnh Hỏa nên có xu hướng làm việc hết mình, và một giấc ngủ sâu mỗi đêm sẽ giúp bạn nạp lại năng lượng hiệu quả.",
        "Năng lượng dồi dào của hành Hỏa rất hợp với các hoạt động ngoài trời buổi sáng, khi không khí còn mát lành và dễ chịu."
      ],
      giaDao: [
        "Người mệnh Hỏa thường là nguồn vui của gia đình, mang đến tiếng cười và sự sôi nổi cho mọi buổi sum họp.",
        "Hành Hỏa mang lại cho bạn sự nhiệt tình, bạn thường chủ động tổ chức những dịp để cả nhà gắn kết bên nhau.",
        "Bạn thuộc mệnh Hỏa nên thường bảo vệ người thân bằng tất cả nhiệt huyết, khiến gia đình luôn cảm thấy được che chở.",
        "Sự ấm áp của người mệnh Hỏa như bếp lửa giữa nhà, giúp không khí gia đình có xu hướng thêm ấm cúng và đầm ấm."
      ]
    },
    Thổ: {
      taiLoc: [
        "Người mệnh Thổ thường chắc chắn và thận trọng, nên tài lộc có xu hướng được tích lũy vững vàng như đất bồi theo năm tháng.",
        "Hành Thổ gắn với sự ổn định, vì vậy những kênh tích lũy an toàn và lâu dài thường phù hợp với bạn hơn những cuộc chơi mạo hiểm.",
        "Bạn thuộc mệnh Thổ nên thường được tin tưởng trong các giao dịch, và chữ tín ấy chính là nền móng cho sự sung túc.",
        "Người mệnh Thổ có xu hướng chi tiêu hợp lý và biết lo xa, giúp tài chính gia đình luôn có chỗ dựa khi cần."
      ],
      tinhDuyen: [
        "Người mệnh Thổ thường yêu bằng sự chung thủy và vững vàng, mang đến cho người kia cảm giác bình yên và tin cậy.",
        "Hành Thổ mang đến cho bạn sự bao dung, giúp tình cảm có xu hướng bền lâu nhờ biết nhường nhịn và cảm thông.",
        "Bạn thuộc mệnh Thổ nên thường thể hiện tình yêu qua hành động thiết thực, chăm lo chu đáo từ những điều nhỏ nhất.",
        "Sự chân thành của người mệnh Thổ là nền tảng vững chắc, giúp hai người cùng xây dựng những dự định dài lâu."
      ],
      suNghiep: [
        "Người mệnh Thổ thường làm việc cần mẫn và đáng tin cậy, phù hợp với những vị trí đòi hỏi sự ổn định và trách nhiệm.",
        "Hành Thổ gắn với sự bền bỉ, nên bạn có xu hướng thăng tiến vững chắc nhờ tích lũy kinh nghiệm qua từng năm.",
        "Bạn thuộc mệnh Thổ nên thường được đồng nghiệp tin tưởng, và vai trò kết nối, hỗ trợ tập thể rất hợp với bạn.",
        "Sự thực tế của người mệnh Thổ giúp bạn biến kế hoạch thành kết quả cụ thể, từng bước chắc chắn mà không vội vàng."
      ],
      sucKhoe: [
        "Người mệnh Thổ thường có thể trạng khá ổn định, và duy trì bữa ăn đúng giờ, đủ chất là cách giữ gìn phù hợp với bạn.",
        "Theo quan niệm ngũ hành, hành Thổ gắn với sự tiêu hóa và nuôi dưỡng, vì vậy ăn chậm, nhai kỹ và hạn chế đồ quá lạnh là điều nên cân nhắc.",
        "Bạn thuộc mệnh Thổ nên thường gánh vác lo toan cho nhiều người, và dành thời gian thư giãn cho bản thân sẽ giúp bạn luôn vững vàng.",
        "Sự điềm tĩnh của hành Thổ rất hợp với những hoạt động như làm vườn, đi bộ trên thảm cỏ hay tập dưỡng sinh nhẹ nhàng."
      ],
      giaDao: [
        "Người mệnh Thổ thường là trụ cột vững chắc của gia đình, luôn lo toan chu đáo để mọi người yên tâm.",
        "Hành Thổ mang lại cho bạn sự bao dung và nhẫn nại, giúp gia đình có xu hướng hòa thuận, trên kính dưới nhường.",
        "Bạn thuộc mệnh Thổ nên thường coi trọng truyền thống và nếp nhà, giữ gìn những giá trị tốt đẹp cho các thế hệ sau.",
        "Sự ổn định của người mệnh Thổ như mảnh đất màu mỡ, nuôi dưỡng tổ ấm thêm vững bền qua năm tháng."
      ]
    }
  },

  ketLuan: {
    Kim: [
      "Để tăng thêm năng lượng cho hành Kim, bạn có thể ưu tiên các gam màu trắng, xám, ánh bạc hoặc vàng đất, và tham khảo những vật phẩm gợi ý bên dưới nếu thấy hợp duyên.",
      "Người mệnh Kim thường hợp với đá thạch anh trắng hay thạch anh vàng; nếu muốn có thêm một vật nhỏ mang theo bên mình, bạn có thể xem qua các gợi ý ngay sau đây.",
      "Theo ngũ hành, Thổ sinh Kim nên màu vàng, nâu đất cũng là màu tương sinh tốt cho bạn, và một vài vật phẩm phía dưới được chọn theo tinh thần ấy.",
      "Bạn có thể chọn trang phục, phụ kiện tông trắng hoặc ánh kim để thêm phần tự tin, đồng thời tham khảo những vật phẩm hợp mệnh Kim được gợi ý bên dưới."
    ],
    Mộc: [
      "Để nuôi dưỡng năng lượng hành Mộc, bạn có thể ưu tiên các gam màu xanh lá, xanh lục, và tham khảo những vật phẩm gợi ý bên dưới nếu thấy hợp duyên.",
      "Người mệnh Mộc thường hợp với đá cẩm thạch xanh hay thạch anh xanh; nếu muốn có thêm một vật nhỏ theo bên mình, bạn có thể xem qua các gợi ý ngay sau đây.",
      "Theo ngũ hành, Thủy sinh Mộc nên màu đen, xanh dương cũng là màu tương sinh tốt cho bạn, và một vài vật phẩm phía dưới được chọn theo tinh thần ấy.",
      "Bạn có thể chọn trang phục, phụ kiện tông xanh lá hay chất liệu gỗ mộc để thêm phần tươi mới, đồng thời tham khảo những vật phẩm hợp mệnh Mộc được gợi ý bên dưới."
    ],
    Thủy: [
      "Để tăng thêm năng lượng cho hành Thủy, bạn có thể ưu tiên các gam màu đen, xanh dương, xanh biển, và tham khảo những vật phẩm gợi ý bên dưới nếu thấy hợp duyên.",
      "Người mệnh Thủy thường hợp với đá obsidian hay aquamarine; nếu muốn có thêm một vật nhỏ theo bên mình, bạn có thể xem qua các gợi ý ngay sau đây.",
      "Theo ngũ hành, Kim sinh Thủy nên màu trắng, xám, ánh bạc cũng là màu tương sinh tốt cho bạn, và một vài vật phẩm phía dưới được chọn theo tinh thần ấy.",
      "Bạn có thể chọn trang phục, phụ kiện tông xanh biển hoặc đen để thêm phần thanh lịch, đồng thời tham khảo những vật phẩm hợp mệnh Thủy được gợi ý bên dưới."
    ],
    Hỏa: [
      "Để tăng thêm năng lượng cho hành Hỏa, bạn có thể ưu tiên các gam màu đỏ, cam, hồng, tím, và tham khảo những vật phẩm gợi ý bên dưới nếu thấy hợp duyên.",
      "Người mệnh Hỏa thường hợp với đá thạch anh hồng hay thạch anh tím; nếu muốn có thêm một vật nhỏ theo bên mình, bạn có thể xem qua các gợi ý ngay sau đây.",
      "Theo ngũ hành, Mộc sinh Hỏa nên màu xanh lá cũng là màu tương sinh tốt cho bạn, và một vài vật phẩm phía dưới được chọn theo tinh thần ấy.",
      "Bạn có thể điểm xuyết trang phục, phụ kiện bằng sắc đỏ, cam hoặc hồng để thêm phần rạng rỡ, đồng thời tham khảo những vật phẩm hợp mệnh Hỏa được gợi ý bên dưới."
    ],
    Thổ: [
      "Để tăng thêm năng lượng cho hành Thổ, bạn có thể ưu tiên các gam màu vàng, nâu đất, be, và tham khảo những vật phẩm gợi ý bên dưới nếu thấy hợp duyên.",
      "Người mệnh Thổ thường hợp với đá thạch anh vàng hay mắt hổ vàng nâu; nếu muốn có thêm một vật nhỏ theo bên mình, bạn có thể xem qua các gợi ý ngay sau đây.",
      "Theo ngũ hành, Hỏa sinh Thổ nên màu đỏ, hồng, tím cũng là màu tương sinh tốt cho bạn, và một vài vật phẩm phía dưới được chọn theo tinh thần ấy.",
      "Bạn có thể chọn trang phục, phụ kiện tông vàng đất, nâu hoặc be để thêm phần vững vàng, đồng thời tham khảo những vật phẩm hợp mệnh Thổ được gợi ý bên dưới."
    ]
  }
};

if (typeof module !== "undefined") module.exports = NOI_DUNG_MENH;
