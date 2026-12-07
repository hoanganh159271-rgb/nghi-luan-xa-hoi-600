window.NLXH_RUBRICS = {
  outline: [
    {
      title: 'Mở bài',
      moves: ['Dẫn vào đúng vấn đề và nêu lập trường. Nếu đề xuất phát từ một ý kiến hay ngữ liệu, dùng chi tiết liên quan để đặt vấn đề.'],
      notes: ['doc-de:yeu-cau', 'doc-de:lap-truong', 'doc-de:mo-bai']
    },
    {
      title: 'Thân bài',
      moves: [
        'Giải thích từ khóa và mối quan hệ giữa các vế. Chốt lại điều cần bàn bằng một câu.',
        'Triển khai các luận điểm theo câu hỏi của đề. Mỗi luận điểm cần lí lẽ, dẫn chứng phù hợp và phân tích vì sao dẫn chứng có giá trị.',
        'Mở rộng bằng một góc nhìn, điều kiện hoặc giới hạn có liên quan. Nếu đề hỏi cách giải quyết, làm rõ ai có thể làm gì và vì sao cách đó khả thi.'
      ],
      notes: ['lap-luan:giai-nghia', 'lap-luan:luan-diem', 'lap-luan:mach-ly-le', 'dan-chung:bang-chung', 'dan-chung:giai-thich', 'dan-chung:gioi-han', 'phan-bien:phan-doi', 'phan-bien:tra-loi']
    },
    {
      title: 'Kết bài',
      moves: ['Khẳng định lại quan điểm và đúc kết bài học hoặc hành động phù hợp với đề.'],
      notes: ['phan-bien:ket-bai']
    }
  ],
  referencePrompt: 'que-huong-to-quoc',
  byPrompt: {
    'que-huong-to-quoc': {
      title: 'Bộ GDĐT · Tốt nghiệp THPT 2025, chương trình GDPT 2018',
      sourceId: 'thpt-2025-cham',
      outline: [
        ['Từ chi tiết về các vùng trời trong truyện, dẫn vào sự gắn bó giữa quê hương và Tổ quốc trong bối cảnh đất nước đổi thay.'],
        [
          'Giải thích hai hình ảnh ẩn dụ và quan hệ giữa từng miền quê với đất nước.',
          'Lí giải sự gắn bó ấy, rồi phân tích ý nghĩa đối với đất nước, từng địa phương và mỗi người. Kết hợp chi tiết đọc hiểu với bằng chứng đời sống, giải thích vai trò của từng dẫn chứng.',
          'Bàn thêm về cách hiểu quê hương khi hoàn cảnh thay đổi. Trao đổi với quan niệm địa phương cục bộ và rút ra trách nhiệm thiết thực của công dân.'
        ],
        ['Khẳng định ý nghĩa của sự gắn bó giữa quê hương và Tổ quốc trong bối cảnh đã bàn.']
      ],
      criteria: [
        { label: 'Yêu cầu chung', points: '1,0', detail: 'Đúng kiểu bài và vấn đề, khoảng 600 chữ, có bằng chứng đời sống và đọc hiểu.' },
        { label: 'Mở bài và kết bài', points: '0,5' },
        { label: 'Giải thích vấn đề', points: '0,5' },
        { label: 'Phân tích, chứng minh', points: '1,0' },
        { label: 'Mở rộng, nâng cao và bài học', points: '0,5' },
        { label: 'Sáng tạo', points: '0,5' }
      ]
    },
    'thay-co-tu-te': {
      title: 'Sở GDĐT Nghệ An · Khảo sát kết hợp thi thử lớp 12, đợt 1 năm học 2024–2025',
      sourceId: 'nghe-an-2025-de-cham',
      outline: [
        ['Nêu vấn đề thầy cô góp phần hình thành cách sống đàng hoàng, tử tế. Dẫn từ nhận định của đề hoặc một trải nghiệm có liên quan.'],
        [
          'Giải thích sống đàng hoàng, sống tử tế và ý nghĩa của việc thầy cô dạy cách làm người.',
          'Bàn hai phương diện. Kiến thức, kĩ năng và bản lĩnh giúp ta sống có trách nhiệm. Cách thầy cô ứng xử và làm gương giúp ta học cách đối xử tử tế với người khác. Chọn một trải nghiệm, chỉ ra điều cụ thể em học được và vì sao.',
          'Mở rộng bằng một góc nhìn có liên quan, chẳng hạn vai trò của người dạy ngoài trường học hoặc trách nhiệm nêu gương của người thầy.'
        ],
        ['Khẳng định ý nghĩa của bài học và nêu cách em có thể vận dụng trong đời sống.']
      ],
      criteria: [
        { label: 'Bố cục và dung lượng', points: '0,25' },
        { label: 'Xác định đúng vấn đề', points: '0,25' },
        { label: 'Triển khai bài', points: '3,0', detail: 'Mở bài 0,25 · giải thích 0,50 · bàn luận 1,50 · mở rộng 0,50 · kết bài 0,25.' },
        { label: 'Diễn đạt', points: '0,25' },
        { label: 'Sáng tạo', points: '0,25' }
      ]
    },
    'lang-nghe-cam-xuc': {
      title: 'Sở GDĐT Hà Nội · Khảo sát lớp 12 năm học 2024–2025',
      sourceId: 'ha-noi-2025-de-cham',
      outline: [
        ['Từ gợi dẫn về Riley, nêu ý nghĩa của việc lắng nghe để hiểu cảm xúc của chính mình.'],
        [
          'Giải thích việc nhận diện cảm xúc, tình huống làm nảy sinh cảm xúc và điều nó cho ta biết về bản thân.',
          'Bàn vì sao hiểu cảm xúc giúp ta lựa chọn cách ứng xử và đồng cảm hơn. Phân tích một tình huống để chỉ ra cách nhìn nhận và chăm sóc đời sống cảm xúc.',
          'Cân nhắc trường hợp cảm xúc nhất thời dẫn đến quyết định vội vàng. Làm rõ cách dung hòa tiếng nói của bản thân với việc lắng nghe người khác.'
        ],
        ['Khái quát lại vai trò của việc hiểu cảm xúc đối với cách sống và cách ứng xử.']
      ],
      criteria: [
        { label: 'Bố cục và dung lượng', points: '0,25' },
        { label: 'Xác định đúng vấn đề', points: '0,50' },
        { label: 'Triển khai bài', points: '2,50', detail: 'Mức 2,25–2,50 cần hệ luận điểm mạch lạc, thao tác lập luận phù hợp, lí lẽ và dẫn chứng cụ thể.' },
        { label: 'Diễn đạt', points: '0,25' },
        { label: 'Sáng tạo', points: '0,50' }
      ]
    }
  }
};
