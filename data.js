/**
 * ============================================================================
 * BỘ DỮ LIỆU 500 TỪ VỰNG TIẾNG ANH THEO 25 CHỦ ĐỀ (CẤU TRÚC WESET ENGLISH CENTER)
 * ============================================================================
 *
 * HƯỚNG DẪN THÊM TỪ VỰNG ĐỂ ĐẠT ĐỦ 500 TỪ (20 TỪ / CHỦ ĐỀ):
 * 1. Tìm đúng chủ đề bạn muốn thêm trong mảng `VOCAB_TOPICS` bên dưới.
 * 2. Dán thêm các object từ vựng vào mảng `words: [ ... ]` theo đúng cấu trúc sau:
 *
 *    {
 *      word: "Từ tiếng Anh",
 *      pos: "n", // Từ loại: "n" (danh từ), "v" (động từ), "adj" (tính từ), "adv" (trạng từ), "phr" (cụm từ)
 *      ipa: "/phiên âm IPA/",
 *      meaning: "Nghĩa tiếng Việt ngắn gọn, sát nghĩa",
 *      example: "Một câu ví dụ thực tế bằng tiếng Anh.",
 *      exampleVi: "Bản dịch tiếng Việt tự nhiên của câu ví dụ."
 *    },
 *
 * Lưu ý:
 * - Bạn KHÔNG cần nhập trường `id` khi thêm từ mới; ứng dụng sẽ tự động tạo ID ổn định
 *   từ mã chủ đề và từ tiếng Anh để lưu trạng thái "Đã thuộc" trong localStorage.
 * - Nhớ có dấu phẩy `,` ngăn cách giữa các từ vựng.
 * ============================================================================
 */

window.VOCAB_TOPICS = [
  // ==========================================================================
  // CHỦ ĐỀ 1: GIA ĐÌNH & MỐI QUAN HỆ (ĐẦY ĐỦ 15 TỪ)
  // ==========================================================================
  {
    id: "family",
    number: 1,
    titleVi: "Gia đình & Mối quan hệ",
    titleEn: "Family & Relationships",
    icon: "👨‍👩‍👧‍👦",
    accent: "indigo",
    targetCount: 20,
    words: [
      {
        word: "sibling",
        pos: "n",
        ipa: "/ˈsɪb.lɪŋ/",
        meaning: "anh, chị, em ruột",
        example: "I have two older siblings who live in Ho Chi Minh City.",
        exampleVi: "Tôi có hai anh chị ruột đang sống ở Thành phố Hồ Chí Minh."
      },
      {
        word: "upbringing",
        pos: "n",
        ipa: "/ˈʌp.brɪŋ.ɪŋ/",
        meaning: "sự nuôi dạy, giáo dục từ nhỏ",
        example: "She had a strict upbringing, which taught her strong discipline.",
        exampleVi: "Cô ấy được nuôi dạy nghiêm khắc, điều đó rèn cho cô tính kỷ luật cao."
      },
      {
        word: "nuclear family",
        pos: "n",
        ipa: "/ˌnjuː.klɪər ˈfæm.əl.i/",
        meaning: "gia đình hạt nhân (gồm cha mẹ và con cái)",
        example: "Nuclear families are becoming much more common in modern cities.",
        exampleVi: "Gia đình hạt nhân đang ngày càng phổ biến hơn ở các thành phố hiện đại."
      },
      {
        word: "extended family",
        pos: "n",
        ipa: "/ɪkˌsten.dɪd ˈfæm.əl.i/",
        meaning: "đại gia đình (nhiều thế hệ cùng chung sống)",
        example: "During Tet holiday, our entire extended family gathers for dinner.",
        exampleVi: "Vào dịp lễ Tết, cả đại gia đình chúng tôi lại quây quần ăn tối."
      },
      {
        word: "generation gap",
        pos: "n",
        ipa: "/ˌdʒen.əˈreɪ.ʃən ɡæp/",
        meaning: "khoảng cách thế hệ",
        example: "Open communication helps bridge the generation gap between parents and teens.",
        exampleVi: "Giao tiếp cởi mở giúp thu hẹp khoảng cách thế hệ giữa cha mẹ và thanh thiếu niên."
      },
      {
        word: "acquaintance",
        pos: "n",
        ipa: "/əˈkweɪn.təns/",
        meaning: "người quen (chưa thân thiết)",
        example: "He is not a close friend, just a casual acquaintance from university.",
        exampleVi: "Anh ấy không phải bạn thân, chỉ là một người quen xã giao từ thời đại học."
      },
      {
        word: "confidant",
        pos: "n",
        ipa: "/ˈkɒn.fɪ.dænt/",
        meaning: "người bạn tâm giao, tri kỷ",
        example: "My sister has always been my closest confidant whenever I face difficulties.",
        exampleVi: "Chị gái luôn là người bạn tâm giao gần gũi nhất mỗi khi tôi gặp khó khăn."
      },
      {
        word: "affectionate",
        pos: "adj",
        ipa: "/əˈfek.ʃən.ət/",
        meaning: "trìu mến, giàu tình cảm",
        example: "My grandmother is a warm and affectionate woman who loves baking for us.",
        exampleVi: "Bà tôi là một người phụ nữ ấm áp và giàu tình cảm, thích nướng bánh cho chúng tôi."
      },
      {
        word: "breadwinner",
        pos: "n",
        ipa: "/ˈbredˌwɪn.ər/",
        meaning: "trụ cột kinh tế trong gia đình",
        example: "Nowadays, both husband and wife often share the role of breadwinner.",
        exampleVi: "Ngày nay, cả vợ và chồng thường cùng chia sẻ vai trò trụ cột kinh tế gia đình."
      },
      {
        word: "resemble",
        pos: "v",
        ipa: "/rɪˈzem.bəl/",
        meaning: "giống với (ai đó về ngoại hình hoặc tính cách)",
        example: "Everyone says that I strongly resemble my father when he was young.",
        exampleVi: "Mọi người đều nói rằng tôi rất giống bố tôi hồi ông còn trẻ."
      },
      {
        word: "nurture",
        pos: "v",
        ipa: "/ˈnɜː.tʃər/",
        meaning: "nuôi dưỡng, chăm sóc, vun đắp",
        example: "Parents should nurture their children's curiosity from an early age.",
        exampleVi: "Cha mẹ nên nuôi dưỡng trí tò mò của con trẻ ngay từ khi còn nhỏ."
      },
      {
        word: "mutual respect",
        pos: "n",
        ipa: "/ˈmjuː.tʃu.əl rɪˈspekt/",
        meaning: "sự tôn trọng lẫn nhau",
        example: "Every healthy relationship is built on trust and mutual respect.",
        exampleVi: "Mọi mối quan hệ lành mạnh đều được xây dựng trên sự tin tưởng và tôn trọng lẫn nhau."
      },
      {
        word: "get along with",
        pos: "phr",
        ipa: "/ɡet əˈlɒŋ wɪð/",
        meaning: "hòa thuận, ăn ý với ai đó",
        example: "Fortunately, I get along really well with my new roommates.",
        exampleVi: "May mắn là tôi rất hòa thuận với những người bạn cùng phòng mới."
      },
      {
        word: "reconcile",
        pos: "v",
        ipa: "/ˈrek.ən.saɪl/",
        meaning: "làm hòa, hòa giải",
        example: "After years of misunderstanding, the two brothers finally reconciled.",
        exampleVi: "Sau nhiều năm hiểu lầm, hai anh em cuối cùng đã làm hòa với nhau."
      },
      {
        word: "unconditional",
        pos: "adj",
        ipa: "/ˌʌn.kənˈdɪʃ.ən.əl/",
        meaning: "vô điều kiện",
        example: "A mother's love for her child is often described as unconditional.",
        exampleVi: "Tình yêu của người mẹ dành cho con thường được ví là tình yêu vô điều kiện."
      }
      // 👉 Dán thêm 5 từ vựng về Gia đình & Mối quan hệ vào đây để đủ 20 từ
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 2: CÔNG VIỆC & NGHỀ NGHIỆP (ĐẦY ĐỦ 15 TỪ)
  // ==========================================================================
  {
    id: "work",
    number: 2,
    titleVi: "Công việc & Nghề nghiệp",
    titleEn: "Work & Career",
    icon: "💼",
    accent: "blue",
    targetCount: 20,
    words: [
      {
        word: "occupation",
        pos: "n",
        ipa: "/ˌɒk.jəˈpeɪ.ʃən/",
        meaning: "nghề nghiệp",
        example: "Please state your name, age, and current occupation on the application form.",
        exampleVi: "Vui lòng điền họ tên, tuổi và nghề nghiệp hiện tại của bạn vào mẫu đơn."
      },
      {
        word: "colleague",
        pos: "n",
        ipa: "/ˈkɒl.iːɡ/",
        meaning: "đồng nghiệp",
        example: "I collaborated with three colleagues to finish the marketing proposal on time.",
        exampleVi: "Tôi đã phối hợp với ba đồng nghiệp để hoàn thành bản đề xuất tiếp thị đúng hạn."
      },
      {
        word: "promotion",
        pos: "n",
        ipa: "/prəˈməʊ.ʃən/",
        meaning: "sự thăng chức, thăng tiến",
        example: "She earned a well-deserved promotion after leading the project successfully.",
        exampleVi: "Cô ấy xứng đáng được thăng chức sau khi dẫn dắt dự án thành công."
      },
      {
        word: "deadline",
        pos: "n",
        ipa: "/ˈded.laɪn/",
        meaning: "hạn chót hoàn thành công việc",
        example: "We had to work late to meet the tight deadline set by the client.",
        exampleVi: "Chúng tôi phải làm việc muộn để kịp hạn chót gấp gáp mà khách hàng đặt ra."
      },
      {
        word: "recruit",
        pos: "v",
        ipa: "/rɪˈkruːt/",
        meaning: "tuyển dụng",
        example: "The tech company plans to recruit fifty software engineers this quarter.",
        exampleVi: "Công ty công nghệ dự định tuyển dụng năm mươi kỹ sư phần mềm trong quý này."
      },
      {
        word: "remuneration",
        pos: "n",
        ipa: "/rɪˌmjuː.nəˈreɪ.ʃən/",
        meaning: "thù lao, tiền công, đãi ngộ",
        example: "The company offers competitive remuneration along with flexible working hours.",
        exampleVi: "Công ty cung cấp mức đãi ngộ cạnh tranh cùng với giờ làm việc linh hoạt."
      },
      {
        word: "workload",
        pos: "n",
        ipa: "/ˈwɜːk.ləʊd/",
        meaning: "khối lượng công việc",
        example: "Hiring an assistant significantly reduced the manager's heavy workload.",
        exampleVi: "Việc thuê một trợ lý đã giảm đáng kể khối lượng công việc nặng nề của người quản lý."
      },
      {
        word: "entrepreneur",
        pos: "n",
        ipa: "/ˌɒn.trə.prəˈnɜːr/",
        meaning: "doanh nhân, người khởi nghiệp",
        example: "As a young entrepreneur, he launched his first coffee brand at twenty-four.",
        exampleVi: "Là một doanh nhân trẻ, anh ấy đã ra mắt thương hiệu cà phê đầu tiên ở tuổi 24."
      },
      {
        word: "resign",
        pos: "v",
        ipa: "/rɪˈzaɪn/",
        meaning: "từ chức, xin nghỉ việc",
        example: "He decided to resign from his bank job to pursue graphic design.",
        exampleVi: "Anh ấy quyết định nghỉ việc ở ngân hàng để theo đuổi ngành thiết kế đồ họa."
      },
      {
        word: "productive",
        pos: "adj",
        ipa: "/prəˈdʌk.tɪv/",
        meaning: "có năng suất cao, hiệu quả",
        example: "Taking short breaks every hour actually makes me much more productive.",
        exampleVi: "Nghỉ giải lao ngắn mỗi giờ thực sự giúp tôi làm việc năng suất hơn nhiều."
      },
      {
        word: "negotiate",
        pos: "v",
        ipa: "/nəˈɡəʊ.ʃi.eɪt/",
        meaning: "đàm phán, thương lượng",
        example: "Always research the market rate before you negotiate your starting salary.",
        exampleVi: "Hãy luôn tìm hiểu mức lương thị trường trước khi đàm phán lương khởi điểm."
      },
      {
        word: "qualification",
        pos: "n",
        ipa: "/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/",
        meaning: "bằng cấp, trình độ chuyên môn",
        example: "Relevant work experience is just as valuable as academic qualifications.",
        exampleVi: "Kinh nghiệm làm việc liên quan cũng có giá trị tương đương với bằng cấp học thuật."
      },
      {
        word: "work-life balance",
        pos: "n",
        ipa: "/ˌwɜːk.laɪf ˈbæl.əns/",
        meaning: "sự cân bằng giữa công việc và cuộc sống",
        example: "Remote work has helped many employees achieve a better work-life balance.",
        exampleVi: "Làm việc từ xa đã giúp nhiều nhân viên đạt được sự cân bằng tốt hơn giữa công việc và cuộc sống."
      },
      {
        word: "delegate",
        pos: "v",
        ipa: "/ˈdel.ɪ.ɡeɪt/",
        meaning: "ủy quyền, giao phó công việc",
        example: "A good leader knows how to delegate routine tasks to team members.",
        exampleVi: "Một nhà lãnh đạo giỏi biết cách giao phó các công việc thường ngày cho thành viên trong nhóm."
      },
      {
        word: "burnout",
        pos: "n",
        ipa: "/ˈbɜːn.aʊt/",
        meaning: "sự kiệt sức vì làm việc quá độ",
        example: "Working sixty hours a week without rest can quickly lead to burnout.",
        exampleVi: "Làm việc sáu mươi giờ mỗi tuần không nghỉ ngơi có thể nhanh chóng dẫn đến kiệt sức."
      }
      // 👉 Dán thêm 5 từ vựng về Công việc & Nghề nghiệp vào đây để đủ 20 từ
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 3: GIÁO DỤC (ĐẦY ĐỦ 15 TỪ)
  // ==========================================================================
  {
    id: "education",
    number: 3,
    titleVi: "Giáo dục",
    titleEn: "Education",
    icon: "🎓",
    accent: "violet",
    targetCount: 20,
    words: [
      {
        word: "curriculum",
        pos: "n",
        ipa: "/kəˈrɪk.jə.ləm/",
        meaning: "chương trình giảng dạy",
        example: "Many schools are adding coding and financial literacy to their curriculum.",
        exampleVi: "Nhiều trường học đang bổ sung lập trình và kiến thức tài chính vào chương trình giảng dạy."
      },
      {
        word: "scholarship",
        pos: "n",
        ipa: "/ˈskɒl.ə.ʃɪp/",
        meaning: "học bổng",
        example: "She won a full scholarship to study architecture in Melbourne.",
        exampleVi: "Cô ấy đã giành được học bổng toàn phần để theo học ngành kiến trúc tại Melbourne."
      },
      {
        word: "tuition",
        pos: "n",
        ipa: "/tjuːˈɪʃ.ən/",
        meaning: "học phí",
        example: "Rising university tuition has encouraged more students to apply for grants.",
        exampleVi: "Học phí đại học tăng cao đã thúc đẩy nhiều sinh viên nộp đơn xin tài trợ học tập."
      },
      {
        word: "literacy",
        pos: "n",
        ipa: "/ˈlɪt.ər.ə.si/",
        meaning: "khả năng đọc viết, trình độ hiểu biết",
        example: "Digital literacy is an essential skill for every student in the 21st century.",
        exampleVi: "Kỹ năng sử dụng công nghệ số là kỹ năng thiết yếu của mọi học sinh trong thế kỷ 21."
      },
      {
        word: "extracurricular",
        pos: "adj",
        ipa: "/ˌek.strə.kəˈrɪk.jə.lər/",
        meaning: "ngoại khóa",
        example: "Joining extracurricular clubs helps students build leadership and teamwork skills.",
        exampleVi: "Tham gia các câu lạc bộ ngoại khóa giúp học sinh rèn luyện kỹ năng lãnh đạo và làm việc nhóm."
      },
      {
        word: "compulsory",
        pos: "adj",
        ipa: "/kəmˈpʌl.sər.i/",
        meaning: "bắt buộc",
        example: "English has become a compulsory subject in most Vietnamese high schools.",
        exampleVi: "Tiếng Anh đã trở thành môn học bắt buộc ở hầu hết các trường trung học tại Việt Nam."
      },
      {
        word: "dissertation",
        pos: "n",
        ipa: "/ˌdɪs.əˈteɪ.ʃən/",
        meaning: "luận văn, luận án",
        example: "He spent six months researching data for his master's dissertation.",
        exampleVi: "Anh ấy đã dành sáu tháng nghiên cứu số liệu cho luận văn thạc sĩ của mình."
      },
      {
        word: "enroll",
        pos: "v",
        ipa: "/ɪnˈrəʊl/",
        meaning: "đăng ký nhập học, ghi danh",
        example: "Over two hundred learners enrolled in the intensive IELTS course this month.",
        exampleVi: "Hơn hai trăm học viên đã đăng ký khóa học IELTS cấp tốc trong tháng này."
      },
      {
        word: "academic",
        pos: "adj",
        ipa: "/ˌæk.əˈdem.ɪk/",
        meaning: "thuộc về học thuật, học tập",
        example: "Consistent study habits are the key to long-term academic success.",
        exampleVi: "Thói quen học tập đều đặn là chìa khóa dẫn đến thành công học thuật lâu dài."
      },
      {
        word: "mentor",
        pos: "n",
        ipa: "/ˈmen.tɔːr/",
        meaning: "người cố vấn, người hướng dẫn",
        example: "Having an experienced mentor can speed up your learning curve dramatically.",
        exampleVi: "Có một người cố vấn giàu kinh nghiệm có thể đẩy nhanh tốc độ tiến bộ của bạn đáng kể."
      },
      {
        word: "comprehend",
        pos: "v",
        ipa: "/ˌkɒm.prɪˈhend/",
        meaning: "hiểu rõ, lĩnh hội",
        example: "Visual diagrams make it much easier to comprehend complex scientific theories.",
        exampleVi: "Sơ đồ trực quan giúp việc lĩnh hội các lý thuyết khoa học phức tạp trở nên dễ dàng hơn nhiều."
      },
      {
        word: "plagiarism",
        pos: "n",
        ipa: "/ˈpleɪ.dʒər.ɪ.zəm/",
        meaning: "hành vi đạo văn",
        example: "Universities have strict policies against plagiarism in research essays.",
        exampleVi: "Các trường đại học có quy định nghiêm ngặt chống lại hành vi đạo văn trong bài nghiên cứu."
      },
      {
        word: "vocational",
        pos: "adj",
        ipa: "/vəʊˈkeɪ.ʃən.əl/",
        meaning: "thuộc về hướng nghiệp, dạy nghề",
        example: "Vocational training gives young people practical skills directly needed by employers.",
        exampleVi: "Đào tạo nghề cung cấp cho người trẻ các kỹ năng thực tiễn mà nhà tuyển dụng cần ngay."
      },
      {
        word: "evaluate",
        pos: "v",
        ipa: "/ɪˈvæl.ju.eɪt/",
        meaning: "đánh giá, chấm điểm",
        example: "Teachers use quizzes and projects to evaluate students' understanding.",
        exampleVi: "Giáo viên sử dụng các bài kiểm tra ngắn và dự án để đánh giá mức độ hiểu bài của học sinh."
      },
      {
        word: "lifelong learning",
        pos: "n",
        ipa: "/ˌlaɪf.lɒŋ ˈlɜː.nɪŋ/",
        meaning: "học tập suốt đời",
        example: "In a fast-changing world, lifelong learning keeps your career relevant.",
        exampleVi: "Trong một thế giới thay đổi nhanh chóng, học tập suốt đời giúp sự nghiệp của bạn không bị tụt hậu."
      }
      // 👉 Dán thêm 5 từ vựng về Giáo dục vào đây để đủ 20 từ
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 4: DU LỊCH & KHÁM PHÁ (ĐẦY ĐỦ 15 TỪ)
  // ==========================================================================
  {
    id: "travel",
    number: 4,
    titleVi: "Du lịch & Khám phá",
    titleEn: "Travel & Exploration",
    icon: "✈️",
    accent: "sky",
    targetCount: 20,
    words: [
      {
        word: "itinerary",
        pos: "n",
        ipa: "/aɪˈtɪn.ər.ər.i/",
        meaning: "lịch trình chuyến đi",
        example: "We planned a detailed five-day itinerary for our trip to Da Nang and Hoi An.",
        exampleVi: "Chúng tôi đã lên lịch trình chi tiết năm ngày cho chuyến đi Đà Nẵng và Hội An."
      },
      {
        word: "destination",
        pos: "n",
        ipa: "/ˌdes.tɪˈneɪ.ʃən/",
        meaning: "điểm đến du lịch",
        example: "Phu Quoc Island has become a popular tropical destination for international tourists.",
        exampleVi: "Đảo Phú Quốc đã trở thành điểm đến nhiệt đới nổi tiếng với du khách quốc tế."
      },
      {
        word: "accommodation",
        pos: "n",
        ipa: "/əˌkɒm.əˈdeɪ.ʃən/",
        meaning: "chỗ ở, nơi lưu trú",
        example: "Booking accommodation in advance saves a lot of money during peak season.",
        exampleVi: "Đặt chỗ ở trước giúp tiết kiệm rất nhiều tiền vào mùa du lịch cao điểm."
      },
      {
        word: "breathtaking",
        pos: "adj",
        ipa: "/ˈbreθˌteɪ.kɪŋ/",
        meaning: "đẹp ngoạn mục, đẹp đến nghẹt thở",
        example: "The sunrise over Ha Long Bay offered a truly breathtaking view.",
        exampleVi: "Bình minh trên vịnh Hạ Long mang đến một khung cảnh thực sự đẹp ngoạn mục."
      },
      {
        word: "backpacking",
        pos: "n",
        ipa: "/ˈbækˌpæk.ɪŋ/",
        meaning: "du lịch bụi, du lịch ba lô",
        example: "After graduation, they went backpacking across Southeast Asia for two months.",
        exampleVi: "Sau khi tốt nghiệp, họ đã đi du lịch bụi khắp Đông Nam Á trong hai tháng."
      },
      {
        word: "departure",
        pos: "n",
        ipa: "/dɪˈpɑː.tʃər/",
        meaning: "sự khởi hành",
        example: "Passengers should arrive at the airport two hours prior to departure.",
        exampleVi: "Hành khách nên có mặt tại sân bay hai tiếng trước giờ khởi hành."
      },
      {
        word: "souvenir",
        pos: "n",
        ipa: "/ˌsuː.vənˈɪər/",
        meaning: "quà lưu niệm",
        example: "I bought hand-painted silk lanterns as souvenirs for my family back home.",
        exampleVi: "Tôi đã mua những chiếc đèn lồng lụa vẽ tay làm quà lưu niệm cho gia đình ở quê nhà."
      },
      {
        word: "jet lag",
        pos: "n",
        ipa: "/ˈdʒet ˌlæɡ/",
        meaning: "sự mệt mỏi do lệch múi giờ",
        example: "Drinking plenty of water helps reduce jet lag after a long-haul flight.",
        exampleVi: "Uống nhiều nước giúp giảm mệt mỏi do lệch múi giờ sau chuyến bay đường dài."
      },
      {
        word: "picturesque",
        pos: "adj",
        ipa: "/ˌpɪk.tʃərˈesk/",
        meaning: "đẹp như tranh vẽ",
        example: "Sapa is famous for its picturesque terraced rice fields and misty mountains.",
        exampleVi: "Sa Pa nổi tiếng với những thửa ruộng bậc thang đẹp như tranh vẽ và núi non mờ sương."
      },
      {
        word: "hospitality",
        pos: "n",
        ipa: "/ˌhɒs.pɪˈtæl.ə.ti/",
        meaning: "lòng mến khách, sự hiếu khách",
        example: "Travelers always remember the genuine warmth and hospitality of local people.",
        exampleVi: "Du khách luôn nhớ mãi sự ấm áp chân thành và lòng mến khách của người dân địa phương."
      },
      {
        word: "excursion",
        pos: "n",
        ipa: "/ɪkˈskɜː.ʃən/",
        meaning: "chuyến du ngoạn ngắn ngày",
        example: "The resort organizes a guided boat excursion to nearby coral reefs every morning.",
        exampleVi: "Khu nghỉ dưỡng tổ chức chuyến du ngoạn bằng thuyền có hướng dẫn viên tới các rạn san hô mỗi sáng."
      },
      {
        word: "embark",
        pos: "v",
        ipa: "/ɪmˈbɑːk/",
        meaning: "lên tàu/máy bay; bắt đầu hành trình",
        example: "We are excited to embark on a road trip along the central coast.",
        exampleVi: "Chúng tôi rất hào hứng bắt đầu hành trình lái xe dọc theo bờ biển miền Trung."
      },
      {
        word: "off the beaten track",
        pos: "phr",
        ipa: "/ˌɒf ðə ˌbiː.tən ˈtræk/",
        meaning: "nơi hoang sơ, ít khách du lịch biết đến",
        example: "Instead of crowded beaches, we prefer exploring villages off the beaten track.",
        exampleVi: "Thay vì những bãi biển đông đúc, chúng tôi thích khám phá những ngôi làng ít người biết đến."
      },
      {
        word: "customs",
        pos: "n",
        ipa: "/ˈkʌs.təmz/",
        meaning: "hải quan; phong tục tập quán",
        example: "It only took ten minutes to clear customs and collect our luggage.",
        exampleVi: "Chỉ mất mười phút để làm thủ tục hải quan và lấy hành lý của chúng tôi."
      },
      {
        word: "wanderlust",
        pos: "n",
        ipa: "/ˈwɒn.də.lʌst/",
        meaning: "niềm đam mê xê dịch, khao khát du lịch",
        example: "Reading travel blogs always sparks my wanderlust and inspires new adventures.",
        exampleVi: "Đọc các blog du lịch luôn khơi dậy niềm đam mê xê dịch và truyền cảm hứng cho những chuyến phiêu lưu mới."
      }
      // 👉 Dán thêm 5 từ vựng về Du lịch & Khám phá vào đây để đủ 20 từ
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 5: SỨC KHỎE (5 TỪ MẪU — DÁN THÊM 15 TỪ ĐỂ ĐỦ 20 TỪ)
  // ==========================================================================
  {
    id: "health",
    number: 5,
    titleVi: "Sức khỏe",
    titleEn: "Health & Wellness",
    icon: "🩺",
    accent: "emerald",
    targetCount: 20,
    words: [
      {
        word: "symptom",
        pos: "n",
        ipa: "/ˈsɪmp.təm/",
        meaning: "triệu chứng bệnh",
        example: "A persistent cough and mild fever are common symptoms of the flu.",
        exampleVi: "Ho kéo dài và sốt nhẹ là những triệu chứng phổ biến của bệnh cúm."
      },
      {
        word: "immune system",
        pos: "n",
        ipa: "/ɪˈmjuːn ˌsɪs.təm/",
        meaning: "hệ miễn dịch",
        example: "Getting enough sleep every night helps strengthen your immune system.",
        exampleVi: "Ngủ đủ giấc mỗi đêm giúp tăng cường hệ miễn dịch của bạn."
      },
      {
        word: "prescription",
        pos: "n",
        ipa: "/prɪˈskrɪp.ʃən/",
        meaning: "đơn thuốc của bác sĩ",
        example: "You need a doctor's prescription to purchase antibiotics at this pharmacy.",
        exampleVi: "Bạn cần có đơn thuốc của bác sĩ để mua thuốc kháng sinh tại hiệu thuốc này."
      },
      {
        word: "nutritious",
        pos: "adj",
        ipa: "/njuːˈtrɪʃ.əs/",
        meaning: "giàu dinh dưỡng, bổ dưỡng",
        example: "Preparing a nutritious breakfast takes only ten minutes and boosts your energy.",
        exampleVi: "Chuẩn bị một bữa sáng giàu dinh dưỡng chỉ mất mười phút và giúp tăng năng lượng."
      },
      {
        word: "sedentary",
        pos: "adj",
        ipa: "/ˈsed.ən.tər.i/",
        meaning: "ít vận động, ngồi nhiều",
        example: "A sedentary lifestyle increases the risk of back pain and heart disease.",
        exampleVi: "Lối sống ít vận động làm tăng nguy cơ đau lưng và các bệnh tim mạch."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "SỨC KHỎE" TẠI ĐÂY (tối đa 15 từ nữa để đủ 20 từ)
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 6: CÔNG NGHỆ
  // ==========================================================================
  {
    id: "technology",
    number: 6,
    titleVi: "Công nghệ",
    titleEn: "Technology",
    icon: "💻",
    accent: "cyan",
    targetCount: 20,
    words: [
      {
        word: "innovation",
        pos: "n",
        ipa: "/ˌɪn.əˈveɪ.ʃən/",
        meaning: "sự đổi mới, sáng kiến công nghệ",
        example: "Continuous innovation has transformed how people communicate across the globe.",
        exampleVi: "Sự đổi mới liên tục đã thay đổi hoàn toàn cách con người giao tiếp trên toàn cầu."
      },
      {
        word: "artificial intelligence",
        pos: "n",
        ipa: "/ˌɑː.tɪ.fɪʃ.əl ɪnˈtel.ɪ.dʒəns/",
        meaning: "trí tuệ nhân tạo (AI)",
        example: "Artificial intelligence is now widely used in healthcare diagnostics and education.",
        exampleVi: "Trí tuệ nhân tạo hiện được ứng dụng rộng rãi trong chẩn đoán y tế và giáo dục."
      },
      {
        word: "cybersecurity",
        pos: "n",
        ipa: "/ˌsaɪ.bə.sɪˈkjʊə.rə.ti/",
        meaning: "an ninh mạng",
        example: "Strong passwords and two-factor authentication are vital for cybersecurity.",
        exampleVi: "Mật khẩu mạnh và xác thực hai yếu tố rất quan trọng đối với an ninh mạng."
      },
      {
        word: "cutting-edge",
        pos: "adj",
        ipa: "/ˌkʌt.ɪŋ ˈedʒ/",
        meaning: "tiên tiến nhất, hiện đại bậc nhất",
        example: "The laboratory is equipped with cutting-edge robotics and sensor systems.",
        exampleVi: "Phòng thí nghiệm được trang bị hệ thống robot và cảm biến tiên tiến bậc nhất."
      },
      {
        word: "automate",
        pos: "v",
        ipa: "/ˈɔː.tə.meɪt/",
        meaning: "tự động hóa",
        example: "New software allows small businesses to automate repetitive invoicing tasks.",
        exampleVi: "Phần mềm mới cho phép các doanh nghiệp nhỏ tự động hóa công việc xuất hóa đơn lặp đi lặp lại."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "CÔNG NGHỆ" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 7: MÔI TRƯỜNG
  // ==========================================================================
  {
    id: "environment",
    number: 7,
    titleVi: "Môi trường",
    titleEn: "Environment",
    icon: "🌿",
    accent: "green",
    targetCount: 20,
    words: [
      {
        word: "sustainable",
        pos: "adj",
        ipa: "/səˈsteɪ.nə.bəl/",
        meaning: "bền vững, thân thiện với môi trường",
        example: "Consumers are increasingly choosing brands that use sustainable packaging.",
        exampleVi: "Người tiêu dùng ngày càng ưu tiên các thương hiệu sử dụng bao bì bền vững."
      },
      {
        word: "renewable energy",
        pos: "n",
        ipa: "/rɪˌnjuː.ə.bəl ˈen.ə.dʒi/",
        meaning: "năng lượng tái tạo",
        example: "Solar and wind power are the fastest-growing sources of renewable energy.",
        exampleVi: "Điện mặt trời và điện gió là những nguồn năng lượng tái tạo phát triển nhanh nhất."
      },
      {
        word: "carbon footprint",
        pos: "n",
        ipa: "/ˌkɑː.bən ˈfʊt.prɪnt/",
        meaning: "lượng khí thải carbon",
        example: "Cycling to work is an effective way to shrink your daily carbon footprint.",
        exampleVi: "Đạp xe đi làm là một cách hiệu quả để giảm lượng khí thải carbon hằng ngày của bạn."
      },
      {
        word: "deforestation",
        pos: "n",
        ipa: "/diːˌfɒr.ɪˈsteɪ.ʃən/",
        meaning: "nạn phá rừng",
        example: "Strict laws are needed to halt deforestation and protect wildlife habitats.",
        exampleVi: "Cần có luật pháp nghiêm khắc để ngăn chặn nạn phá rừng và bảo vệ môi trường sống của động vật hoang dã."
      },
      {
        word: "biodegradable",
        pos: "adj",
        ipa: "/ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl/",
        meaning: "có thể phân hủy sinh học",
        example: "The café replaced plastic straws with biodegradable bamboo alternatives.",
        exampleVi: "Quán cà phê đã thay thế ống hút nhựa bằng ống hút tre có thể phân hủy sinh học."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "MÔI TRƯỜNG" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 8: ẨM THỰC
  // ==========================================================================
  {
    id: "food",
    number: 8,
    titleVi: "Ẩm thực",
    titleEn: "Food & Cuisine",
    icon: "🍜",
    accent: "orange",
    targetCount: 20,
    words: [
      {
        word: "cuisine",
        pos: "n",
        ipa: "/kwɪˈziːn/",
        meaning: "nền ẩm thực, phong cách nấu ăn",
        example: "Vietnamese cuisine is celebrated worldwide for its fresh herbs and balanced flavors.",
        exampleVi: "Ẩm thực Việt Nam được ca ngợi khắp thế giới nhờ rau thơm tươi và hương vị cân bằng."
      },
      {
        word: "ingredient",
        pos: "n",
        ipa: "/ɪnˈɡriː.di.ənt/",
        meaning: "nguyên liệu, thành phần món ăn",
        example: "Good chefs always start with fresh, locally sourced ingredients.",
        exampleVi: "Những đầu bếp giỏi luôn bắt đầu với nguồn nguyên liệu tươi ngon từ địa phương."
      },
      {
        word: "mouthwatering",
        pos: "adj",
        ipa: "/ˈmaʊθˌwɔː.tər.ɪŋ/",
        meaning: "ngon chảy nước miếng, hấp dẫn",
        example: "The bakery filled the whole street with the mouthwatering aroma of warm bread.",
        exampleVi: "Tiệm bánh lan tỏa khắp con phố mùi thơm hấp dẫn khó cưỡng của bánh mì mới nướng."
      },
      {
        word: "specialty",
        pos: "n",
        ipa: "/ˈspeʃ.əl.ti/",
        meaning: "đặc sản, món tủ",
        example: "Cao Lau is a famous local specialty you must try when visiting Hoi An.",
        exampleVi: "Cao lầu là một đặc sản địa phương nổi tiếng bạn nhất định phải thử khi đến Hội An."
      },
      {
        word: "appetite",
        pos: "n",
        ipa: "/ˈæp.ə.taɪt/",
        meaning: "sự ngon miệng, cảm giác thèm ăn",
        example: "A brisk morning walk along the beach always gives me a huge appetite.",
        exampleVi: "Đi bộ nhanh dọc bãi biển vào buổi sáng luôn giúp tôi ăn rất ngon miệng."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "ẨM THỰC" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 9: MUA SẮM
  // ==========================================================================
  {
    id: "shopping",
    number: 9,
    titleVi: "Mua sắm",
    titleEn: "Shopping",
    icon: "🛍️",
    accent: "pink",
    targetCount: 20,
    words: [
      {
        word: "bargain",
        pos: "n",
        ipa: "/ˈbɑː.ɡɪn/",
        meaning: "món hời; (v) mặc cả",
        example: "Buying this winter jacket at fifty percent off was a real bargain.",
        exampleVi: "Mua chiếc áo khoác mùa đông này với giá giảm năm mươi phần trăm quả là một món hời."
      },
      {
        word: "receipt",
        pos: "n",
        ipa: "/rɪˈsiːt/",
        meaning: "hóa đơn, biên lai mua hàng",
        example: "Please keep your receipt in case you want to exchange the item later.",
        exampleVi: "Vui lòng giữ lại hóa đơn phòng trường hợp bạn muốn đổi hàng sau này."
      },
      {
        word: "refund",
        pos: "n",
        ipa: "/ˈriː.fʌnd/",
        meaning: "sự hoàn tiền",
        example: "The online store issued a full refund because the package arrived damaged.",
        exampleVi: "Cửa hàng trực tuyến đã hoàn tiền đầy đủ vì kiện hàng bị hư hại khi giao tới."
      },
      {
        word: "impulse buy",
        pos: "n",
        ipa: "/ˈɪm.pʌls baɪ/",
        meaning: "mua sắm bốc đồng (không có kế hoạch)",
        example: "Making a shopping list before going to the mall helps avoid impulse buys.",
        exampleVi: "Lập danh sách mua sắm trước khi đến trung tâm thương mại giúp tránh mua sắm bốc đồng."
      },
      {
        word: "affordable",
        pos: "adj",
        ipa: "/əˈfɔː.də.bəl/",
        meaning: "giá cả phải chăng, hợp túi tiền",
        example: "This local brand offers stylish sportswear at very affordable prices.",
        exampleVi: "Thương hiệu nội địa này cung cấp đồ thể thao thời trang với mức giá rất phải chăng."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "MUA SẮM" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 10: THỜI TIẾT
  // ==========================================================================
  {
    id: "weather",
    number: 10,
    titleVi: "Thời tiết",
    titleEn: "Weather",
    icon: "⛅",
    accent: "amber",
    targetCount: 20,
    words: [
      {
        word: "forecast",
        pos: "n",
        ipa: "/ˈfɔː.kɑːst/",
        meaning: "dự báo thời tiết",
        example: "According to the weather forecast, heavy showers are expected this afternoon.",
        exampleVi: "Theo dự báo thời tiết, chiều nay dự kiến sẽ có mưa rào lớn."
      },
      {
        word: "humid",
        pos: "adj",
        ipa: "/ˈhjuː.mɪd/",
        meaning: "ẩm ướt, nồm ẩm",
        example: "Summer days in tropical regions can feel extremely hot and humid.",
        exampleVi: "Những ngày hè ở vùng nhiệt đới có thể rất nóng bức và ẩm ướt."
      },
      {
        word: "drizzle",
        pos: "n",
        ipa: "/ˈdrɪz.əl/",
        meaning: "mưa phùn, mưa bụi",
        example: "A light morning drizzle made the quiet streets of Hanoi feel poetic.",
        exampleVi: "Cơn mưa phùn nhẹ buổi sáng khiến những con phố yên bình của Hà Nội thật nên thơ."
      },
      {
        word: "scorching",
        pos: "adj",
        ipa: "/ˈskɔː.tʃɪŋ/",
        meaning: "nóng như thiêu đốt",
        example: "Remember to wear sunscreen and drink water during the scorching afternoon heat.",
        exampleVi: "Hãy nhớ thoa kem chống nắng và uống nước trong cái nắng như thiêu đốt buổi chiều."
      },
      {
        word: "breeze",
        pos: "n",
        ipa: "/briːz/",
        meaning: "làn gió nhẹ mát mẻ",
        example: "A gentle sea breeze cooled us down as we watched the sunset.",
        exampleVi: "Một làn gió biển nhẹ làm chúng tôi mát mẻ hơn khi ngắm hoàng hôn."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "THỜI TIẾT" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 11: THỂ THAO
  // ==========================================================================
  {
    id: "sports",
    number: 11,
    titleVi: "Thể thao",
    titleEn: "Sports & Fitness",
    icon: "⚽",
    accent: "lime",
    targetCount: 20,
    words: [
      {
        word: "stamina",
        pos: "n",
        ipa: "/ˈstæm.ɪ.nə/",
        meaning: "sức bền, thể lực dẻo dai",
        example: "Long-distance running requires months of training to build proper stamina.",
        exampleVi: "Chạy đường dài đòi hỏi nhiều tháng tập luyện để xây dựng sức bền vững chắc."
      },
      {
        word: "tournament",
        pos: "n",
        ipa: "/ˈtʊə.nə.mənt/",
        meaning: "giải đấu thể thao",
        example: "Sixteen national teams will compete in the regional football tournament.",
        exampleVi: "Mười sáu đội tuyển quốc gia sẽ tranh tài tại giải bóng đá khu vực."
      },
      {
        word: "sportsmanship",
        pos: "n",
        ipa: "/ˈspɔːts.mən.ʃɪp/",
        meaning: "tinh thần thượng võ, chơi đẹp",
        example: "The audience applauded the players for displaying outstanding sportsmanship.",
        exampleVi: "Khán giả vỗ tay khen ngợi các cầu thủ vì đã thể hiện tinh thần thể thao cao đẹp."
      },
      {
        word: "warm-up",
        pos: "n",
        ipa: "/ˈwɔːm.ʌp/",
        meaning: "bài khởi động trước khi tập",
        example: "Never skip a ten-minute warm-up if you want to prevent muscle injuries.",
        exampleVi: "Đừng bao giờ bỏ qua mười phút khởi động nếu bạn muốn phòng tránh chấn thương cơ."
      },
      {
        word: "opponent",
        pos: "n",
        ipa: "/əˈpəʊ.nənt/",
        meaning: "đối thủ thi đấu",
        example: "She studied her opponent's serving style carefully before the tennis final.",
        exampleVi: "Cô ấy đã nghiên cứu kỹ lối giao bóng của đối thủ trước trận chung kết quần vợt."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "THỂ THAO" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 12: GIẢI TRÍ
  // ==========================================================================
  {
    id: "entertainment",
    number: 12,
    titleVi: "Giải trí",
    titleEn: "Entertainment",
    icon: "🎬",
    accent: "purple",
    targetCount: 20,
    words: [
      {
        word: "blockbuster",
        pos: "n",
        ipa: "/ˈblɒkˌbʌs.tər/",
        meaning: "phim bom tấn",
        example: "The summer blockbuster broke box office records within its opening weekend.",
        exampleVi: "Bộ phim bom tấn mùa hè đã phá kỷ lục phòng vé ngay trong tuần đầu công chiếu."
      },
      {
        word: "soundtrack",
        pos: "n",
        ipa: "/ˈsaʊnd.træk/",
        meaning: "nhạc phim",
        example: "I love listening to the movie's orchestral soundtrack while studying.",
        exampleVi: "Tôi thích nghe nhạc phim giao hưởng của bộ phim đó trong lúc học bài."
      },
      {
        word: "binge-watch",
        pos: "v",
        ipa: "/ˈbɪndʒ.wɒtʃ/",
        meaning: "cày phim liên tục nhiều tập",
        example: "We stayed up all Saturday night to binge-watch the new mystery series.",
        exampleVi: "Chúng tôi thức trắng tối thứ Bảy để cày trọn bộ phim trinh thám mới."
      },
      {
        word: "captivating",
        pos: "adj",
        ipa: "/ˈkæp.tɪ.veɪ.tɪŋ/",
        meaning: "lôi cuốn, mê hoặc",
        example: "The live acoustic concert delivered a truly captivating performance.",
        exampleVi: "Buổi hòa nhạc acoustic trực tiếp đã mang đến một màn trình diễn thực sự lôi cuốn."
      },
      {
        word: "unwind",
        pos: "v",
        ipa: "/ʌnˈwaɪnd/",
        meaning: "thư giãn, xả hơi sau căng thẳng",
        example: "Playing board games with friends is my favorite way to unwind on Fridays.",
        exampleVi: "Chơi trò chơi bàn cờ cùng bạn bè là cách thư giãn yêu thích của tôi vào mỗi tối thứ Sáu."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "GIẢI TRÍ" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 13: CẢM XÚC
  // ==========================================================================
  {
    id: "emotions",
    number: 13,
    titleVi: "Cảm xúc",
    titleEn: "Emotions & Feelings",
    icon: "💛",
    accent: "rose",
    targetCount: 20,
    words: [
      {
        word: "overwhelmed",
        pos: "adj",
        ipa: "/ˌəʊ.vəˈwelmd/",
        meaning: "choáng ngợp, quá tải cảm xúc",
        example: "She felt overwhelmed with gratitude when her friends threw a surprise party.",
        exampleVi: "Cô ấy cảm thấy vỡ òa trong lòng biết ơn khi bạn bè tổ chức tiệc bất ngờ."
      },
      {
        word: "anxious",
        pos: "adj",
        ipa: "/ˈæŋk.ʃəs/",
        meaning: "lo âu, bồn chồn",
        example: "It is completely normal to feel a bit anxious before an important job interview.",
        exampleVi: "Cảm thấy hơi lo âu trước một buổi phỏng vấn xin việc quan trọng là điều hoàn toàn bình thường."
      },
      {
        word: "ecstatic",
        pos: "adj",
        ipa: "/ɪkˈstæt.ɪk/",
        meaning: "vui sướng tột độ, ngất ngây",
        example: "He was ecstatic when he saw his high score on the official exam report.",
        exampleVi: "Anh ấy vui sướng tột độ khi thấy điểm số cao trên bảng kết quả thi chính thức."
      },
      {
        word: "empathy",
        pos: "n",
        ipa: "/ˈem.pə.θi/",
        meaning: "sự đồng cảm, thấu hiểu",
        example: "Reading literature helps develop deeper empathy for people from diverse backgrounds.",
        exampleVi: "Đọc sách văn học giúp phát triển sự đồng cảm sâu sắc hơn với những người đến từ nhiều hoàn cảnh khác nhau."
      },
      {
        word: "nostalgic",
        pos: "adj",
        ipa: "/nɒsˈtæl.dʒɪk/",
        meaning: "hoài niệm, nhớ về quá khứ",
        example: "Hearing that old song made everyone feel warm and nostalgic about high school.",
        exampleVi: "Nghe lại bài hát cũ đó khiến ai nấy đều thấy ấm áp và hoài niệm về thời trung học."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "CẢM XÚC" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 14: NHÀ CỬA
  // ==========================================================================
  {
    id: "home",
    number: 14,
    titleVi: "Nhà cửa",
    titleEn: "Home & Housing",
    icon: "🏡",
    accent: "teal",
    targetCount: 20,
    words: [
      {
        word: "spacious",
        pos: "adj",
        ipa: "/ˈspeɪ.ʃəs/",
        meaning: "rộng rãi, thoáng đãng",
        example: "The apartment features a spacious living room filled with natural sunlight.",
        exampleVi: "Căn hộ sở hữu phòng khách rộng rãi tràn ngập ánh sáng tự nhiên."
      },
      {
        word: "renovate",
        pos: "v",
        ipa: "/ˈren.ə.veɪt/",
        meaning: "cải tạo, tu sửa nhà cửa",
        example: "They decided to renovate the old kitchen with minimalist wooden cabinets.",
        exampleVi: "Họ quyết định cải tạo căn bếp cũ với hệ tủ gỗ theo phong cách tối giản."
      },
      {
        word: "cozy",
        pos: "adj",
        ipa: "/ˈkəʊ.zi/",
        meaning: "ấm cúng, dễ chịu",
        example: "A soft rug and warm lamps can turn any small bedroom into a cozy retreat.",
        exampleVi: "Một tấm thảm mềm và đèn ánh sáng vàng có thể biến mọi phòng ngủ nhỏ thành góc nghỉ ấm cúng."
      },
      {
        word: "appliance",
        pos: "n",
        ipa: "/əˈplaɪ.əns/",
        meaning: "thiết bị gia dụng",
        example: "Energy-efficient kitchen appliances help lower monthly electricity bills.",
        exampleVi: "Các thiết bị nhà bếp tiết kiệm năng lượng giúp giảm hóa đơn tiền điện hằng tháng."
      },
      {
        word: "mortgage",
        pos: "n",
        ipa: "/ˈmɔː.ɡɪdʒ/",
        meaning: "khoản vay thế chấp mua nhà",
        example: "The young couple saved diligently for five years before applying for a mortgage.",
        exampleVi: "Cặp vợ chồng trẻ đã tiết kiệm chăm chỉ suốt năm năm trước khi làm hồ sơ vay mua nhà."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "NHÀ CỬA" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 15: THỜI TRANG
  // ==========================================================================
  {
    id: "fashion",
    number: 15,
    titleVi: "Thời trang",
    titleEn: "Fashion & Style",
    icon: "👗",
    accent: "fuchsia",
    targetCount: 20,
    words: [
      {
        word: "outfit",
        pos: "n",
        ipa: "/ˈaʊt.fɪt/",
        meaning: "bộ trang phục",
        example: "She chose a smart casual outfit for the networking event.",
        exampleVi: "Cô ấy chọn một bộ trang phục thanh lịch mà thoải mái cho sự kiện giao lưu."
      },
      {
        word: "timeless",
        pos: "adj",
        ipa: "/ˈtaɪm.ləs/",
        meaning: "vượt thời gian, không bao giờ lỗi mốt",
        example: "A well-tailored white shirt is a timeless piece in any wardrobe.",
        exampleVi: "Một chiếc áo sơ mi trắng cắt may chuẩn form là món đồ không bao giờ lỗi mốt trong mọi tủ đồ."
      },
      {
        word: "accessory",
        pos: "n",
        ipa: "/əkˈses.ər.i/",
        meaning: "phụ kiện thời trang",
        example: "Minimalist accessories like a classic watch can elevate a simple look.",
        exampleVi: "Những phụ kiện tối giản như chiếc đồng hồ cổ điển có thể nâng tầm bộ đồ đơn giản."
      },
      {
        word: "fabric",
        pos: "n",
        ipa: "/ˈfæb.rɪk/",
        meaning: "chất liệu vải",
        example: "Breathable linen fabric is ideal for staying cool in hot weather.",
        exampleVi: "Chất liệu vải lanh thoáng khí rất lý tưởng để giữ mát trong thời tiết nóng bức."
      },
      {
        word: "trendy",
        pos: "adj",
        ipa: "/ˈtren.di/",
        meaning: "hợp thời trang, bắt kịp xu hướng",
        example: "Local thrift stores are great places to find unique and trendy pieces.",
        exampleVi: "Các cửa hàng đồ secondhand địa phương là nơi tuyệt vời để tìm những món đồ độc đáo và hợp xu hướng."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "THỜI TRANG" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 16: GIAO THÔNG
  // ==========================================================================
  {
    id: "transportation",
    number: 16,
    titleVi: "Giao thông",
    titleEn: "Transportation",
    icon: "🚆",
    accent: "slate",
    targetCount: 20,
    words: [
      {
        word: "commute",
        pos: "v",
        ipa: "/kəˈmjuːt/",
        meaning: "đi làm / đi học hằng ngày",
        example: "Thousands of office workers commute into the city center by metro every morning.",
        exampleVi: "Hàng nghìn nhân viên văn phòng đi làm vào trung tâm thành phố bằng tàu điện mỗi sáng."
      },
      {
        word: "congestion",
        pos: "n",
        ipa: "/kənˈdʒes.tʃən/",
        meaning: "sự ùn tắc giao thông",
        example: "Expanding public transit is the most sustainable solution to traffic congestion.",
        exampleVi: "Mở rộng giao thông công cộng là giải pháp bền vững nhất cho tình trạng ùn tắc giao thông."
      },
      {
        word: "pedestrian",
        pos: "n",
        ipa: "/pəˈdes.tri.ən/",
        meaning: "người đi bộ",
        example: "Drivers must always slow down and give way to pedestrians at crosswalks.",
        exampleVi: "Người lái xe luôn phải giảm tốc độ và nhường đường cho người đi bộ tại vạch kẻ đường."
      },
      {
        word: "rush hour",
        pos: "n",
        ipa: "/ˈrʌʃ ˌaʊər/",
        meaning: "giờ cao điểm",
        example: "Leaving thirty minutes earlier helps me completely avoid the morning rush hour.",
        exampleVi: "Đi sớm hơn ba mươi phút giúp tôi tránh hoàn toàn giờ cao điểm buổi sáng."
      },
      {
        word: "infrastructure",
        pos: "n",
        ipa: "/ˈɪn.frəˌstrʌk.tʃər/",
        meaning: "cơ sở hạ tầng",
        example: "Modern transport infrastructure connects rural provinces to major economic hubs.",
        exampleVi: "Cơ sở hạ tầng giao thông hiện đại kết nối các tỉnh nông thôn với các trung tâm kinh tế lớn."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "GIAO THÔNG" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 17: TIỀN BẠC & TÀI CHÍNH
  // ==========================================================================
  {
    id: "finance",
    number: 17,
    titleVi: "Tiền bạc & Tài chính",
    titleEn: "Money & Finance",
    icon: "💰",
    accent: "emerald",
    targetCount: 20,
    words: [
      {
        word: "budget",
        pos: "n",
        ipa: "/ˈbʌdʒ.ɪt/",
        meaning: "ngân sách, kế hoạch chi tiêu",
        example: "Tracking your monthly expenses is the first step to sticking to a budget.",
        exampleVi: "Theo dõi chi tiêu hằng tháng là bước đầu tiên để tuân thủ ngân sách."
      },
      {
        word: "inflation",
        pos: "n",
        ipa: "/ɪnˈfleɪ.ʃən/",
        meaning: "lạm phát",
        example: "High inflation reduces the purchasing power of everyday savings.",
        exampleVi: "Lạm phát cao làm giảm sức mua của các khoản tiền tiết kiệm thông thường."
      },
      {
        word: "investment",
        pos: "n",
        ipa: "/ɪnˈvest.mənt/",
        meaning: "sự đầu tư, khoản đầu tư",
        example: "Learning a foreign language is one of the smartest long-term investments.",
        exampleVi: "Học một ngoại ngữ là một trong những khoản đầu tư dài hạn thông minh nhất."
      },
      {
        word: "savings",
        pos: "n",
        ipa: "/ˈseɪ.vɪŋz/",
        meaning: "tiền tiết kiệm",
        example: "Financial advisors recommend keeping at least six months of living costs in savings.",
        exampleVi: "Các cố vấn tài chính khuyên nên giữ ít nhất sáu tháng chi phí sinh hoạt trong quỹ tiết kiệm."
      },
      {
        word: "expense",
        pos: "n",
        ipa: "/ɪkˈspens/",
        meaning: "chi phí, khoản chi tiêu",
        example: "Cooking at home regularly cuts down significantly on daily food expenses.",
        exampleVi: "Thường xuyên nấu ăn tại nhà giúp cắt giảm đáng kể chi phí ăn uống hằng ngày."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "TIỀN BẠC & TÀI CHÍNH" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 18: ĐỘNG VẬT
  // ==========================================================================
  {
    id: "animals",
    number: 18,
    titleVi: "Động vật",
    titleEn: "Animals & Wildlife",
    icon: "🐾",
    accent: "amber",
    targetCount: 20,
    words: [
      {
        word: "endangered",
        pos: "adj",
        ipa: "/ɪnˈdeɪn.dʒəd/",
        meaning: "có nguy cơ tuyệt chủng",
        example: "National parks play a critical role in protecting endangered species.",
        exampleVi: "Các vườn quốc gia đóng vai trò then chốt trong việc bảo vệ các loài có nguy cơ tuyệt chủng."
      },
      {
        word: "habitat",
        pos: "n",
        ipa: "/ˈhæb.ɪ.tæt/",
        meaning: "môi trường sống tự nhiên",
        example: "Coral reefs provide a vibrant habitat for thousands of marine creatures.",
        exampleVi: "Các rạn san hô mang lại môi trường sống phong phú cho hàng nghìn sinh vật biển."
      },
      {
        word: "predator",
        pos: "n",
        ipa: "/ˈpred.ə.tər/",
        meaning: "động vật săn mồi",
        example: "Owls are silent nocturnal predators with extraordinary eyesight.",
        exampleVi: "Cú mèo là loài săn mồi về đêm lặng lẽ với thị lực phi thường."
      },
      {
        word: "migrate",
        pos: "v",
        ipa: "/maɪˈɡreɪt/",
        meaning: "di cư (theo mùa)",
        example: "Every autumn, flocks of birds migrate south in search of warmer climates.",
        exampleVi: "Mỗi mùa thu, những đàn chim di cư về phương nam để tìm kiếm khí hậu ấm áp hơn."
      },
      {
        word: "domesticated",
        pos: "adj",
        ipa: "/dəˈmes.tɪ.keɪ.tɪd/",
        meaning: "được thuần hóa",
        example: "Dogs were among the very first animals to be domesticated by humans.",
        exampleVi: "Chó là một trong những loài động vật đầu tiên được con người thuần hóa."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "ĐỘNG VẬT" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 19: THIÊN NHIÊN
  // ==========================================================================
  {
    id: "nature",
    number: 19,
    titleVi: "Thiên nhiên",
    titleEn: "Nature & Landscapes",
    icon: "🏔️",
    accent: "green",
    targetCount: 20,
    words: [
      {
        word: "landscape",
        pos: "n",
        ipa: "/ˈlænd.skeɪp/",
        meaning: "phong cảnh, cảnh quan thiên nhiên",
        example: "Ninh Binh is renowned for its dramatic limestone landscape and winding rivers.",
        exampleVi: "Ninh Bình nổi tiếng với cảnh quan núi đá vôi hùng vĩ và những dòng sông uốn lượn."
      },
      {
        word: "ecosystem",
        pos: "n",
        ipa: "/ˈiː.kəʊˌsɪs.təm/",
        meaning: "hệ sinh thái",
        example: "Mangrove forests form a delicate ecosystem that shields coastlines from storms.",
        exampleVi: "Rừng ngập mặn tạo nên hệ sinh thái mong manh giúp che chắn bờ biển khỏi bão tố."
      },
      {
        word: "biodiversity",
        pos: "n",
        ipa: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/",
        meaning: "sự đa dạng sinh học",
        example: "Tropical rainforests hold more than half of the planet's biodiversity.",
        exampleVi: "Rừng mưa nhiệt đới chứa hơn một nửa sự đa dạng sinh học của cả hành tinh."
      },
      {
        word: "tranquil",
        pos: "adj",
        ipa: "/ˈtræŋ.kwɪl/",
        meaning: "yên bình, tĩnh lặng",
        example: "Early morning by the lake is the most tranquil time of the entire day.",
        exampleVi: "Buổi sáng sớm bên mặt hồ là khoảnh khắc yên bình nhất trong cả ngày."
      },
      {
        word: "phenomenon",
        pos: "n",
        ipa: "/fəˈnɒm.ɪ.nən/",
        meaning: "hiện tượng tự nhiên",
        example: "The Northern Lights are a breathtaking natural phenomenon visible near the Arctic.",
        exampleVi: "Cực quang là một hiện tượng thiên nhiên tuyệt đẹp có thể ngắm nhìn gần vùng Bắc Cực."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "THIÊN NHIÊN" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 20: VĂN HÓA & LỄ HỘI
  // ==========================================================================
  {
    id: "culture",
    number: 20,
    titleVi: "Văn hóa & Lễ hội",
    titleEn: "Culture & Festivals",
    icon: "🏮",
    accent: "red",
    targetCount: 20,
    words: [
      {
        word: "heritage",
        pos: "n",
        ipa: "/ˈher.ɪ.tɪdʒ/",
        meaning: "di sản văn hóa",
        example: "Preserving traditional music is vital to keeping our cultural heritage alive.",
        exampleVi: "Bảo tồn âm nhạc truyền thống rất quan trọng để giữ gìn di sản văn hóa sống mãi."
      },
      {
        word: "ritual",
        pos: "n",
        ipa: "/ˈrɪtʃ.u.əl/",
        meaning: "nghi lễ, nghi thức truyền thống",
        example: "Preparing five-fruit trays is a cherished ritual before Lunar New Year.",
        exampleVi: "Bày mâm ngũ quả là một nghi thức trân quý trước dịp Tết Nguyên đán."
      },
      {
        word: "diversity",
        pos: "n",
        ipa: "/daɪˈvɜː.sə.ti/",
        meaning: "sự đa dạng (văn hóa, sắc tộc)",
        example: "International food festivals celebrate the rich cultural diversity of the city.",
        exampleVi: "Các lễ hội ẩm thực quốc tế tôn vinh sự đa dạng văn hóa phong phú của thành phố."
      },
      {
        word: "commemorate",
        pos: "v",
        ipa: "/kəˈmem.ə.reɪt/",
        meaning: "tưởng niệm, kỷ niệm sự kiện trọng đại",
        example: "People gather nationwide each spring to commemorate the Hung Kings.",
        exampleVi: "Người dân khắp cả nước tụ hội mỗi mùa xuân để tưởng nhớ các Vua Hùng."
      },
      {
        word: "festive",
        pos: "adj",
        ipa: "/ˈfes.tɪv/",
        meaning: "mang không khí lễ hội, rộn ràng",
        example: "Colorful lanterns and flower markets create a joyful festive atmosphere.",
        exampleVi: "Đèn lồng rực rỡ và chợ hoa tạo nên một bầu không khí lễ hội tràn đầy niềm vui."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "VĂN HÓA & LỄ HỘI" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 21: PHÁP LUẬT & XÃ HỘI
  // ==========================================================================
  {
    id: "law",
    number: 21,
    titleVi: "Pháp luật & Xã hội",
    titleEn: "Law & Society",
    icon: "⚖️",
    accent: "indigo",
    targetCount: 20,
    words: [
      {
        word: "regulation",
        pos: "n",
        ipa: "/ˌreɡ.jəˈleɪ.ʃən/",
        meaning: "quy định, điều lệ",
        example: "All factories must comply with strict environmental safety regulations.",
        exampleVi: "Mọi nhà máy đều phải tuân thủ các quy định nghiêm ngặt về an toàn môi trường."
      },
      {
        word: "justice",
        pos: "n",
        ipa: "/ˈdʒʌs.tɪs/",
        meaning: "công lý, sự công bằng",
        example: "An independent court system ensures fair justice for every citizen.",
        exampleVi: "Một hệ thống tòa án độc lập đảm bảo công lý công bằng cho mọi công dân."
      },
      {
        word: "community",
        pos: "n",
        ipa: "/kəˈmjuː.nə.ti/",
        meaning: "cộng đồng",
        example: "Weekend cleanup drives bring the entire neighborhood community closer together.",
        exampleVi: "Các buổi dọn vệ sinh cuối tuần giúp gắn kết cả cộng đồng khu dân cư lại gần nhau hơn."
      },
      {
        word: "welfare",
        pos: "n",
        ipa: "/ˈwel.feər/",
        meaning: "phúc lợi xã hội",
        example: "Public healthcare and education are essential pillars of social welfare.",
        exampleVi: "Y tế công và giáo dục là những trụ cột thiết yếu của phúc lợi xã hội."
      },
      {
        word: "enforce",
        pos: "v",
        ipa: "/ɪnˈfɔːs/",
        meaning: "thi hành, thực thi (luật pháp)",
        example: "Traffic police strictly enforce helmet laws to reduce road accidents.",
        exampleVi: "Cảnh sát giao thông thực thi nghiêm ngặt luật đội mũ bảo hiểm để giảm tai nạn đường bộ."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "PHÁP LUẬT & XÃ HỘI" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 22: KHOA HỌC
  // ==========================================================================
  {
    id: "science",
    number: 22,
    titleVi: "Khoa học",
    titleEn: "Science & Discovery",
    icon: "🔬",
    accent: "blue",
    targetCount: 20,
    words: [
      {
        word: "hypothesis",
        pos: "n",
        ipa: "/haɪˈpɒθ.ə.sɪs/",
        meaning: "giả thuyết khoa học",
        example: "Scientists conducted multiple experiments to test their initial hypothesis.",
        exampleVi: "Các nhà khoa học đã tiến hành nhiều thí nghiệm để kiểm chứng giả thuyết ban đầu."
      },
      {
        word: "breakthrough",
        pos: "n",
        ipa: "/ˈbreɪk.θruː/",
        meaning: "bước đột phá",
        example: "The new vaccine represents a major medical breakthrough in preventing the virus.",
        exampleVi: "Loại vắc-xin mới đánh dấu một bước đột phá y học lớn trong việc phòng ngừa vi-rút."
      },
      {
        word: "evidence",
        pos: "n",
        ipa: "/ˈev.ɪ.dəns/",
        meaning: "bằng chứng, chứng cứ",
        example: "There is clear scientific evidence that regular exercise improves memory.",
        exampleVi: "Có bằng chứng khoa học rõ ràng cho thấy tập thể dục thường xuyên giúp cải thiện trí nhớ."
      },
      {
        word: "experiment",
        pos: "n",
        ipa: "/ɪkˈsper.ɪ.mənt/",
        meaning: "thí nghiệm, cuộc thử nghiệm",
        example: "Hands-on chemistry experiments make science lessons far more engaging.",
        exampleVi: "Những thí nghiệm hóa học thực hành giúp các tiết khoa học trở nên hấp dẫn hơn nhiều."
      },
      {
        word: "analyze",
        pos: "v",
        ipa: "/ˈæn.ə.laɪz/",
        meaning: "phân tích",
        example: "Researchers analyze satellite images to monitor changes in sea levels.",
        exampleVi: "Các nhà nghiên cứu phân tích ảnh vệ tinh để theo dõi sự thay đổi của mực nước biển."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "KHOA HỌC" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 23: NGHỆ THUẬT
  // ==========================================================================
  {
    id: "art",
    number: 23,
    titleVi: "Nghệ thuật",
    titleEn: "Art & Creativity",
    icon: "🎨",
    accent: "violet",
    targetCount: 20,
    words: [
      {
        word: "masterpiece",
        pos: "n",
        ipa: "/ˈmɑː.stə.piːs/",
        meaning: "kiệt tác nghệ thuật",
        example: "Visitors lined up for hours at the museum to admire the Renaissance masterpiece.",
        exampleVi: "Du khách xếp hàng hàng giờ tại bảo tàng để chiêm ngưỡng kiệt tác thời Phục hưng."
      },
      {
        word: "exhibition",
        pos: "n",
        ipa: "/ˌek.sɪˈbɪʃ.ən/",
        meaning: "cuộc triển lãm",
        example: "The contemporary photography exhibition will run until the end of December.",
        exampleVi: "Cuộc triển lãm nhiếp ảnh đương đại sẽ diễn ra cho đến hết tháng Mười Hai."
      },
      {
        word: "aesthetic",
        pos: "adj",
        ipa: "/esˈθet.ɪk/",
        meaning: "thuộc về thẩm mỹ, có gu đẹp",
        example: "Modern café interiors blend functional comfort with clean aesthetic appeal.",
        exampleVi: "Nội thất quán cà phê hiện đại kết hợp giữa sự thoải mái tiện dụng và sức hút thẩm mỹ tinh tế."
      },
      {
        word: "inspire",
        pos: "v",
        ipa: "/ɪnˈspaɪər/",
        meaning: "truyền cảm hứng",
        example: "Vietnamese lacquer paintings continue to inspire young artists worldwide.",
        exampleVi: "Tranh sơn mài Việt Nam tiếp tục truyền cảm hứng cho các nghệ sĩ trẻ trên toàn thế giới."
      },
      {
        word: "sculpture",
        pos: "n",
        ipa: "/ˈskʌlp.tʃər/",
        meaning: "tác phẩm điêu khắc",
        example: "A magnificent bronze sculpture stands at the center of the city square.",
        exampleVi: "Một tác phẩm điêu khắc bằng đồng tráng lệ đặt ngay trung tâm quảng trường thành phố."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "NGHỆ THUẬT" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 24: GIAO TIẾP HÀNG NGÀY
  // ==========================================================================
  {
    id: "communication",
    number: 24,
    titleVi: "Giao tiếp hàng ngày",
    titleEn: "Daily Communication",
    icon: "💬",
    accent: "sky",
    targetCount: 20,
    words: [
      {
        word: "clarify",
        pos: "v",
        ipa: "/ˈklær.ɪ.faɪ/",
        meaning: "làm rõ, giải thích rõ ràng hơn",
        example: "Could you please clarify what you meant by the second point?",
        exampleVi: "Bạn có thể vui lòng làm rõ ý bạn ở điểm thứ hai được không?"
      },
      {
        word: "persuade",
        pos: "v",
        ipa: "/pəˈsweɪd/",
        meaning: "thuyết phục",
        example: "Her calm tone and clear data quickly persuaded the committee to approve the plan.",
        exampleVi: "Giọng điệu điềm tĩnh và số liệu rõ ràng của cô ấy nhanh chóng thuyết phục hội đồng duyệt kế hoạch."
      },
      {
        word: "compliment",
        pos: "n",
        ipa: "/ˈkɒm.plɪ.mənt/",
        meaning: "lời khen ngợi",
        example: "A sincere compliment can instantly brighten someone's entire day.",
        exampleVi: "Một lời khen chân thành có thể lập tức làm bừng sáng cả ngày của ai đó."
      },
      {
        word: "interrupt",
        pos: "v",
        ipa: "/ˌɪn.təˈrʌpt/",
        meaning: "ngắt lời, làm gián đoạn",
        example: "Sorry to interrupt, but there is an urgent phone call for you.",
        exampleVi: "Xin lỗi vì đã ngắt lời, nhưng có một cuộc gọi khẩn cho bạn."
      },
      {
        word: "body language",
        pos: "n",
        ipa: "/ˈbɒd.i ˌlæŋ.ɡwɪdʒ/",
        meaning: "ngôn ngữ cơ thể",
        example: "Maintaining eye contact and open body language shows genuine confidence.",
        exampleVi: "Duy trì giao tiếp bằng mắt và ngôn ngữ cơ thể cởi mở thể hiện sự tự tin chân thật."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "GIAO TIẾP HÀNG NGÀY" TẠI ĐÂY
    ]
  },

  // ==========================================================================
  // CHỦ ĐỀ 25: TÍNH CÁCH CON NGƯỜI
  // ==========================================================================
  {
    id: "personality",
    number: 25,
    titleVi: "Tính cách con người",
    titleEn: "Human Personality",
    icon: "✨",
    accent: "amber",
    targetCount: 20,
    words: [
      {
        word: "resilient",
        pos: "adj",
        ipa: "/rɪˈzɪl.jənt/",
        meaning: "kiên cường, nhanh phục hồi sau khó khăn",
        example: "Resilient people view setbacks as valuable lessons rather than permanent failures.",
        exampleVi: "Những người kiên cường xem thất bại tạm thời là bài học quý giá thay vì dấu chấm hết."
      },
      {
        word: "ambitious",
        pos: "adj",
        ipa: "/æmˈbɪʃ.əs/",
        meaning: "có tham vọng, giàu hoài bão",
        example: "She is an ambitious student who aims to master three languages before twenty-five.",
        exampleVi: "Cô ấy là một sinh viên giàu hoài bão với mục tiêu thành thạo ba ngôn ngữ trước tuổi 25."
      },
      {
        word: "humble",
        pos: "adj",
        ipa: "/ˈhʌm.bəl/",
        meaning: "khiêm tốn",
        example: "Despite winning numerous awards, he remains remarkably humble and approachable.",
        exampleVi: "Dù giành được vô số giải thưởng, anh ấy vẫn cực kỳ khiêm tốn và dễ gần."
      },
      {
        word: "conscientious",
        pos: "adj",
        ipa: "/ˌkɒn.ʃiˈen.ʃəs/",
        meaning: "tận tâm, chu đáo, làm việc có trách nhiệm",
        example: "Clients love working with her because she is thorough and conscientious.",
        exampleVi: "Khách hàng rất thích làm việc với cô ấy vì cô tỉ mỉ và vô cùng tận tâm."
      },
      {
        word: "optimistic",
        pos: "adj",
        ipa: "/ˌɒp.tɪˈmɪs.tɪk/",
        meaning: "lạc quan",
        example: "Staying optimistic helps teams keep their morale high during challenging times.",
        exampleVi: "Giữ tinh thần lạc quan giúp tập thể duy trì nhuệ khí cao trong những giai đoạn thử thách."
      }
      // 👉 DÁN THÊM TỪ VỰNG CHỦ ĐỀ "TÍNH CÁCH CON NGƯỜI" TẠI ĐÂY
    ]
  }
];
