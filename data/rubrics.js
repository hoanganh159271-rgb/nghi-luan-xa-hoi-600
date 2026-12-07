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
      review: [
        'Em đã giải thích vì sao các vùng quê vừa có bản sắc riêng, vừa gắn với Tổ quốc.',
        'Em đã phân tích ít nhất một chi tiết của truyện và một dẫn chứng đời sống để làm rõ lập luận.'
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
    'khang-dinh-ban-than': {
      outline: [
        ['Đặt vấn đề người trẻ muốn tạo dấu ấn bằng cách nào. Nêu quan điểm về giá trị của năng lực và những điều mình đóng góp.'],
        [
          'Giải thích tự khẳng định bản thân qua việc hiểu thế mạnh và thể hiện nó bằng phẩm chất, hành động hoặc kết quả.',
          'Phân tích cách người trẻ rèn một năng lực qua việc làm, phản hồi và cải thiện. Dùng một trường hợp có căn cứ để chỉ ra điều gì tạo được niềm tin.',
          'Bàn về cơ hội thể hiện trên môi trường số và giới hạn của việc đo giá trị bằng sự chú ý. Nêu một dấu hiệu cho thấy năng lực tạo ra giá trị bền lâu.'
        ],
        ['Khẳng định quan điểm và chọn một mục tiêu rèn luyện có cách theo dõi tiến bộ.']
      ],
      review: [
        'Em đã chỉ ra hành động hoặc kết quả cụ thể cho thấy năng lực của người trẻ.',
        'Em đã giải thích giá trị lâu dài mà dẫn chứng cho thấy.'
      ]
    },
    'vung-an-toan': {
      title: 'Bài tập nghỉ lễ 30.4 · Phần Viết, Câu 2',
      sourceId: 'vung-an-toan-luyen',
      practice: true,
      outline: [
        ['Từ cơ hội và thách thức khi đất nước đổi thay, nêu quan điểm về việc người trẻ chủ động thử sức ở môi trường mới.'],
        [
          'Giải thích vùng an toàn là phạm vi quen thuộc và bước ra là chủ động tiếp nhận thử thách mới có mục tiêu.',
          'Lí giải vì sao người trẻ cần thích ứng. Dùng một trường hợp đời sống để cho thấy thử thách giúp khám phá năng lực hoặc mở thêm cơ hội như thế nào.',
          'Đề xuất cách chuẩn bị kiến thức, thử từng bước và điều chỉnh theo kết quả. Bàn về lúc nên giữ sự ổn định hoặc tìm người hỗ trợ để kiểm soát rủi ro.'
        ],
        ['Khẳng định giá trị của thử thách phù hợp và chọn một việc có thể bắt đầu để rèn khả năng thích ứng.']
      ],
      review: [
        'Dẫn chứng làm rõ người trẻ học được gì hoặc mở ra cơ hội nào nhờ thử sức.',
        'Đề xuất của em có bước chuẩn bị và dấu hiệu để điều chỉnh khi mức rủi ro thay đổi.'
      ],
      criteria: [
        { label: 'Bố cục và dung lượng', points: '0,50', detail: 'Bố cục 0,25 · dung lượng 0,25.' },
        { label: 'Xác định đúng vấn đề', points: '0,50' },
        { label: 'Triển khai bài', points: '2,50', detail: 'Giải thích 0,50 · bàn luận 1,50 · mở rộng 0,50.' },
        { label: 'Diễn đạt', points: '0,25' },
        { label: 'Sáng tạo', points: '0,25' }
      ]
    },
    'ap-luc-nguoi-tre': {
      title: 'Sở GDĐT Lâm Đồng · Thi thử tốt nghiệp THPT 2025',
      sourceId: 'lam-dong-2025-cham',
      outline: [
        ['Đặt vấn đề từ áp lực người trẻ hiện nay có thể gặp, rồi nêu quan điểm về cách ứng phó phù hợp.'],
        [
          'Giải thích áp lực là gì và phân tích một sức ép cụ thể. Nêu nguồn gốc, biểu hiện và tác động đến việc học, việc làm hoặc các mối quan hệ.',
          'So sánh hai cách ứng phó trong một tình huống thực tế. Làm rõ vì sao một cách giúp xử lí nguyên nhân hoặc giảm tác động, còn cách kia có thể kéo dài khó khăn.',
          'Mở rộng vai trò của người hỗ trợ và môi trường. Nêu lúc người trẻ có thể tự điều chỉnh, lúc nên nhờ người đáng tin cậy cùng tìm cách giải quyết.'
        ],
        ['Khái quát lại hướng vượt qua áp lực và chốt một việc khả thi để bắt đầu.']
      ],
      review: [
        'Em đã giải thích vì sao giải pháp phù hợp với nguyên nhân của áp lực đã nêu.',
        'Bài cho thấy hệ quả của những cách ứng phó khác nhau và vai trò của sự hỗ trợ khi cần.'
      ],
      criteria: [
        { label: 'Hình thức và dung lượng', points: '0,25' },
        { label: 'Xác định đúng vấn đề', points: '0,25' },
        { label: 'Triển khai bài', points: '3,50', detail: 'Mở và kết 0,50 · giải thích 0,50 · biểu hiện, nguyên nhân, tác động 0,50 · cách ứng phó 1,00 · mở rộng 0,50 · diễn đạt và sáng tạo 0,50.' }
      ]
    },
    'tuong-lai-toi-va-ai': {
      relatedSourceIds: ['thanh-nien-ai', 'tuoi-tre-ai', 'vietnamplus-ai', 'dan-tri-ai'],
      outline: [
        ['Từ các nhan đề gợi dẫn, đặt câu hỏi về vai trò của AI trong tương lai của mình. Giữ nhan đề của đề và nêu quan điểm từ góc nhìn người trẻ.'],
        [
          'Giải thích điều em hiểu về AI trong một việc cụ thể mà người trẻ quan tâm. Xác định việc nào có thể nhờ công cụ hỗ trợ và quyết định nào do con người chịu trách nhiệm.',
          'Dùng một trường hợp có nguồn để bàn cả lợi ích lẫn nguy cơ lệ thuộc. Phân tích cách người dùng giao việc, kiểm tra kết quả và giữ phần tư duy của mình.',
          'Nhìn về tương lai của em. Đề xuất một cách dùng AI, cách phát hiện kết quả sai và một nguyên tắc bảo vệ thông tin cá nhân hoặc sự trung thực trong học tập.'
        ],
        ['Trở lại viễn cảnh ở mở bài và nêu một lựa chọn cụ thể em muốn chủ động thực hiện khi dùng AI.']
      ],
      review: [
        'Bài đã kết nối các nhan đề gợi dẫn với góc nhìn của em về tương lai.',
        'Em đã chỉ ra phần việc giao cho AI, phần em tự làm và cách kiểm tra kết quả.'
      ]
    },
    'tuoi-tre-sang-tao': {
      outline: [
        ['Từ một việc ở lớp hoặc địa phương còn có thể làm tốt hơn, nêu quan điểm về vai trò của sáng tạo đối với người trẻ.'],
        [
          'Giải thích sáng tạo bằng hai câu hỏi. Cách làm mới ở điểm nào? Nó giải quyết khó khăn gì và giúp ích cho ai?',
          'Phân tích một sáng kiến có nguồn theo trình tự vấn đề, cách làm và kết quả. Chỉ rõ phần việc của người trẻ và căn cứ cho thấy kết quả cải thiện.',
          'Bàn về nỗi sợ sai hoặc thói quen làm theo mẫu. Nêu cách thử ý tưởng ở quy mô nhỏ, lấy phản hồi và điều chỉnh nếu kết quả chưa đạt.'
        ],
        ['Khẳng định khả năng sáng tạo có thể rèn luyện và chọn một việc em có thể bắt đầu cải tiến.']
      ],
      review: [
        'Em đã chỉ ra điểm mới của cách làm và người được hưởng lợi.',
        'Nhận xét về hiệu quả của sáng kiến dựa trên bằng chứng cụ thể.'
      ]
    },
    'lac-quan-tuoi-tre': {
      outline: [
        ['Từ hình ảnh người lính cài hoa lên mũ trên đường Trường Sơn, dẫn vào vai trò của lạc quan khi người trẻ gặp khó khăn.'],
        [
          'Giải thích lạc quan là nhìn nhận khó khăn và giữ niềm tin mình còn có thể hành động. Dùng chi tiết từ bài thơ để phân tích điều đã nâng đỡ tinh thần người lính.',
          'Kết nối với một tình huống đời sống. Chỉ ra trở ngại, cách người trẻ nhìn lại vấn đề, việc họ làm tiếp và kết quả có thể quan sát.',
          'Xét khi nào hi vọng dễ thành chủ quan. Đề xuất cách kiểm tra điều kiện thực tế, đổi cách làm hoặc tìm hỗ trợ.'
        ],
        ['Khẳng định giá trị của lạc quan có căn cứ và nêu một hành động thiết thực khi gặp khó khăn.']
      ],
      review: [
        'Em đã giải thích mối nối giữa chi tiết của bài thơ với luận điểm về tuổi trẻ.',
        'Tình huống đời sống cho thấy niềm hi vọng dẫn đến một hành động cụ thể.'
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
      review: [
        'Bài có một trải nghiệm cụ thể và giải thích điều em học được từ thầy cô.',
        'Em đã nêu cách vận dụng bài học vào một quyết định hoặc hành động của mình.'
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
      review: [
        'Em đã nêu một tình huống cho thấy hiểu cảm xúc giúp mình chọn cách ứng xử ra sao.',
        'Bài đã cân nhắc giới hạn của quyết định dựa trên cảm xúc nhất thời.'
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
