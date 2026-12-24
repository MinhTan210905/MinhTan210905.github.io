// Toàn bộ nội dung của trang nằm trong file này.
// Muốn sửa chữ, thêm dự án hay chứng chỉ thì sửa ở đây, rồi sửa bản tiếng Anh
// trong portfolio.en.js.

export const ui = {
  language: "vi",
  locale: "vi-VN",
  pageTitle: "Bùi Minh Tân | Sinh viên CNTT và Sư phạm Tin học",
  pageDescription:
    "Bùi Minh Tân, sinh viên năm 4 song ngành Công nghệ Thông tin và Sư phạm Tin học, Trường Đại học Sư phạm TP.HCM. Dự án web, AI cho giáo dục và nghiên cứu khoa học.",
  switchLanguage: "English",
  lightTheme: "Nền sáng",
  darkTheme: "Nền tối",
  sections: "Các phần của trang",
  seeProjects: "Xem dự án",
  readPaper: "Đọc bài báo",
  minutes: "phút",
  usedIn: "Đã dùng trong",
  sourceCode: name => `Mã nguồn ${name}`
};

export const profile = {
  name: "Bùi Minh Tân",
  role: "Sinh viên năm 4, song ngành Công nghệ Thông tin và Sư phạm Tin học, Trường Đại học Sư phạm TP.HCM.",
  intro:
    "Mình làm web và ứng dụng AI, phần nhiều cho việc dạy và học. Mình đã làm mô hình hỏi đáp Toán rời rạc và bộ lọc bình luận độc hại tiếng Việt, tham gia hai đề tài nghiên cứu khoa học, làm vài trang web và một ứng dụng tìm đường cho xe điện.",
  email: "tan210905@gmail.com",
  phone: "0394952938",
  github: "https://github.com/MinhTan210905",
  linkedin: "https://linkedin.com/in/tan-minh-lm10",
  huggingface: "https://huggingface.co/Minhtan210905"
};

export const plot = {
  label:
    "Các điểm sạc xe điện từ Bắc vào Nam và các đảo của Việt Nam, có Hoàng Sa và Trường Sa, vẽ theo toạ độ",
  cityNames: {},
  caption: (total, total150) =>
    `Hình chấm là ${total} trạm sạc xe điện công cộng đang hoạt động trong dữ liệu của VoltRoute, đồ án tìm đường của nhóm mình. Chấm to là ${total150} trạm có ghi công suất từ 150 kW. Ngôi sao là đảo chưa có trạm sạc.`
};

export const research = {
  title: "Nghiên cứu",
  paper: {
    name: "Thiết kế ứng dụng “No code” điểm danh lớp học ngoại khóa",
    source:
      "TNU Journal of Science and Technology, 230(07), trang 188–197, 2025. Mình là tác giả thứ nhất trong nhóm 6 người.",
    summary:
      "Ứng dụng làm bằng AppSheet và Google Sheets. Sinh viên chỉ điểm danh được khi đứng trong bán kính 100 m quanh lớp và chụp ảnh ngay lúc đó.",
    link: "https://doi.org/10.34238/tnu-jst.12429"
  },
  result: {
    title: "Thời gian điểm danh một buổi",
    max: 8,
    rows: [
      {label: "Trước đó", from: 6, to: 8},
      {label: "Dùng ứng dụng", from: 1, to: 2}
    ],
    note: "Thử nghiệm một tháng với các lớp khoảng 30 sinh viên. Lỗi điểm danh trung bình giảm từ 4 xuống còn 1."
  }
};

export const projects = {
  title: "Dự án",
  featured: [
    {
      name: "Trợ lý Toán rời rạc",
      note: "Môn Xử lý ngôn ngữ tự nhiên (Natural Language Processing, NLP), 2026",
      desc: "Chatbot giải đáp môn Toán rời rạc bằng mô hình Transformer huấn luyện từ đầu, không dựa vào mô hình có sẵn. Nhóm mình làm bản nhỏ trước, sau đó mình làm thêm bản 87 triệu tham số.",
      tech: "Python, PyTorch, FastAPI, Google Colab",
      links: [
        {
          text: "Mô hình 87M trên Hugging Face",
          link: "https://huggingface.co/Minhtan210905/Toan-Roi-Rac-87M"
        },
        {
          text: "Mã nguồn bản 87M",
          link: "https://github.com/MinhTan210905/Toan-Roi-Rac-87M"
        }
      ],
      columns: [
        {
          title: "87 triệu tham số",
          items: [
            "Bản mình làm riêng",
            "Transformer 12 lớp, huấn luyện trên Google Colab"
          ]
        },
        {
          title: "3,7 triệu tham số",
          items: ["Bản làm chung với nhóm", "Học từ 5.660 mẫu hỏi đáp"]
        }
      ]
    },
    {
      name: "Lọc bình luận độc hại",
      note: "Môn Khai thác dữ liệu văn bản (Text Mining), 2026",
      desc: "Nhận ra bình luận xúc phạm và thù ghét bằng tiếng Việt trên mạng xã hội và livestream, kể cả kiểu viết của Gen Z. Ban đầu nhóm mình đánh dấu từng từ, sau đổi sang xét cả câu.",
      tech: "Python, PyTorch, Transformers, PhoBERT, Google Colab",
      links: [
        {
          text: "Mô hình xét cả câu",
          link: "https://huggingface.co/Minhtan210905/phobert-toxic-genz-v2"
        },
        {
          text: "Mô hình đánh dấu từng từ",
          link: "https://huggingface.co/Minhtan210905/PhoBERT-BIO-Sequence-Labeling"
        }
      ],
      columns: [
        {
          title: "Cách 1: đánh dấu từng từ",
          items: [
            "Khoảng 53.000 câu, mở rộng từ bộ ViHOS",
            "Chỉ ra đoạn độc hại nằm ở đâu trong câu"
          ]
        },
        {
          title: "Cách 2: xét cả câu",
          items: [
            "42.000 dòng bình luận và chat livestream",
            "Ba nhãn: bình thường, xúc phạm, thù ghét",
            "Đúng 93,62%, macro F1 85,91%"
          ]
        }
      ],
      figure: "Hai cách đã làm"
    },
    {
      name: "Khám phá TP.HCM",
      note: "Hỗ trợ đề tài NCKH của Khoa Giáo dục Tiểu học, 2025–2026",
      desc: "Website giúp học sinh lớp 4 tìm hiểu địa lí, lịch sử và văn hóa thành phố qua bài đọc, trò chơi và một chatbot dùng Gemini. Trường, giáo viên và học sinh có tài khoản riêng, kèm sổ điểm. Mình hỗ trợ phần thiết kế prototype và làm web.",
      tech: "React, Node.js, Express, MySQL, Gemini API",
      links: [
        {
          text: "Mở trang Khám phá TP.HCM",
          link: "https://thanh-pho-em-yeu.vercel.app/"
        },
        {
          text: "Mã nguồn Khám phá TP.HCM",
          link: "https://github.com/MinhTan210905/DISCOVER-HO-CHI-MINH-CITY"
        }
      ],
      columns: [
        {
          title: "Địa lí",
          items: [
            "Cuộc phiêu lưu của Táo Đỏ",
            "Truy tìm ô chữ",
            "Truy tìm bí ẩn tự nhiên",
            "Quán ăn hạnh phúc"
          ]
        },
        {title: "Lịch sử", items: ["Phân loại di tích", "Giải mã bí ẩn"]},
        {
          title: "Văn hóa",
          items: [
            "Đuổi hình bắt chữ",
            "Tìm đúng làng, đoán đúng nghề",
            "Dấu ấn lễ hội địa phương em"
          ]
        }
      ],
      figure: "9 trò chơi ôn tập, chia theo chủ đề"
    },
    {
      name: "BookSwap",
      note: "Đồ án nhóm, môn Lập trình PHP (PHP Programming), 2026",
      desc: "Nơi sinh viên trong trường mua bán, trao đổi sách và tài liệu. Tin đăng và bình luận đi qua hai lớp lọc từ ngữ: so mẫu trước, Gemini đọc sau.",
      tech: "PHP, CodeIgniter, MySQL, Gemini API",
      link: "https://github.com/MinhTan210905/PHP_CodeIgniter_TradingDocument",
      steps: [
        "Người mua đặt sách và nhận mã QR hoặc OTP",
        "Hai bên gặp nhau, người bán quét hoặc nhập mã",
        "Đơn được xác nhận là đã giao"
      ],
      figure: "Cách xác nhận một lần giao sách"
    },
    {
      name: "LeafScan",
      note: "Đồ án nhóm, môn Học máy (Machine Learning) và Xử lý ảnh số (Digital Image Processing), 2025",
      desc: "Nhận ra 12 bệnh trên lá ớt chuông, khoai tây và cà chua từ một tấm ảnh. Mô hình CNN huấn luyện từ đầu, đúng 94,85% trên 2.076 ảnh kiểm tra chụp từng lá trên nền trơn.",
      tech: "Python, TensorFlow, OpenCV, Flask, Vercel",
      links: [
        {
          text: "Dùng thử LeafScan",
          link: "https://leafscan-zeta.vercel.app/"
        },
        {
          text: "Mã nguồn LeafScan",
          link: "https://github.com/MinhTan210905/LeafScan"
        }
      ],
      steps: [
        "Tách lá khỏi nền theo ngưỡng màu",
        "Tăng tương phản để vết bệnh hiện rõ",
        "CNN chọn bệnh khớp nhất, báo khi chưa chắc"
      ],
      figure: "Từ ảnh chụp tới kết quả"
    },
    {
      name: "VoltRoute",
      note: "Đồ án nhóm, môn Trí tuệ nhân tạo (Artificial Intelligence), 2025",
      desc: "Tìm đường cho ô tô điện bằng thuật toán A*, có tính mức pin, thời gian sạc, trạm thu phí và độ cao địa hình. Xe đi tới khi pin còn khoảng 40% mới tìm trạm sạc ở đoạn kế tiếp. Nhập được địa chỉ bất kỳ và mở lộ trình trong Google Maps.",
      tech: "Python, Streamlit, MapLibre, Valhalla, Vercel",
      links: [
        {
          text: "Dùng thử VoltRoute",
          link: "https://volt-route-omega.vercel.app/"
        },
        {
          text: "Mã nguồn VoltRoute",
          link: "https://github.com/MinhTan210905/VoltRoute"
        }
      ],
      list: [
        "Đi nhanh nhất",
        "Quãng đường ngắn nhất",
        "Ít tiền sạc và phí đường nhất",
        "Ít lần dừng sạc nhất"
      ],
      figure: "Bốn cách tối ưu lộ trình"
    }
  ],
  othersTitle: "Đồ án khác",
  others: [
    {
      name: "EduEnroll",
      desc: "Quản lý tuyển sinh đại học với bốn phân hệ: Bộ, Sở, trường và thí sinh.",
      tech: "Node.js, MySQL",
      link: "https://github.com/MinhTan210905/EduEnroll"
    },
    {
      name: "VisualGraph",
      desc: "Vẽ đồ thị bằng chuột rồi xem từng bước chạy của Prim và Dijkstra.",
      tech: "C#, WinForms",
      link: "https://github.com/MinhTan210905/VisualGraph"
    },
    {
      name: "BookVerse",
      desc: "Quản lý nhà sách: kho, hóa đơn, công nợ và báo cáo doanh thu. Đồ án nhóm.",
      tech: "C#, WinForms, SQL Server",
      link: "https://github.com/MinhTan210905/BookVerse"
    }
  ]
};

export const skills = {
  title: "Kỹ năng",
  rows: [
    {
      name: "Web",
      items: "React, Node.js, Express, PHP CodeIgniter, MySQL",
      used: "Khám phá TP.HCM, BookSwap, EduEnroll"
    },
    {
      name: "AI và dữ liệu",
      items:
        "Python, PyTorch, TensorFlow, OpenCV, Transformers, Streamlit, Gemini API, OpenAI API, truy xuất kiến thức (RAG)",
      used: "Trợ lý Toán rời rạc, Lọc bình luận độc hại, LeafScan, VoltRoute"
    },
    {
      name: "Ứng dụng máy tính",
      items: "C#, WinForms, SQL Server",
      used: "VisualGraph, BookVerse"
    },
    {
      name: "Low-code",
      items: "Mendix, AppSheet",
      used: "Ứng dụng điểm danh"
    },
    {
      name: "Công cụ",
      items:
        "Git, GitHub Actions, Google Colab, Hugging Face, Figma, Trello, Vercel, Render",
      used: "Khám phá TP.HCM, Trợ lý Toán rời rạc"
    }
  ]
};

export const education = {
  title: "Học vấn",
  school: "Trường Đại học Sư phạm TP.\u00a0Hồ\u00a0Chí\u00a0Minh",
  major: "Song ngành Công nghệ Thông tin và Sư phạm Tin học",
  time: "2023 đến nay, đang học năm 4",
  research: [
    {
      name: "Ứng dụng No-code điểm danh ngoại khóa",
      by: "Đề tài NCKH số 14, cấp Khoa CNTT, 2024–2025"
    },
    {
      name: "Website đa phương tiện Khám phá TP.HCM",
      by: "Hỗ trợ đề tài NCKH cấp Khoa, mã số 328, của Khoa Giáo dục Tiểu học, 2025–2026"
    }
  ]
};

export const certificates = {
  title: "Chứng chỉ",
  items: [
    {
      name: "Supervised Machine Learning: Regression and Classification",
      by: "DeepLearning.AI và Stanford Online, 2026"
    },
    {name: "Mendix Rapid Developer", by: "Mendix Academy"}
  ]
};

export const contact = {
  title: "Liên hệ",
  text: "Bạn muốn trao đổi về AI, EdTech hay hỏi thêm về một dự án ở trên thì cứ nhắn mình."
};
