export const PROFILE = {
  name: "Y S Abdul Fahime",
  role: "AI & Data Science Engineer",
  roleLong: "AI & Data Science Engineer | Full-Stack & Generative AI Developer",
  location: "Sharjah, UAE",
  coords: "25.3463° N, 55.4211° E",
  email: "fahimabdul426@gmail.com",
  phoneDisplay: "+971 55 177 6866",
  phoneHref: "tel:+971551776866",
  whatsapp: "https://wa.me/971551776866",
  linkedin: "https://linkedin.com/in/abdulfahime",
  github: "https://github.com/Fahim426",
  cv: "/resume.pdf",
  cvName: "Abdul-Fahime-Resume.pdf",
  intro:
    "I build LLM-powered products and production web systems — from a Gemini voice assistant that speaks Malayalam and English, to SQL-heavy financial reports running on Ubuntu servers.",
  summary:
    "AI & Full-Stack Engineer with a Bachelor's degree in Artificial Intelligence and Data Science, and hands-on experience building production web applications and LLM-powered solutions. Python, FastAPI, React and Node.js on one side; prompt engineering, voice, and API integration on the other — with SQL reporting and server deployment to carry it all the way to production.",
};

export const FACTS = [
  { k: "Based in", v: "Sharjah, UAE" },
  { k: "Availability", v: "Immediate joining" },
  { k: "Focus", v: "GenAI · FastAPI · React" },
  { k: "Education", v: "B.Tech AI & DS, 2026" },
];

export const PILLARS = [
  {
    n: "A",
    title: "Generative AI",
    text: "LLM assistants, prompt engineering, intent recognition and multi-turn conversation design — with Gemini, Whisper and Edge-TTS.",
  },
  {
    n: "B",
    title: "Full-stack products",
    text: "React and Node.js or FastAPI front to back, role-based access, REST and WebSocket APIs on MySQL and PostgreSQL.",
  },
  {
    n: "C",
    title: "Production & data",
    text: "Complex SQL reporting, verified fixes, Nginx + PM2 + SSL deployments, backups and rollbacks on Ubuntu.",
  },
];

export type VisualKey = "tenants" | "carttalk" | "lms" | "eco";

export interface Project {
  id: string;
  visual: VisualKey;
  title: string;
  kind: string;
  org: string;
  period: string;
  blurb: string;
  stack: string[];
  points: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "01",
    visual: "tenants",
    title: "Tenants Management System",
    kind: "Full-stack · Live in production",
    org: "Smartflix Technologies · Sharjah, UAE (Remote)",
    period: "May – Oct 2026",
    blurb: "A live property management web application for a real estate company.",
    stack: ["React", "Node.js", "Express", "MySQL", "Nginx", "PM2"],
    points: [
      "Developed and maintained a full-stack system for managing properties, units, tenants, contracts, receipts, expenses and owners, with role-based access.",
      "Built and optimised financial reports — income and expense summaries, unit reports, additional collections and deposit registers — using complex SQL with window functions and aggregation.",
      "Diagnosed and fixed data-accuracy issues in reports, including duplicate rows, phantom rows and vacant-unit receipts; validated every fix against production data across 792 report runs, confirming no totals changed.",
      "Migrated production to a new Ubuntu server using Nginx, PM2, SSL and MySQL 8, and managed database backup, restore and rollback.",
      "Streamlined day-to-day operations by giving staff a single system for tracking contracts, receipts, deposits and owner payouts, replacing manual record-keeping.",
    ],
  },
  {
    id: "02",
    visual: "carttalk",
    title: "CartTalk — AI Voice Grocery Assistant",
    kind: "Generative AI · Full-stack",
    org: "Smartflix Technologies · Sharjah, UAE (Remote)",
    period: "2026",
    blurb: "A multilingual voice assistant that turns spoken requests into real cart and order actions.",
    stack: ["Python", "FastAPI", "React", "Gemini API", "Edge-TTS", "PostgreSQL", "WebSocket"],
    points: [
      "Engineered an LLM-powered multilingual voice assistant using the Google Gemini API, enabling contextual conversations, intent recognition and natural language interactions in Malayalam and English.",
      "Integrated the LLM with FastAPI backend services to execute product searches, inventory validation, cart operations and order processing through structured interactions.",
      "Developed prompt engineering and conversation management workflows for multi-turn interactions, contextual understanding and reliable AI-generated responses.",
      "Implemented AI-driven recipe assistance and product recommendations from available inventory data.",
      "Built real-time voice workflows with WebSockets and Edge-TTS, backed by PostgreSQL; added fallback handling for unclear speech and out-of-stock items, suggesting alternatives automatically.",
    ],
  },
  {
    id: "03",
    visual: "lms",
    title: "Multi-modal AI Content Moderation",
    kind: "Machine learning · LMS platform",
    org: "Webcoffee Innovations · Ernakulam, India",
    period: "May – Jul 2025",
    blurb: "Automated review of image, audio and video content for a learning management platform.",
    stack: ["Python", "OpenCV", "Whisper AI", "FFmpeg", "OCR", "Text classification"],
    points: [
      "Designed and delivered a multi-modal AI content moderation solution covering image, audio and video content.",
      "Developed OCR, text classification and Whisper-based transcription modules using Python, OpenCV and FFmpeg to support automated content review.",
      "Created prompt engineering workflows that improved response accuracy, relevance and user experience.",
      "Worked in an Agile team with cross-functional colleagues, contributing machine learning features across the full development lifecycle.",
    ],
  },
  {
    id: "04",
    visual: "eco",
    title: "EcoBurner India — Corporate Website",
    kind: "Web design & development · Client project",
    org: "Freelance · India",
    period: "Jun – Jul 2026",
    blurb: "A corporate site for a distributor of sustainable energy products.",
    stack: ["Responsive design", "Product showcase pages", "Enquiry forms", "Landing pages"],
    points: [
      "Designed and developed the corporate website for EcoBurner India, presenting the brand professionally to business customers.",
      "Collaborated directly with the client to understand business requirements and delivered to the agreed timeline.",
      "Built responsive product showcase pages, enquiry and contact forms, and sustainability-focused landing pages optimised for desktop and mobile.",
      "Kept the interface clean and easy to navigate to support customer enquiries and lead generation.",
    ],
  },
];

export const SKILLS = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL"] },
  {
    group: "Frameworks",
    items: ["FastAPI", "Flask", "Node.js", "Express", "React.js", "Streamlit", "PyTorch"],
  },
  {
    group: "AI / ML",
    items: ["LLMs", "RAG", "Prompt Engineering", "Whisper AI", "Edge-TTS", "HuggingFace Transformers", "Real-ESRGAN", "TensorFlow"],
  },
  { group: "Libraries", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "OpenCV"] },
  { group: "Data & Tools", items: ["MySQL", "PostgreSQL", "REST APIs", "WebSocket", "FFmpeg", "Git"] },
  { group: "Deployment", items: ["Nginx", "PM2", "Ubuntu Server", "SSL"] },
];

export const ROLES = [
  {
    period: "May 2026 – Oct 2026",
    title: "Full-Stack Developer",
    org: "Smartflix Technologies Pvt. Ltd",
    place: "Sharjah, UAE · Remote",
    text: "Shipped and maintained a live property management platform and built an LLM voice assistant from prompt design to PostgreSQL-backed order flow.",
    link: ["Tenants Management System", "CartTalk"],
  },
  {
    period: "Jun 2026 – Jul 2026",
    title: "Freelance Web Developer",
    org: "EcoBurner India Corporate Website",
    place: "India",
    text: "Designed and delivered a responsive corporate website, working directly with the client on requirements and timelines.",
    link: [],
  },
  {
    period: "May 2025 – Jul 2025",
    title: "Engineer",
    org: "Webcoffee Innovations Pvt. Ltd",
    place: "Ernakulam, India",
    text: "Built OCR, classification and Whisper-based transcription modules for a multi-modal moderation system in an Agile team.",
    link: [],
  },
];

export const EDUCATION = {
  degree: "B.Tech — Artificial Intelligence & Data Science",
  school: "MES College of Engineering, Kuttippuram, Kerala, India",
  period: "Oct 2022 – Apr 2026",
};

export const CERT = {
  name: "Python for Data Science",
  issuer: "NPTEL, IIT Madras",
  date: "Aug 2024",
};
