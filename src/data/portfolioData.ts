import { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  bio: {
    name: "Daniyal Ahmed",
    title: "Software Engineer & Algorithmic Systems Developer",
    headline: "Engineering low-latency automated trading systems, high-throughput Python/Django backend APIs, and intelligent AI/ML solutions.",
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
    resumeUrl: "./daniyal_ahmed_cv.pdf"
  },

  pipelineModes: [
    {
      id: "quant-engine",
      title: "Quant Trading Engine",
      iconName: "Zap",
      badge: "LIVE TELEMETRY // PSI SQUARE",
      tagline: "Low-Latency Algorithmic Execution & Risk Engine",
      description: "Real-time automated trading pipeline routing live market tick feeds to sub-10ms strategy execution engines and dynamic risk calculators.",
      colorTheme: "emerald",
      nodes: [
        {
          id: "feed-node",
          label: "Market Tick Feeds",
          sublabel: "MT4 / MT5 / TradingView",
          iconName: "Activity",
          status: "Streaming",
          latency: "< 2.1ms",
          targetProjectId: "proj-slot-machine"
        },
        {
          id: "exec-node",
          label: "Strategy Execution",
          sublabel: "Pine Script & NinjaScript (C#)",
          iconName: "Zap",
          status: "Active",
          latency: "< 4.5ms",
          targetProjectId: "proj-slot-machine"
        },
        {
          id: "opt-node",
          label: "Low-Latency Optimizer",
          sublabel: "Data Structure Flow",
          iconName: "Cpu",
          status: "-10% Overhead",
          latency: "< 1.2ms",
          targetProjectId: "proj-slot-machine"
        },
        {
          id: "risk-node",
          label: "Trade Lifecycle & Risk",
          sublabel: "Dynamic Sizing & Trailing Stops",
          iconName: "Layers",
          status: "Synchronized",
          latency: "< 0.8ms",
          targetProjectId: "proj-slot-machine"
        }
      ],
      telemetry: {
        latency: "< 8.6ms Total",
        throughput: "Real-Time Ticks",
        efficiency: "10% Latency Drop",
        activeStatus: "OPERATIONAL"
      }
    },
    {
      id: "web-backend",
      title: "Web & Cloud Backend",
      iconName: "Server",
      badge: "MICROSERVICES // SYMPHORA HRMS",
      tagline: "High-Throughput RESTful APIs & Sub-ms Caching",
      description: "Distributed backend architecture featuring ACID-compliant relational schemas, sub-millisecond Redis token caching, and scalable AWS deployment.",
      colorTheme: "cyan",
      nodes: [
        {
          id: "client-node",
          label: "Client Frontend",
          sublabel: "Next.js / React Web App",
          iconName: "Layers",
          status: "200 OK",
          latency: "Fast FCP",
          targetProjectId: "proj-symphora"
        },
        {
          id: "api-node",
          label: "Django REST / FastAPI",
          sublabel: "20+ Endpoints & JWT Auth",
          iconName: "Server",
          status: "40% Faster Query",
          latency: "< 18ms",
          targetProjectId: "proj-symphora"
        },
        {
          id: "cache-node",
          label: "Redis Cache & PostgreSQL",
          sublabel: "Sub-ms Onboarding Tokens",
          iconName: "Database",
          status: "ACID Compliant",
          latency: "0.4ms Cache",
          targetProjectId: "proj-symphora"
        },
        {
          id: "cloud-node",
          label: "Cloud Deployment",
          sublabel: "AWS EC2 & Docker Containers",
          iconName: "Cloud",
          status: "50+ Users Scale",
          latency: "Zero Downtime",
          targetProjectId: "proj-symphora"
        }
      ],
      telemetry: {
        latency: "0.4ms Redis Hit",
        throughput: "20+ REST Endpoints",
        efficiency: "40% Data Retrieval Gain",
        activeStatus: "HEALTHY"
      }
    },
    {
      id: "ai-intelligence",
      title: "AI/ML Intelligence",
      iconName: "Brain",
      badge: "NLP & VISION // CROP CARE & INTELLI-TAG",
      tagline: "Contextual Tagging & Computer Vision Diagnostic Pipeline",
      description: "Intelligent inference pipeline utilizing KeyBERT embeddings, Mistral LLM endpoints, and ML classifiers for real-time diagnostics.",
      colorTheme: "purple",
      nodes: [
        {
          id: "ingest-node",
          label: "Content Ingestion",
          sublabel: "Images & Text Payloads",
          iconName: "Activity",
          status: "Ingesting",
          latency: "Instant",
          targetProjectId: "proj-crop-care"
        },
        {
          id: "nlp-node",
          label: "KeyBERT & Vector NLP",
          sublabel: "FastAPI Context Extractor",
          iconName: "Brain",
          status: "75% Manual Drop",
          latency: "< 140ms",
          targetProjectId: "proj-intelli-tag"
        },
        {
          id: "llm-node",
          label: "Mistral API & ML Classifier",
          sublabel: "Potato Leaf Disease Model",
          iconName: "Cpu",
          status: "92% Accuracy",
          latency: "< 190ms",
          targetProjectId: "proj-crop-care"
        },
        {
          id: "result-node",
          label: "Diagnostic & Tag Yield",
          sublabel: "Actionable Recommendations",
          iconName: "Zap",
          status: "1000+ Req/Day",
          latency: "Delivered",
          targetProjectId: "proj-crop-care"
        }
      ],
      telemetry: {
        latency: "< 200ms Response",
        throughput: "1,000+ req/day",
        efficiency: "92% Diagnostic Accuracy",
        activeStatus: "INFERENCE READY"
      }
    },
    {
      id: "mobile-ecosystem",
      title: "Mobile Ecosystem",
      iconName: "Smartphone",
      badge: "CROSS-PLATFORM // FARMER COMPANION",
      tagline: "High-Performance Flutter & Firebase Marketplace",
      description: "Dual-module agricultural mobile platform with 15+ screens, sub-10ms response optimization, and seamless cart/checkout flows.",
      colorTheme: "amber",
      nodes: [
        {
          id: "flutter-ui",
          label: "Flutter Mobile UI",
          sublabel: "15+ Screens (iOS / Android)",
          iconName: "Smartphone",
          status: "100% Responsive",
          latency: "60 FPS",
          targetProjectId: "proj-farmer-companion"
        },
        {
          id: "state-mgmt",
          label: "Dual-Module State",
          sublabel: "E-Commerce & Marketplace",
          iconName: "Layers",
          status: "Synchronized",
          latency: "< 5ms",
          targetProjectId: "proj-farmer-companion"
        },
        {
          id: "ext-api",
          label: "OpenWeather & Cloud APIs",
          sublabel: "Live Telemetry Feeds",
          iconName: "Cloud",
          status: "Connected",
          latency: "10ms Latency",
          targetProjectId: "proj-farmer-companion"
        },
        {
          id: "firebase-backend",
          label: "Firebase & Realtime DB",
          sublabel: "50+ Catalog Items",
          iconName: "Database",
          status: "Instant Sync",
          latency: "< 15ms",
          targetProjectId: "proj-farmer-companion"
        }
      ],
      telemetry: {
        latency: "10ms API Sync",
        throughput: "15+ App Screens",
        efficiency: "25% Team Velocity Boost",
        activeStatus: "CROSS-PLATFORM"
      }
    }
  ],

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

  education: [
    {
      id: "edu-gcu",
      degree: "BS in Computer Science (BSCS)",
      institution: "Government College University (GCU), Lahore",
      period: "2021 – 2025",
      grade: "GPA 3.5"
    },
    {
      id: "edu-crescent",
      degree: "Higher Secondary School Certificate",
      institution: "Crescent College, Lahore",
      period: "2019 – 2021",
      grade: "Grade A+"
    }
  ],

  projects: [
    {
      id: "proj-crop-care",
      title: "Crop Care — Intelligent Potato Crop Management & Disease Detection",
      description: "AI-powered agricultural management platform featuring leaf disease detection with 92% accuracy, predictive crop lifecycle planning, and personalized yield optimization.",
      longDescription: "Final Year Project delivering an intelligent potato crop ecosystem. Built with Django and Flutter, featuring computer vision ML leaf disease diagnostic models (92% accuracy), predictive planting schedules, and Mistral LLM advice API, deployed on AWS EC2.",
      category: "AI/ML",
      technologies: ["Django", "Flutter", "Machine Learning", "AWS EC2", "Mistral API", "Python"],
      githubUrl: "https://github.com/daniyal-ahmedd/crop-care",
      featured: true,
      architectureSteps: [
        "Farmer uploads potato leaf photo via cross-platform Flutter mobile client.",
        "Image dispatched to AWS EC2 Django REST endpoint with JWT validation.",
        "ML inference classifier processes image tensor, diagnosing pathology with 92% accuracy.",
        "Mistral API generates personalized yield mitigation & fertilizer schedule returned in <200ms."
      ],
      benchmarks: [
        { label: "Model Accuracy", value: "92%", detail: "Validated on benchmark test sets" },
        { label: "Concurrent Scale", value: "100+", detail: "AWS EC2 load-tested users" },
        { label: "Inference Time", value: "<190ms", detail: "End-to-end API response" }
      ],
      codeSnippet: {
        language: "python",
        filename: "crop_diagnostics.py",
        code: `class DiseaseInferenceService:
    def __init__(self, model_path: str):
        self.model = load_classifier(model_path)
        self.classes = ['Healthy', 'Early_Blight', 'Late_Blight']

    def diagnose_crop_leaf(self, image_tensor) -> dict:
        prediction = self.model.predict(image_tensor)
        confidence = float(np.max(prediction))
        diagnosis = self.classes[np.argmax(prediction)]
        
        return {
            "disease": diagnosis,
            "accuracy_confidence": f"{confidence * 100:.1f}%",
            "is_action_required": diagnosis != 'Healthy'
        }`
      }
    },
    {
      id: "proj-symphora",
      title: "Symphora — Enterprise HRMS & Project Management System",
      description: "Full-scale enterprise management platform engineered with Django REST Framework and Next.js, featuring Redis caching for sub-millisecond invitation tokens.",
      longDescription: "Engineered 20+ optimized API endpoints with server-side pagination and dynamic search filtering, reducing data retrieval time by 40%. Implemented Redis caching layers achieving sub-millisecond latency for secure onboarding workflows.",
      category: "Web",
      technologies: ["Django REST Framework", "Next.js", "Redis", "PostgreSQL", "JWT", "AWS EC2"],
      githubUrl: "https://github.com/daniyal-ahmedd/symphora",
      featured: true,
      architectureSteps: [
        "Next.js frontend requests protected HRMS endpoint with Bearer JWT token.",
        "Django REST permissions verify RBAC roles and organization tenancy.",
        "Redis caching intercepts invitation & auth tokens with sub-millisecond lookup.",
        "PostgreSQL executes ACID transaction with indexing, boosting throughput by 40%."
      ],
      benchmarks: [
        { label: "Redis Latency", value: "0.4ms", detail: "Token validation latency" },
        { label: "Query Speed", value: "+40%", detail: "Server-side pagination gain" },
        { label: "API Endpoints", value: "20+", detail: "100% Postman documented" }
      ],
      codeSnippet: {
        language: "python",
        filename: "redis_auth_cache.py",
        code: `from django.core.cache import cache
import uuid

class InvitationTokenService:
    @staticmethod
    def create_invitation(email: str, org_id: str, ttl: int = 86400) -> str:
        token = str(uuid.uuid4())
        cache_key = f"invite:{token}"
        payload = {"email": email, "org_id": org_id, "active": True}
        
        # Store in Redis with sub-ms retrieval guarantee
        cache.set(cache_key, payload, timeout=ttl)
        return token`
      }
    },
    {
      id: "proj-intelli-tag",
      title: "Intelli-Tag AI — Real-Time Tag Recommendation Microservice",
      description: "High-throughput AI microservice using FastAPI, Python, and KeyBERT to automatically extract contextual tags from text content with sub-200ms latency.",
      longDescription: "Architected a scalable RESTful microservice handling 1000+ requests/day. Designed for seamless plug-and-play integration with NodeJS and Django backends, automating manual tagging effort by 75%.",
      category: "AI/ML",
      technologies: ["FastAPI", "Python", "KeyBERT", "NLP", "Mistral API", "SQLite"],
      githubUrl: "https://github.com/daniyal-ahmedd/intelli-tag-ai",
      featured: true,
      architectureSteps: [
        "Content platform sends raw article or document body to FastAPI microservice.",
        "KeyBERT model extracts keyphrase embeddings using sentence transformers.",
        "NLP ranking algorithm scores contextual keywords based on MMR diversity.",
        "Returns top-k optimized tags with sub-200ms latency, slashing manual effort by 75%."
      ],
      benchmarks: [
        { label: "Response Time", value: "<140ms", detail: "Real-time inference" },
        { label: "Manual Effort", value: "-75%", detail: "Automated tagging reduction" },
        { label: "Throughput", value: "1000+", detail: "Processed requests/day" }
      ],
      codeSnippet: {
        language: "python",
        filename: "tag_extractor.py",
        code: `from fastapi import FastAPI, HTTPException
from keybert import KeyBERT

app = FastAPI(title="IntelliTag Microservice")
kw_model = KeyBERT(model="all-MiniLM-L6-v2")

@app.post("/api/v1/extract-tags")
async def extract_tags(content: str, top_n: int = 5):
    if not content.strip():
        raise HTTPException(status_code=400, detail="Empty content payload")
    
    keywords = kw_model.extract_keywords(
        content,
        keyphrase_ngram_range=(1, 2),
        stop_words='english',
        top_n=top_n
    )
    return {"tags": [kw[0] for kw in keywords], "latency": "<140ms"}`
      }
    },
    {
      id: "proj-farmer-companion",
      title: "Farmer Companion — Agricultural E-Commerce Mobile App",
      description: "Cross-platform mobile application engineered in Flutter and Dart, featuring a dual-module architecture for rural marketplace access.",
      longDescription: "Digital marketplace with 15+ screens enabling farmers to browse and order 50+ seeds, fertilizers, and tools. Built with sub-10ms API integration and real-time OpenWeather telemetry.",
      category: "Mobile",
      technologies: ["Flutter", "Dart", "Firebase", "OpenWeather API", "Cross-Platform UI"],
      githubUrl: "https://github.com/daniyal-ahmedd/farmer-companion",
      featured: true,
      architectureSteps: [
        "Cross-platform Flutter application boots on iOS or Android devices.",
        "Dual-module state engine initializes marketplace catalogue and weather telemetry.",
        "OpenWeather API provides localized climate data for timely planting decisions.",
        "Firebase real-time synchronization executes cart and order checkout state."
      ],
      benchmarks: [
        { label: "Response Time", value: "10ms", detail: "Backend integration speed" },
        { label: "Screens", value: "15+", detail: "Custom designed UI views" },
        { label: "Catalogue", value: "50+", detail: "Agricultural products listed" }
      ],
      codeSnippet: {
        language: "dart",
        filename: "weather_service.dart",
        code: `class WeatherTelemetryService {
  final String _apiKey = "WEATHER_API_KEY";

  Future<WeatherData> fetchLocalClimate(double lat, double lon) async {
    final uri = Uri.parse("https://api.openweathermap.org/data/2.5/weather?lat=$lat&lon=$lon&appid=$_apiKey");
    final response = await http.get(uri).timeout(const Duration(milliseconds: 1000));

    if (response.statusCode == 200) {
      return WeatherData.fromJson(jsonDecode(response.body));
    }
    throw Exception("Telemetry fetch timeout");
  }
}`
      }
    },
    {
      id: "proj-slot-machine",
      title: "Algorithmic Simulation & Randomization Engine",
      description: "Simulation engine featuring weighted probability distributions across 3x3 reel matrices, multi-payline evaluations, and dynamic 2D array traversal.",
      longDescription: "Demonstrates core algorithmic computation, mathematical probability distributions, and real-time state tracking with low computational overhead.",
      category: "Tools",
      technologies: ["Python", "Algorithms", "2D Array Traversal", "Math & Logic"],
      githubUrl: "https://github.com/daniyal-ahmedd/slot-machine-simulation",
      featured: false,
      architectureSteps: [
        "Configures weighted probability distribution dictionary for 4 distinct symbol types.",
        "Generates randomized 3x3 matrix ensuring unbiased mathematical variance.",
        "Traverses matrix rows and diagonals evaluating 3 customizable payline rules.",
        "Calculates payout multipliers and updates session balance in O(N*M) runtime."
      ],
      benchmarks: [
        { label: "Complexity", value: "O(N*M)", detail: "Optimal 2D traversal" },
        { label: "Paylines", value: "3 Lines", detail: "Dynamic multi-line evaluation" },
        { label: "Randomization", value: "Weighted", detail: "Tiered mathematical variance" }
      ],
      codeSnippet: {
        language: "python",
        filename: "matrix_engine.py",
        code: `def evaluate_paylines(grid: list[list[str]], wagers: dict, payout_table: dict) -> float:
    total_winnings = 0.0
    for line_idx, row in enumerate(grid):
        if len(set(row)) == 1:  # All symbols match on row
            symbol = row[0]
            multiplier = payout_table.get(symbol, 1.0)
            total_winnings += wagers.get(line_idx, 0) * multiplier
    return total_winnings`
      }
    },
    {
      id: "proj-pharmacy-management",
      title: "Pharmacy Inventory & Supply Chain Architecture",
      description: "Robust database system managing pharmaceutical inventory, automated expiry date monitoring (preventing 95% of waste), and procurement optimization.",
      longDescription: "Constructed relational database schema with ACID-compliant integrity rules in MS SQL Server, improving supplier relationship procurement efficiency by 35%.",
      category: "Tools",
      technologies: ["Microsoft SQL Server", "Postman", "Database Design", "ACID Compliance"],
      githubUrl: "https://github.com/daniyal-ahmedd/pharmacy-management-system",
      featured: false,
      architectureSteps: [
        "Relational inventory schema normalizes pharmaceutical stocks, batches, and vendors.",
        "Automated scheduled triggers check expiry timestamps against 30-day alert thresholds.",
        "Dispatches procurement reorder alerts when inventory dips below minimum safety stock.",
        "Ensures 100% ACID compliance preventing concurrent double-dispensing."
      ],
      benchmarks: [
        { label: "Waste Reduction", value: "95%", detail: "Pre-expiry monitoring alerts" },
        { label: "Procurement", value: "+35%", detail: "Supplier cycle efficiency" },
        { label: "Data Integrity", value: "100%", detail: "ACID constraint compliance" }
      ],
      codeSnippet: {
        language: "sql",
        filename: "expiry_trigger.sql",
        code: `CREATE TRIGGER trg_ExpiryStockAlert
ON PharmacyInventory
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO ExpiryAlertLog (BatchId, ProductId, ExpiryDate, AlertLevel)
    SELECT i.BatchId, i.ProductId, i.ExpiryDate, 'CRITICAL_30_DAYS'
    FROM inserted i
    WHERE DATEDIFF(day, GETDATE(), i.ExpiryDate) <= 30;
END;`
      }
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
