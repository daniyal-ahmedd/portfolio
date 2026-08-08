import { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  bio: {
    name: "Daniyal Ahmed",
    title: "Software Engineer & Algorithmic Systems Developer",
    headline: "Engineered low-latency trading algorithms, scalable Python/Django REST APIs, AI/ML integrations, and cross-platform Flutter applications.",
    location: "Lahore, Punjab, Pakistan",
    availableForWork: true,
    aboutText: [
      "I am a results-oriented Software Engineer specializing in Python and Django backend development, low-latency automated trading algorithms, and intelligent AI/ML solution integrations.",
      "At Psi Square, I develop and deploy automated trading algorithms across MetaTrader 4/5 (MT4/MT5), TradingView (Pine Script), and NinjaTrader 8 (NinjaScript/C#), optimizing execution paths and trade lifecycle management under real-time market conditions.",
      "Holding a Bachelor of Science in Computer Science (BSCS, GPA 3.5) from Government College University (GCU) Lahore, I focus on building impactful products in intelligent automation and data-driven systems while delivering clean, maintainable code."
    ],
    socials: [
      {
        platform: "GitHub",
        url: "https://github.com/daniyal-ahmedd",
        iconName: "Github"
      },
      {
        platform: "LinkedIn",
        url: "https://linkedin.com/in/daniyalahmedd",
        iconName: "Linkedin"
      },
      {
        platform: "Email",
        url: "mailto:daniyal.ahmedgcu@gmail.com",
        iconName: "Mail"
      }
    ],
    resumeUrl: "/daniyal_ahmed_cv.pdf"
  },

  experiences: [
    {
      id: "exp-psi-square",
      role: "Associate Software Engineer",
      company: "Psi Square",
      period: "Mar 2026 – Present",
      location: "Lahore, Punjab",
      description: [
        "Developed and deployed automated trading algorithms across MetaTrader 4 (MT4), MetaTrader 5 (MT5), TradingView (Pine Script), and NinjaTrader 8 (NinjaScript/C#).",
        "Engineered low-latency trading algorithms, optimizing execution paths and minimizing processing overhead for real-time market conditions.",
        "Implemented advanced trade lifecycle management, including dynamic position sizing, partial closing, trailing stops, breakeven logic, and multi-target execution.",
        "Reduced algorithm execution latency by 10% through optimized data structures and execution flow."
      ],
      skills: ["Pine Script", "NinjaScript", "C#", "MT4 / MT5", "Algorithms", "Low-Latency Systems"]
    },
    {
      id: "exp-nexquery",
      role: "Python Django Developer Intern",
      company: "Nexquery Pvt. LTD",
      period: "Jul 2025 – Oct 2025",
      location: "Lahore, Punjab",
      description: [
        "Implemented a custom user authentication model with JWT tokens.",
        "Designed robust relational database schemas using PostgreSQL, adhering to ACID properties to ensure high data integrity and reliable transaction processing.",
        "Maintained comprehensive API documentation and Postman collections to streamline frontend integration and testing workflows.",
        "Designed a complete database schema for the HRMS module."
      ],
      skills: ["Python", "Django", "PostgreSQL", "JWT Authentication", "REST APIs", "Postman"]
    },
    {
      id: "exp-itsolera",
      role: "Flutter Developer Intern",
      company: "ITSolera",
      period: "Oct 2024 – Dec 2024",
      location: "Remote",
      description: [
        "Developed interactive mobile applications using Flutter and Dart.",
        "Integrated Flutter with backend services achieving 10ms response times.",
        "Integrated third-party APIs like OpenWeather for real-time data telemetry.",
        "Led the team to accelerate collective team productivity by 25%."
      ],
      skills: ["Flutter", "Dart", "REST APIs", "OpenWeather API", "Mobile App Dev"]
    }
  ],

  projects: [
    {
      id: "proj-crop-care",
      title: "Crop Care - Intelligent Potato Crop Management",
      description: "AI-powered agricultural management platform featuring leaf disease detection with 92% accuracy, predictive crop lifecycle planning, and yield optimization.",
      longDescription: "Created an intelligent potato crop management system featuring AI-powered leaf disease detection (92% accuracy), predictive crop lifecycle calculator for optimal planting schedules, and personalized yield recommendations. Deployed scalable backend infrastructure on AWS EC2 supporting 100+ concurrent users.",
      category: "AI/ML",
      technologies: ["Django", "Flutter", "Machine Learning", "AWS EC2", "Mistral API", "Python"],
      githubUrl: "https://github.com/daniyal-ahmedd/CropCare_django_apis",
      featured: true
    },
    {
      id: "proj-symphora",
      title: "Symphora - HRMS & Project Management System",
      description: "Comprehensive HRMS and Project Management platform with JWT authentication, 20+ optimized DRF API endpoints (~40% faster retrieval), and Redis caching.",
      longDescription: "Developed a full-featured HRMS and Project Management system using Django REST Framework and Next.js, securing API access for 50+ users. Engineered 20+ optimized API endpoints with server-side pagination, dynamic search filtering, and Redis caching achieving sub-millisecond invitation token latency.",
      category: "Web",
      technologies: ["Django REST Framework", "Next.js", "Redis", "PostgreSQL", "JWT", "AWS EC2"],
      githubUrl: "https://github.com/daniyal-ahmedd/",
      featured: true
    },
    {
      id: "proj-intelli-tag",
      title: "Intelli-Tag AI - Tag Recommendation Microservice",
      description: "High-throughput AI microservice using FastAPI and KeyBERT for real-time contextual tag extraction (<200 ms response time), handling 1000+ requests/day.",
      longDescription: "Built IntelliTag, an AI-powered microservice using FastAPI, Python, and KeyBERT to automatically extract contextual tags from text content. Designed a high-throughput microservice architecture (<200ms response time) supporting blog platforms, reducing manual tagging effort by 75%.",
      category: "AI/ML",
      technologies: ["FastAPI", "Python", "KeyBERT", "NLP", "Mistral API", "SQLite"],
      githubUrl: "https://github.com/daniyal-ahmedd/intellitag_backend",
      featured: true
    },
    {
      id: "proj-farmer-companion",
      title: "Farmer Companion - Agricultural E-Commerce App",
      description: "Cross-platform Flutter mobile marketplace with 15+ screens enabling farmers to browse and purchase seeds, fertilizers, and tools with seamless checkout.",
      longDescription: "Engineered a cross-platform Flutter/Dart agricultural e-commerce application with a dual-module architecture. Created a digital marketplace featuring 15+ distinct screens and seamless cart/checkout flows optimized for rural accessibility across Android and iOS.",
      category: "Mobile",
      technologies: ["Flutter", "Dart", "Firebase", "Cross-Platform UI"],
      githubUrl: "https://github.com/daniyal-ahmedd/farmer_companion",
      featured: true
    },
    {
      id: "proj-pharmacy-management",
      title: "Pharmacy Management & Supply Chain Architecture",
      description: "Robust relational database architecture for pharmaceutical inventory, automated expiry monitoring (95% waste reduction), and supply chain optimization.",
      longDescription: "Constructed database architecture managing pharmaceutical inventory, automated expiry date monitoring (preventing 95% of waste incidents), and supplier relationship workflows improving procurement efficiency by 35%.",
      category: "Tools",
      technologies: ["Microsoft SQL Server", "Postman", "Database Design", "ACID Compliance"],
      githubUrl: "https://github.com/daniyal-ahmedd/pharmacy_management_system",
      featured: false
    },
    {
      id: "proj-slot-machine",
      title: "Slot Machine Simulation & Randomization Engine",
      description: "Console-based betting simulation engine featuring 3x3 reel grids, weighted randomization algorithms, real-time balance tracking, and 2D array payout traversal.",
      longDescription: "Developed a console betting simulation with weighted randomization algorithms managing distinct occurrence probabilities across 4 symbol types, 3 customizable paylines, and dynamic 2D array win-validation traversal.",
      category: "Tools",
      technologies: ["Python", "Algorithms", "2D Array Traversal", "Math & Logic"],
      githubUrl: "https://github.com/daniyal-ahmedd/PythonSlotMachine",
      featured: false
    }
  ],

  skillCategories: [
    {
      title: "Quantitative & Algorithmic Trading",
      skills: [
        { name: "Automated Trading Algorithms", level: "Expert" },
        { name: "MetaTrader 4 & 5 (MT4/MT5)", level: "Expert" },
        { name: "Pine Script (TradingView)", level: "Expert" },
        { name: "NinjaScript & C# (NinjaTrader 8)", level: "Advanced" },
        { name: "Low-Latency Execution Optimization", level: "Advanced" },
        { name: "Trade Lifecycle & Risk Management", level: "Expert" }
      ]
    },
    {
      title: "Backend & Web Frameworks",
      skills: [
        { name: "Python", level: "Expert" },
        { name: "Django / Django REST Framework", level: "Expert" },
        { name: "FastAPI / Node.js", level: "Advanced" },
        { name: "JavaScript / TypeScript", level: "Advanced" },
        { name: "C / C++ / Java", level: "Intermediate" },
        { name: "RESTful APIs & JWT Authentication", level: "Expert" }
      ]
    },
    {
      title: "Databases, Cloud & DevOps",
      skills: [
        { name: "PostgreSQL & SQLite", level: "Expert" },
        { name: "MySQL & MS SQL Server", level: "Advanced" },
        { name: "Redis Caching (Sub-ms Latency)", level: "Advanced" },
        { name: "AWS (EC2) & Docker", level: "Intermediate" },
        { name: "Git & GitHub Actions (CI/CD)", level: "Expert" }
      ]
    },
    {
      title: "Mobile, AI/ML & Core Engineering",
      skills: [
        { name: "Flutter & Dart (Mobile)", level: "Advanced" },
        { name: "Machine Learning & NLP", level: "Advanced" },
        { name: "KeyBERT & LLM/Mistral API", level: "Advanced" },
        { name: "Data Structures & Algorithms", level: "Expert" },
        { name: "Postman API Testing", level: "Expert" },
        { name: "Burp Suite & Security Fundamentals", level: "Intermediate" }
      ]
    }
  ],

  contact: {
    email: "daniyal.ahmedgcu@gmail.com",
    location: "Lahore, Punjab, Pakistan",
    responseTime: "Within 24 hours"
  }
};
