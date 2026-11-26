/* =========================================================
   LỜI KHUYÊN (phần 3 của kết quả)
   Mỗi người nhận 1 câu, lấy theo GIỚI TÍNH hoặc theo MÙA của THÁNG SINH ÂM LỊCH
   (chọn nhóm nào do hàm seed quyết định). Câu viết chung, đọc hợp với mọi chủ đề.
   - gioiTinh.nam / gioiTinh.nu: 4 biến thể
   - mua.xuan (tháng 1–3), mua.ha (4–6), mua.thu (7–9), mua.dong (10–12): 4 biến thể
   ========================================================= */
var NOI_DUNG_LOI_KHUYEN = {
  gioiTinh: {
    nam: [
      "Với bạn nam, sự kiên định và tinh thần trách nhiệm thường là điểm tựa; nên cân nhắc dành thêm thời gian lắng nghe người thân để mọi việc thêm hài hòa.",
      "Bạn nam có xu hướng tự mình gánh vác nhiều việc; chia sẻ bớt áp lực với người tin cậy sẽ giúp bạn nhẹ lòng và sáng suốt hơn.",
      "Với bạn nam, giữ lời hứa và hành động nhất quán là cách tạo dựng uy tín bền lâu trong mọi mối quan hệ.",
      "Bạn nam nên cân nhắc giữ một khoảng lặng cho riêng mình mỗi ngày, bởi một tinh thần thư thái thường giúp mọi quyết định thêm chín chắn."
    ],
    nu: [
      "Với bạn nữ, sự tinh tế và trực giác nhạy bén thường là lợi thế; nên cân nhắc tin vào cảm nhận của mình khi đứng trước những lựa chọn quan trọng.",
      "Bạn nữ có xu hướng chăm lo cho mọi người xung quanh; dành thời gian yêu thương chính mình cũng là cách giữ gìn năng lượng tích cực.",
      "Với bạn nữ, sự dịu dàng đi cùng lập trường rõ ràng thường giúp bạn được tôn trọng và lắng nghe nhiều hơn.",
      "Bạn nữ nên cân nhắc nuôi dưỡng những sở thích riêng, bởi niềm vui từ bên trong thường lan tỏa đến công việc và các mối quan hệ."
    ]
  },
  mua: {
    xuan: [
      "Sinh vào mùa xuân âm lịch, bạn thường mang năng lượng của sự khởi đầu; nên cân nhắc mạnh dạn bắt tay vào những dự định mới khi đã chuẩn bị kỹ.",
      "Người sinh mùa xuân có xu hướng lạc quan và tràn đầy sức sống, một nguồn năng lượng giúp bạn lan tỏa niềm vui đến mọi người.",
      "Với người sinh tháng xuân, những dịp đầu năm, đầu tháng thường là thời điểm thích hợp để đặt mục tiêu và nhìn lại chặng đường đã qua.",
      "Sinh vào mùa cây cối đâm chồi, bạn nên cân nhắc nuôi dưỡng các mối quan hệ tốt như chăm một khu vườn, kiên nhẫn và đều đặn."
    ],
    ha: [
      "Sinh vào mùa hạ âm lịch, bạn thường mang năng lượng nhiệt thành; nên cân nhắc giữ sự điềm tĩnh để ngọn lửa ấy luôn ở mức ấm áp.",
      "Người sinh mùa hạ có xu hướng năng động và quyết đoán, phù hợp để dẫn dắt những việc cần tốc độ và sự chủ động.",
      "Với người sinh tháng hạ, những buổi sáng sớm mát lành thường là khoảng thời gian lý tưởng để suy nghĩ và lên kế hoạch.",
      "Sinh vào mùa vạn vật sinh trưởng mạnh mẽ, bạn nên cân nhắc dồn nhiệt huyết của mình cho những mục tiêu thực sự ý nghĩa."
    ],
    thu: [
      "Sinh vào mùa thu âm lịch, bạn thường có chiều sâu và sự chín chắn; nên cân nhắc tin vào những đánh giá cẩn trọng của mình.",
      "Người sinh mùa thu có xu hướng sống tình cảm và biết trân trọng thành quả, một phẩm chất giúp bạn giữ được những điều quý giá.",
      "Với người sinh tháng thu, việc định kỳ sắp xếp lại công việc và không gian sống thường giúp tinh thần thêm sáng suốt.",
      "Sinh vào mùa gặt hái, bạn nên cân nhắc kiên nhẫn với những việc đang vun đắp, bởi quả ngọt thường đến đúng thời điểm."
    ],
    dong: [
      "Sinh vào mùa đông âm lịch, bạn thường điềm tĩnh và sâu sắc; nên cân nhắc dành thời gian tĩnh lặng để nuôi dưỡng những ý tưởng lớn.",
      "Người sinh mùa đông có xu hướng bền bỉ và biết tích lũy, phù hợp với những kế hoạch dài hạn cần sự kiên trì.",
      "Với người sinh tháng đông, những phút sum vầy ấm áp bên người thân thường là nguồn năng lượng quý giá giúp bạn vững vàng hơn.",
      "Sinh vào mùa vạn vật nghỉ ngơi chuẩn bị cho xuân mới, bạn nên cân nhắc xem mỗi giai đoạn chậm lại như một bước chuẩn bị cho khởi đầu tốt đẹp."
    ]
  }
};

if (typeof module !== "undefined") module.exports = NOI_DUNG_LOI_KHUYEN;
