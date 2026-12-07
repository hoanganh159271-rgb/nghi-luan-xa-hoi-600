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
      goal: 'Biến yêu cầu của đề thành một câu hỏi rõ ràng và trả lời bằng lập trường của mình.',
      sourceIds: ['hcmue-2025-format', 'harvard-prompt'],
      tips: [
        'Xác định đề yêu cầu em giải thích, đánh giá hay đề xuất hành động. Khoanh đối tượng và phạm vi trong đề.',
        'Viết lại đề thành một câu hỏi. Trả lời trong một câu có lập trường và lý do chính, để mỗi đoạn sau đều góp phần bảo vệ câu trả lời.',
        'Khi luyện viết sâu, em có thể viết dài hơn để làm rõ một ý. Khi thi thử, giữ gần dung lượng của đề và tự theo dõi thời gian.'
      ],
      fields: [
        { id: 'yeu-cau', label: 'Đề đang hỏi điều gì?', placeholder: 'Viết lại bằng một câu hỏi, giữ đúng đối tượng và phạm vi.' },
        { id: 'lap-truong', label: 'Lập trường của em', placeholder: 'Trả lời trực tiếp câu hỏi trên và nêu lý do quan trọng nhất.' }
      ],
      checks: [
        { id: 'dung-thao-tac', label: 'Lập trường trả lời đúng thao tác và đúng đối tượng đề yêu cầu.' },
        { id: 'co-lap-truong', label: 'Người đọc có thể chỉ ra em đang bảo vệ điều gì trong một câu.' }
      ]
    },
    {
      id: 'lap-luan',
      title: 'Lập luận',
      goal: 'Tổ chức các luận điểm theo một mạch để người đọc hiểu vì sao lập trường của em đứng vững.',
      sourceIds: ['harvard-paragraph', 'purdue-toulmin'],
      tips: [
        'Cho mỗi đoạn một nhiệm vụ. Em có thể đi từ lý do, đến hệ quả, rồi điều kiện thực hiện nếu trật tự đó trả lời đúng đề.',
        'Thử giải thích một bước trung gian giữa nguyên nhân và kết quả. Chẳng hạn, ai thay đổi điều gì, qua cơ chế nào, và tác động đến ai?',
        'Với đề đề xuất giải pháp, nêu rõ người thực hiện, hành động cụ thể và điều kiện để hành động có hiệu quả.'
      ],
      fields: [
        { id: 'luan-diem', label: 'Các luận điểm theo thứ tự', placeholder: 'Mỗi dòng là một nhận định cần bảo vệ. Đặt ý nền tảng trước ý phụ thuộc vào nó.' },
        { id: 'mach-ly-le', label: 'Giải thích một luận điểm khó', placeholder: 'Chọn một luận điểm. Điền phần còn thiếu trong chuỗi: nguyên nhân → cơ chế tác động → hệ quả.' }
      ],
      checks: [
        { id: 'khac-vai-tro', label: 'Mỗi luận điểm làm một việc riêng và góp phần trả lời đề.' },
        { id: 'co-ly-le', label: 'Em đã giải thích vì sao một nhận định có cơ sở.' }
      ]
    },
    {
      id: 'dan-chung',
      title: 'Dẫn chứng',
      goal: 'Dùng dữ kiện kiểm chứng được và phân tích phần thực sự có giá trị cho luận điểm.',
      sourceIds: ['purdue-evaluate', 'harvard-paragraph', 'purdue-toulmin'],
      tips: [
        'Ưu tiên bài đăng gốc, dữ liệu chính thức hoặc nghiên cứu có thể mở để đối chiếu. Ghi người công bố và thời điểm nếu chúng ảnh hưởng đến kết luận.',
        'Chọn chi tiết quyết định, rồi giải thích nó giúp chứng minh điều gì. Một trường hợp đơn lẻ thường chỉ minh họa cho một khả năng.',
        'Với số liệu, giữ đơn vị, năm và nhóm được đo. Khi hai hiện tượng đi cùng nhau, cần thêm căn cứ để kết luận hiện tượng này gây ra hiện tượng kia.'
      ],
      fields: [
        { id: 'bang-chung', label: 'Dữ kiện và nguồn', placeholder: 'Ai công bố, công bố khi nào, dữ kiện cụ thể là gì? Có thể ghi URL để đối chiếu.' },
        { id: 'giai-thich', label: 'Dẫn chứng cho thấy điều gì?', placeholder: 'Nối một chi tiết trong dữ kiện với đúng luận điểm mà em đang bảo vệ.' },
        { id: 'gioi-han', label: 'Phạm vi kết luận', placeholder: 'Từ dữ kiện này, em có thể nói về nhóm, thời điểm hay hoàn cảnh nào?' }
      ],
      checks: [
        { id: 'mo-duoc-nguon', label: 'Em có thể mở nguồn và tìm lại dữ kiện đã dùng.' },
        { id: 'co-phan-tich', label: 'Sau dẫn chứng có suy luận và phạm vi kết luận rõ ràng.' }
      ]
    },
    {
      id: 'phan-bien',
      title: 'Phản biện',
      goal: 'Thử đặt lập trường trước một phản đối hợp lý và điều chỉnh cho thuyết phục hơn.',
      sourceIds: ['harvard-counter', 'purdue-toulmin'],
      tips: [
        'Chọn một phản đối người đọc thực sự có thể nêu, chẳng hạn một chi phí bị xem nhẹ hoặc một hoàn cảnh mà giải pháp khó áp dụng.',
        'Diễn đạt ý kiến kia sao cho người giữ ý kiến đó có thể đồng ý với cách em trình bày. Sau đó chỉ rõ phần em thừa nhận và phần em trả lời.',
        'Nếu phản đối vẫn đúng trong một trường hợp, thêm điều kiện hoặc thu hẹp kết luận của em.'
      ],
      fields: [
        { id: 'phan-doi', label: 'Ý kiến khác đáng cân nhắc', placeholder: 'Một người hiểu vấn đề có thể chất vấn điểm nào và vì sao?' },
        { id: 'tra-loi', label: 'Phản hồi hoặc điều chỉnh', placeholder: 'Thừa nhận điều có lý, trả lời bằng lý lẽ, rồi viết lại điều kiện của lập trường nếu cần.' }
      ],
      checks: [
        { id: 'phan-doi-that', label: 'Ý kiến khác đặt ra một khó khăn cụ thể cho chính lập luận của em.' },
        { id: 'co-dieu-kien', label: 'Phản hồi giải quyết khó khăn đó hoặc làm rõ điều kiện áp dụng.' }
      ]
    },
    {
      id: 'ra-soat',
      title: 'Rà soát',
      goal: 'Sửa nội dung trước, rồi kiểm tra diễn đạt và khả năng đáp ứng đúng đề.',
      sourceIds: ['harvard-reverse', 'ies-secondary', 'moet-2025-scoring'],
      tips: [
        'Đọc lại bản nháp và ghi cạnh mỗi đoạn một dòng tóm tắt chức năng của đoạn đó. Dùng danh sách để tìm ý lặp và chỗ đứt mạch.',
        'Đối chiếu mở bài, lập luận và kết bài với câu hỏi ban đầu. Ưu tiên sửa đoạn còn thiếu lý lẽ hoặc phân tích dẫn chứng.',
        'Đọc thành tiếng một lượt để rà câu dài, từ mơ hồ, lỗi chính tả và dấu câu. Khi luyện đề thật, đối chiếu với hướng dẫn chấm đi kèm đề.'
      ],
      fields: [
        { id: 'dan-y-nguoc', label: 'Dàn ý rút ra từ bản nháp', placeholder: 'Mỗi dòng ghi đoạn đang làm gì cho lập trường. Đánh dấu đoạn có vai trò trùng hoặc chưa rõ.' },
        { id: 'muc-tieu-sua', label: 'Việc sẽ sửa trước', placeholder: 'Nêu một thay đổi cụ thể và đoạn sẽ sửa, ví dụ thêm lý giải cách dẫn chứng ở đoạn 2 hỗ trợ kết luận.' }
      ],
      checks: [
        { id: 'mach-bai', label: 'Các đoạn nối được với lập trường, và kết bài trả lời câu hỏi của đề.' },
        { id: 'soat-nguon', label: 'Tên, số liệu và trích dẫn đã được đối chiếu lại với nguồn.' },
        { id: 'soat-cau', label: 'Em đã rà từ ngữ, câu, chính tả và dung lượng theo mục đích buổi luyện.' }
      ]
    }
  ]
};
