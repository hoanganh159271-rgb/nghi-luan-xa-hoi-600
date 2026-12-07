window.NLXH_SKILLS = {
  sources: [
    {
      id: 'hcmue-2025-format',
      title: 'Đề minh họa Ngữ văn H-SCA 2025 · Phần Viết',
      organization: 'Trường Đại học Sư phạm TP.HCM',
      url: 'https://dgnl.hcmue.edu.vn/images/PDF/dethi/2025_DGNLCN_De-minh-hoa_Ngu-van.pdf#page=7',
      note: 'Trang 7 có yêu cầu viết bài luận khoảng 600 chữ. Đọc động từ yêu cầu, vấn đề và phạm vi đối tượng ngay trong đề.'
    },
    {
      id: 'moet-2025-scoring',
      title: 'Công bố đáp án thi tốt nghiệp THPT năm 2025',
      organization: 'Cục Quản lý chất lượng · Bộ Giáo dục và Đào tạo',
      url: 'https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/cong-bo-dap-an-cac-mon-thi-cua-ky-thi-tot-nghiep-thpt-2025-208.html',
      note: 'Chọn bộ đáp án theo Chương trình GDPT 2018, mở môn Ngữ văn và đối chiếu mục Viết. Dùng hướng dẫn chấm đúng kỳ thi khi luyện có bấm giờ.'
    },
    {
      id: 'harvard-prompt',
      title: 'Tips for Reading an Assignment Prompt',
      organization: 'Harvard College Writing Center',
      url: 'https://writingcenter.fas.harvard.edu/tips-reading-assignment-prompt',
      note: 'Cách tìm động từ giao việc và nhận ra câu hỏi mà bài viết cần trả lời.'
    },
    {
      id: 'harvard-paragraph',
      title: 'Anatomy of a Body Paragraph',
      organization: 'Harvard College Writing Center',
      url: 'https://writingcenter.fas.harvard.edu/anatomy-body-paragraph',
      note: 'Bài hướng dẫn phân tích vai trò của câu chủ đề, bằng chứng và bình luận trong một đoạn lập luận.'
    },
    {
      id: 'purdue-toulmin',
      title: 'Toulmin Argument',
      organization: 'Purdue Online Writing Lab',
      url: 'https://owl.purdue.edu/owl/general_writing/academic_writing/historical_perspectives_on_argumentation/toulmin_argument.html',
      note: 'Mô hình làm rõ luận điểm, căn cứ, cầu nối suy luận, điều kiện và phản biện.'
    },
    {
      id: 'purdue-evaluate',
      title: 'Evaluating Sources of Information · General Guidelines',
      organization: 'Purdue Online Writing Lab',
      url: 'https://owl.purdue.edu/owl/research_and_citation/conducting_research/evaluating_sources_of_information/general_guidelines.html',
      note: 'Cách kiểm tra tác giả, mục đích, chứng cứ và sự phù hợp của một nguồn.'
    },
    {
      id: 'harvard-counter',
      title: 'Counterargument',
      organization: 'Harvard College Writing Center',
      url: 'https://writingcenter.fas.harvard.edu/counterargument',
      note: 'Cách nêu một phản đối hợp lý, thừa nhận điều đúng và điều chỉnh luận đề khi cần.'
    },
    {
      id: 'harvard-reverse',
      title: 'Tips for Organizing Your Essay',
      organization: 'Harvard College Writing Center',
      url: 'https://writingcenter.fas.harvard.edu/tips-organizing-your-essay',
      note: 'Mục 3 hướng dẫn lập dàn ý ngược để tìm ý lặp, đoạn lạc mạch và lý lẽ còn thiếu.'
    },
    {
      id: 'ies-secondary',
      title: 'Teaching Secondary Students to Write Effectively',
      organization: 'What Works Clearinghouse · Institute of Education Sciences',
      url: 'https://ies.ed.gov/ncee/wwc/PracticeGuide/22',
      note: 'Hướng dẫn dạy viết ở bậc trung học qua quan sát mẫu, thực hành và tự đánh giá.'
    }
  ],
  stages: [
    {
      id: 'doc-de',
      title: 'Đọc đề',
      goal: 'Chốt vấn đề nghị luận, lập trường và câu mở bài bám đề.',
      sourceIds: ['thpt-2025-cham', 'hcmue-2025-format', 'harvard-prompt'],
      tips: [
        'Gạch dưới vấn đề cần bàn, thao tác chính, đối tượng và góc nhìn được yêu cầu. Nếu đề dẫn từ phần Đọc hiểu, ghi lại chi tiết giúp xác định vấn đề.',
        'Chốt một câu trả lời trực tiếp cho đề. Mở bài giới thiệu đúng vấn đề và có thể nêu ngay quan điểm để các đoạn thân bài cùng bảo vệ.',
        'Xem yêu cầu dung lượng và nguồn bằng chứng trước khi lập dàn ý. Đề tốt nghiệp 2025 yêu cầu vận dụng cả văn bản Đọc hiểu và thực tế đời sống.'
      ],
      fields: [
        { id: 'yeu-cau', label: 'Đề đang hỏi điều gì?', placeholder: 'Viết lại bằng một câu hỏi, giữ đúng đối tượng và phạm vi.' },
        { id: 'lap-truong', label: 'Lập trường của em', placeholder: 'Trả lời trực tiếp câu hỏi trên và nêu lý do quan trọng nhất.' },
        { id: 'mo-bai', label: 'Mở bài dự kiến', placeholder: 'Viết câu dẫn vào vấn đề và câu nêu vấn đề nghị luận bằng lời của em.' }
      ],
      checks: [
        { id: 'dung-thao-tac', label: 'Lập trường trả lời đúng thao tác và đúng đối tượng đề yêu cầu.' },
        { id: 'co-lap-truong', label: 'Người đọc có thể chỉ ra em đang bảo vệ điều gì trong một câu.' },
        { id: 'mo-bai-trung-tam', label: 'Mở bài giới thiệu đúng vấn đề và dẫn được vào trọng tâm.' }
      ]
    },
    {
      id: 'lap-luan',
      title: 'Lập luận',
      goal: 'Giải thích vấn đề, rồi dùng lí lẽ và dẫn chứng để bảo vệ các luận điểm chính.',
      sourceIds: ['thpt-2025-cham', 'nghe-an-2025-de-cham', 'harvard-paragraph', 'purdue-toulmin'],
      tips: [
        'Giải nghĩa từ khóa trong ngữ cảnh rồi nối chúng thành vấn đề cần bàn. Với đề hỏi về mối quan hệ, làm rõ từng vế và cách chúng tác động lẫn nhau.',
        'Chọn các luận điểm theo câu lệnh. Đề hỏi vì sao cần đào sâu lí do và cơ chế tác động. Đề hỏi ý nghĩa cần chỉ rõ ai được lợi và lợi ích đến từ đâu.',
        'Với đề yêu cầu giải pháp, gắn từng giải pháp với một nguyên nhân. Nêu người thực hiện, hành động, điều kiện và kết quả có thể quan sát.'
      ],
      fields: [
        { id: 'giai-nghia', label: 'Giải thích vấn đề', placeholder: 'Giải nghĩa từ khóa và viết một câu cho thấy chúng liên hệ với nhau thế nào trong đề.' },
        { id: 'luan-diem', label: 'Các luận điểm theo thứ tự', placeholder: 'Mỗi dòng là một nhận định cần bảo vệ. Đặt ý nền tảng trước ý phụ thuộc vào nó.' },
        { id: 'mach-ly-le', label: 'Đào sâu một luận điểm', placeholder: 'Chọn một luận điểm rồi giải thích vì sao đúng, điều gì trung gian tạo ra tác động và hệ quả với ai.' }
      ],
      checks: [
        { id: 'giai-thich-dung-van-de', label: 'Phần giải thích giúp người đọc hiểu vấn đề và mối liên hệ giữa các từ khóa.' },
        { id: 'khac-vai-tro', label: 'Mỗi luận điểm làm một việc riêng và góp phần trả lời đề.' },
        { id: 'co-ly-le', label: 'Em đã giải thích vì sao một nhận định có cơ sở.' }
      ]
    },
    {
      id: 'dan-chung',
      title: 'Dẫn chứng',
      goal: 'Đặt dẫn chứng đúng chỗ và phân tích chi tiết giúp luận điểm thuyết phục.',
      sourceIds: ['thpt-2025-cham', 'purdue-evaluate', 'harvard-paragraph', 'purdue-toulmin'],
      tips: [
        'Khi đề yêu cầu dùng ngữ liệu, chọn một chi tiết thực sự giúp trả lời đề. Dùng dẫn chứng đời sống để làm rõ vấn đề xã hội ở phạm vi phù hợp.',
        'Sau mỗi dẫn chứng, chỉ ra chi tiết quan trọng và giải thích nó làm sáng tỏ nhận định nào. Một trường hợp đơn lẻ thường minh họa cho một khả năng.',
        'Ưu tiên nguồn có thể đối chiếu. Khi dùng số liệu, ghi rõ năm, đơn vị và nhóm được đo để kết luận đúng phạm vi.'
      ],
      fields: [
        { id: 'bang-chung', label: 'Dữ kiện và nguồn', placeholder: 'Ai công bố, công bố khi nào, dữ kiện cụ thể là gì? Có thể ghi URL để đối chiếu.' },
        { id: 'giai-thich', label: 'Dẫn chứng cho thấy điều gì?', placeholder: 'Nối một chi tiết trong dữ kiện với đúng luận điểm mà em đang bảo vệ.' },
        { id: 'gioi-han', label: 'Phạm vi kết luận', placeholder: 'Từ dữ kiện này, em có thể nói về nhóm, thời điểm hay hoàn cảnh nào?' }
      ],
      checks: [
        { id: 'dung-nguon-de-yeu-cau', label: 'Em đã sử dụng những loại bằng chứng mà đề yêu cầu.' },
        { id: 'mo-duoc-nguon', label: 'Em có thể mở nguồn và tìm lại dữ kiện đã dùng.' },
        { id: 'co-phan-tich', label: 'Sau dẫn chứng có suy luận và phạm vi kết luận rõ ràng.' }
      ]
    },
    {
      id: 'phan-bien',
      title: 'Phản biện',
      goal: 'Mở rộng vấn đề có căn cứ, rút ra bài học và khép lại bài viết.',
      sourceIds: ['thpt-2025-cham', 'nghe-an-2025-de-cham', 'harvard-counter', 'purdue-toulmin'],
      tips: [
        'Chọn cách mở rộng phù hợp với đề. Em có thể xét một bối cảnh mới, chỉ ra giới hạn của lập trường hoặc đối thoại với một ý kiến có lí.',
        'Khi phản biện, chỉ ra phần có lí của ý kiến khác, trả lời bằng lí lẽ rồi bổ sung điều kiện áp dụng nếu cần.',
        'Rút ra một bài học về nhận thức hoặc hành động phù hợp với đối tượng của đề. Kết bài khẳng định lại vấn đề bằng kết luận đã được lập luận làm rõ.'
      ],
      fields: [
        { id: 'phan-doi', label: 'Góc nhìn khác hoặc giới hạn', placeholder: 'Trong hoàn cảnh nào lập trường cần điều chỉnh? Người hiểu vấn đề có thể chất vấn điều gì?' },
        { id: 'tra-loi', label: 'Mở rộng và phản hồi', placeholder: 'Làm rõ bối cảnh, lí lẽ của em và điều kiện bổ sung sau khi cân nhắc góc nhìn khác.' },
        { id: 'ket-bai', label: 'Kết bài và bài học', placeholder: 'Khẳng định lại vấn đề và nêu một thay đổi nhận thức hoặc hành động cụ thể nếu phù hợp.' }
      ],
      checks: [
        { id: 'phan-doi-that', label: 'Phần mở rộng làm rõ một góc nhìn, bối cảnh hoặc giới hạn thực sự liên quan.' },
        { id: 'co-dieu-kien', label: 'Em đã giải thích vì sao phần mở rộng làm lập luận thuyết phục hơn.' },
        { id: 'ket-bai-co-bai-hoc', label: 'Kết bài chốt quan điểm và bài học cụ thể phù hợp với đề.' }
      ]
    },
    {
      id: 'ra-soat',
      title: 'Rà soát',
      goal: 'Sửa nội dung trước, rồi kiểm tra diễn đạt và khả năng đáp ứng đúng đề.',
      sourceIds: ['thpt-2025-cham', 'nghe-an-2025-de-cham', 'harvard-reverse', 'ies-secondary', 'moet-2025-scoring'],
      tips: [
        'Ghi một dòng về nhiệm vụ của mỗi đoạn. Đối chiếu lần lượt vấn đề, bố cục, giải thích, luận điểm và bằng chứng, mở rộng và kết bài.',
        'Chọn một nhận xét riêng có giá trị cho bài. Chỉ ra lí lẽ hoặc chi tiết giúp người đọc thấy nhận xét đó thuyết phục.',
        'Rà chính tả, câu, chuyển ý và dung lượng theo đề. Khi luyện đề thật, mở đúng biểu điểm của đề đó để xem phần nào cần sửa trước.'
      ],
      fields: [
        { id: 'dan-y-nguoc', label: 'Dàn ý rút ra từ bản nháp', placeholder: 'Mỗi dòng ghi đoạn đang làm gì cho lập trường. Đánh dấu đoạn có vai trò trùng hoặc chưa rõ.' },
        { id: 'muc-tieu-sua', label: 'Việc sẽ sửa trước', placeholder: 'Nêu một thay đổi cụ thể và đoạn sẽ sửa, ví dụ thêm lý giải cách dẫn chứng ở đoạn 2 hỗ trợ kết luận.' }
      ],
      checks: [
        { id: 'mach-bai', label: 'Các đoạn nối được với lập trường, và kết bài trả lời câu hỏi của đề.' },
        { id: 'soat-nguon', label: 'Tên, số liệu và trích dẫn đã được đối chiếu lại với nguồn.' },
        { id: 'goc-nhin-rieng', label: 'Em có một cách nhìn, liên hệ hoặc cách diễn đạt riêng làm sáng rõ vấn đề.' },
        { id: 'soat-cau', label: 'Em đã rà từ ngữ, câu, chính tả và dung lượng theo mục đích buổi luyện.' }
      ]
    }
  ]
};
