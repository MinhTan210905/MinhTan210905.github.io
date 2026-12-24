// Toàn bộ nội dung của trang nằm trong file này.
// Muốn sửa chữ, thêm dự án hay chứng chỉ thì chỉ cần sửa ở đây.

export const profile = {
  name: "Bùi Minh Tân",
  role: "Sinh viên năm 4, song ngành Công nghệ Thông tin và Sư phạm Tin học, Trường Đại học Sư phạm TP.HCM.",
  intro:
    "Mình làm web và ứng dụng AI cho việc dạy và học. Gần đây mình làm BookSwap, nơi sinh viên trong trường trao đổi sách, và hỗ trợ Khoa Giáo dục Tiểu học làm website Khám phá TP.HCM cho học sinh lớp 4.",
  email: "tan210905@gmail.com",
  phone: "0394952938",
  github: "https://github.com/MinhTan210905",
  linkedin: "https://linkedin.com/in/tan-minh-lm10"
};

export const plot = {
  caption: (total, total150) =>
    `Hình chấm là ${total} điểm sạc xe điện trong dữ liệu của VoltRoute, đồ án tìm đường của mình. Chấm to là ${total150} điểm có công suất từ 150 kW.`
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
    note: "Thử nghiệm một tháng với các lớp khoảng 30 sinh viên. Sai sót điểm danh giảm 75%."
  }
};

export const projects = {
  title: "Dự án",
  featured: [
    {
      name: "Khám phá TP.HCM",
      note: "Hỗ trợ đề tài NCKH của Khoa Giáo dục Tiểu học, 2025–2026",
      desc: "Website giúp học sinh lớp 4 tìm hiểu địa lí, lịch sử và văn hóa thành phố qua bài đọc, trò chơi và một chatbot dùng Gemini. Mình hỗ trợ phần thiết kế prototype và làm web.",
      tech: "React, Node.js, Express, MySQL, Gemini API",
      link: "https://github.com/MinhTan210905/DISCOVER-HO-CHI-MINH-CITY",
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
      note: "Đồ án nhóm, môn Lập trình PHP, 2026",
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
      name: "VoltRoute",
      note: "Môn Trí tuệ nhân tạo, 2025",
      desc: "Tìm đường cho ô tô điện bằng thuật toán A*, có tính mức pin, thời gian sạc, trạm thu phí và độ cao địa hình.",
      tech: "Python, Streamlit, Folium, OSRM",
      link: "https://github.com/MinhTan210905/VoltRoute",
      list: [
        "Đi nhanh nhất",
        "Quãng đường ngắn nhất",
        "Ít tiền sạc và phí đường nhất",
        "Ít lần dừng sạc nhất"
      ],
      figure: "Bốn cách tối ưu lộ trình"
    },
    {
      name: "Trợ lý Toán rời rạc",
      note: "Môn Thực hành nghề nghiệp, 2026",
      desc: "Chatbot giải đáp môn Toán rời rạc cho sinh viên Khoa CNTT, có nhớ các lượt hỏi trước trong cuộc trò chuyện.",
      tech: "Python, Node.js, SQLite, OpenAI API",
      link: "https://github.com/MinhTan210905/Discrete-Math-Chatbot",
      steps: [
        "Phân loại câu hỏi: lý thuyết, bài tập hay hỏi tiếp",
        "Tìm đoạn kiến thức liên quan theo từ khóa và theo nghĩa",
        "Viết câu trả lời theo kiểu gia sư"
      ],
      figure: "Đường đi của một câu hỏi"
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
        "Python, Streamlit, Gemini API, OpenAI API, truy xuất kiến thức (RAG)",
      used: "VoltRoute, Trợ lý Toán rời rạc"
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
      items: "Git, GitHub Actions, Figma, Trello, Vercel, Render",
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
      by: "Đề tài NCKH cấp Khoa CNTT, 2024–2025"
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
    {name: "Mendix Rapid Developer", by: "Mendix Academy"},
    {name: "Introduction to Generative AI", by: "Google Cloud"},
    {name: "Introduction to Large Language Models", by: "Google Cloud"},
    {
      name: "Learning Microsoft 365 Copilot for Work",
      by: "LinkedIn Learning, 2024"
    }
  ]
};

export const contact = {
  title: "Liên hệ",
  text: "Bạn muốn trao đổi về AI, EdTech hay hỏi thêm về một dự án ở trên thì cứ nhắn mình."
};
