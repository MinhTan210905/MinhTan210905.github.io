// Bản tiếng Anh của portfolio.js. Hai file có cùng các mục, nên sửa bên kia
// thì sửa luôn bên này.

export const ui = {
  language: "en",
  locale: "en-US",
  pageTitle: "Bùi Minh Tân | IT and Informatics Teacher Education student",
  pageDescription:
    "Bùi Minh Tân, fourth-year student of Information Technology and Informatics Teacher Education at Ho Chi Minh City University of Education. Web projects, AI for education and research.",
  switchLanguage: "Tiếng Việt",
  lightTheme: "Light",
  darkTheme: "Dark",
  sections: "Page sections",
  seeProjects: "See projects",
  readPaper: "Read the paper",
  minutes: "minutes",
  usedIn: "Used in",
  sourceCode: name => `${name} source code`
};

export const profile = {
  name: "Bùi Minh Tân",
  role: "Fourth-year student at Ho Chi Minh City University of Education, with a double major in Information Technology and Informatics Teacher Education.",
  intro:
    "I build websites and AI applications, mostly for teaching and learning. I have made a question-answering model for discrete mathematics and a filter for toxic Vietnamese comments, taken part in two research projects, and built a few websites and a route planner for electric cars.",
  email: "tan210905@gmail.com",
  phone: "0394952938",
  github: "https://github.com/MinhTan210905",
  linkedin: "https://linkedin.com/in/tan-minh-lm10",
  huggingface: "https://huggingface.co/Minhtan210905"
};

export const plot = {
  label:
    "Electric vehicle charging points from north to south and the islands of Vietnam, including Hoàng Sa and Trường Sa, drawn by coordinates",
  cityNames: {"TP.HCM": "HCMC"},
  caption: (total, total150) =>
    `The dots are ${total} public charging stations in service across Vietnam, from the data of VoltRoute, our team's route planner. The larger dots are the ${total150} stations listed at 150 kW or more. The stars are islands with no station yet.`
};

export const research = {
  title: "Research",
  paper: {
    name: "Designing a “No code” attendance application for extracurricular classes",
    source:
      "TNU Journal of Science and Technology, 230(07), pp. 188–197, 2025. In Vietnamese, with an English abstract. I am the first of six authors.",
    summary:
      "An application made with AppSheet and Google Sheets. Students can check in only when they are within 100 m of the class and take a photo on the spot.",
    link: "https://doi.org/10.34238/tnu-jst.12429"
  },
  result: {
    title: "Time to take attendance in one session",
    max: 8,
    rows: [
      {label: "Before", from: 6, to: 8},
      {label: "With the application", from: 1, to: 2}
    ],
    note: "One-month trial with classes of about 30 students. Average attendance errors fell from 4 to 1."
  }
};

export const projects = {
  title: "Projects",
  featured: [
    {
      name: "Discrete Math Assistant",
      note: "Natural Language Processing (NLP) course, 2026",
      desc: "A chatbot that answers discrete mathematics questions in Vietnamese, using a Transformer model trained from scratch rather than an existing one. My team built a small version first, then I made an 87-million-parameter version.",
      tech: "Python, PyTorch, FastAPI, Google Colab",
      links: [
        {
          text: "87M model on Hugging Face",
          link: "https://huggingface.co/Minhtan210905/Toan-Roi-Rac-87M"
        },
        {
          text: "87M source code",
          link: "https://github.com/MinhTan210905/Toan-Roi-Rac-87M"
        }
      ],
      columns: [
        {
          title: "87 million parameters",
          items: [
            "The version I made on my own",
            "12-layer Transformer, trained on Google Colab"
          ]
        },
        {
          title: "3.7 million parameters",
          items: [
            "The version made with my team",
            "Trained on 5,660 question and answer pairs"
          ]
        }
      ]
    },
    {
      name: "Toxic Comment Filter",
      note: "Text Mining course, 2026",
      desc: "Finds offensive and hateful Vietnamese comments on social media and livestreams, including Gen Z spelling. My team first labelled each word, then switched to judging the whole sentence.",
      tech: "Python, PyTorch, Transformers, PhoBERT, Google Colab",
      links: [
        {
          text: "Whole-sentence model",
          link: "https://huggingface.co/Minhtan210905/phobert-toxic-genz-v2"
        },
        {
          text: "Word-by-word model",
          link: "https://huggingface.co/Minhtan210905/PhoBERT-BIO-Sequence-Labeling"
        }
      ],
      columns: [
        {
          title: "Approach 1: label each word",
          items: [
            "About 53,000 sentences, extended from the ViHOS dataset",
            "Shows where the toxic part is in a sentence"
          ]
        },
        {
          title: "Approach 2: judge the sentence",
          items: [
            "42,000 comments and livestream chat lines",
            "Three labels: normal, offensive, hateful",
            "93.62% accuracy, 85.91% macro F1"
          ]
        }
      ],
      figure: "The two approaches"
    },
    {
      name: "Discover Ho Chi Minh City",
      note: "Support for a research project of the Faculty of Primary Education, 2025–2026",
      desc: "A website that helps fourth graders learn about the city's geography, history and culture through reading lessons, games and a Gemini chatbot. Schools, teachers and students have their own accounts, with a gradebook. I helped with the prototype design and the web development.",
      tech: "React, Node.js, Express, MySQL, Gemini API",
      links: [
        {
          text: "Open Discover Ho Chi Minh City",
          link: "https://thanh-pho-em-yeu.vercel.app/"
        },
        {
          text: "Discover Ho Chi Minh City source code",
          link: "https://github.com/MinhTan210905/DISCOVER-HO-CHI-MINH-CITY"
        }
      ],
      columns: [
        {
          title: "Geography",
          items: [
            "Red Apple's adventure",
            "Crossword hunt",
            "Mysteries of nature",
            "The happy eatery"
          ]
        },
        {title: "History", items: ["Sort the monuments", "Solve the mystery"]},
        {
          title: "Culture",
          items: [
            "Guess the word from pictures",
            "Match the village to its craft",
            "Festivals in my area"
          ]
        }
      ],
      figure: "9 review games by topic"
    },
    {
      name: "BookSwap",
      note: "Team project, PHP Programming course, 2026",
      desc: "A place for students at our university to buy, sell and swap books and study materials. Posts and comments go through two word filters: pattern matching first, then Gemini.",
      tech: "PHP, CodeIgniter, MySQL, Gemini API",
      link: "https://github.com/MinhTan210905/PHP_CodeIgniter_TradingDocument",
      steps: [
        "The buyer orders a book and gets a QR code or OTP",
        "They meet, and the seller scans or types in the code",
        "The order is confirmed as delivered"
      ],
      figure: "How a handover is confirmed"
    },
    {
      name: "LeafScan",
      note: "Team project, Machine Learning and Digital Image Processing courses, 2025",
      desc: "Recognises 12 diseases on bell pepper, potato and tomato leaves from one photo. The CNN was trained from scratch and is 94.85% accurate on 2,076 test photos of single leaves on a plain background.",
      tech: "Python, TensorFlow, OpenCV, Flask, Vercel",
      links: [
        {
          text: "Try LeafScan",
          link: "https://leafscan-zeta.vercel.app/"
        },
        {
          text: "LeafScan source code",
          link: "https://github.com/MinhTan210905/LeafScan"
        }
      ],
      steps: [
        "Separate the leaf from the background by colour",
        "Raise the contrast so the spots stand out",
        "The CNN picks the closest disease and says when it is unsure"
      ],
      figure: "From photo to result"
    },
    {
      name: "VoltRoute",
      note: "Team project, Artificial Intelligence course, 2025",
      desc: "Plans routes for electric cars in Vietnam with the A* algorithm, taking battery level, charging time, tolls and elevation into account. The car drives until the battery is at about 40% before looking for a station on the next stretch. You can type any address and open the route in Google Maps.",
      tech: "Python, Streamlit, MapLibre, Valhalla, Vercel",
      links: [
        {
          text: "Try VoltRoute",
          link: "https://volt-route-omega.vercel.app/"
        },
        {
          text: "VoltRoute source code",
          link: "https://github.com/MinhTan210905/VoltRoute"
        }
      ],
      list: [
        "Fastest trip",
        "Shortest distance",
        "Lowest charging and toll cost",
        "Fewest charging stops"
      ],
      figure: "Four ways to plan a route"
    }
  ],
  othersTitle: "Other projects",
  others: [
    {
      name: "EduEnroll",
      desc: "University admissions management with four parts: the ministry, provincial departments, universities and applicants.",
      tech: "Node.js, MySQL",
      link: "https://github.com/MinhTan210905/EduEnroll"
    },
    {
      name: "VisualGraph",
      desc: "Draw a graph with the mouse, then watch Prim and Dijkstra run step by step.",
      tech: "C#, WinForms",
      link: "https://github.com/MinhTan210905/VisualGraph"
    },
    {
      name: "BookVerse",
      desc: "Bookshop management: stock, invoices, debts and sales reports. Team project.",
      tech: "C#, WinForms, SQL Server",
      link: "https://github.com/MinhTan210905/BookVerse"
    }
  ]
};

export const skills = {
  title: "Skills",
  rows: [
    {
      name: "Web",
      items: "React, Node.js, Express, PHP CodeIgniter, MySQL",
      used: "Discover Ho Chi Minh City, BookSwap, EduEnroll"
    },
    {
      name: "AI and data",
      items:
        "Python, PyTorch, TensorFlow, OpenCV, Transformers, Streamlit, Gemini API, OpenAI API, retrieval-augmented generation (RAG)",
      used: "Discrete Math Assistant, Toxic Comment Filter, LeafScan, VoltRoute"
    },
    {
      name: "Desktop applications",
      items: "C#, WinForms, SQL Server",
      used: "VisualGraph, BookVerse"
    },
    {
      name: "Low-code",
      items: "Mendix, AppSheet",
      used: "Attendance application"
    },
    {
      name: "Tools",
      items:
        "Git, GitHub Actions, Google Colab, Hugging Face, Figma, Trello, Vercel, Render",
      used: "Discover Ho Chi Minh City, Discrete Math Assistant"
    }
  ]
};

export const education = {
  title: "Education",
  school: "Ho Chi Minh City University of Education",
  major: "Information Technology and Informatics Teacher Education",
  time: "2023 to present, now in fourth year",
  research: [
    {
      name: "No-code attendance application for extracurricular classes",
      by: "Student research project no. 14, Faculty of Information Technology, 2024–2025"
    },
    {
      name: "Discover Ho Chi Minh City multimedia website",
      by: "Support for faculty-level research project no. 328, Faculty of Primary Education, 2025–2026"
    }
  ]
};

export const certificates = {
  title: "Certificates",
  items: [
    {
      name: "Supervised Machine Learning: Regression and Classification",
      by: "DeepLearning.AI and Stanford Online, 2026"
    },
    {name: "Mendix Rapid Developer", by: "Mendix Academy"}
  ]
};

export const contact = {
  title: "Contact",
  text: "If you would like to talk about AI or EdTech, or ask about one of the projects above, send me a message."
};
