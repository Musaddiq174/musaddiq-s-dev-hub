export const profile = {
  name: "Musaddiq Hussain",
  title: "Python & Generative AI Developer",
  subtitle: "Django & FastAPI · REST APIs · LLMs & RAG",
  fullTitle: "Python & Generative AI Developer | Django & FastAPI · REST APIs · LLMs & RAG",
  location: "Lahore, Punjab, Pakistan",
  email: "musaddiqh02@gmail.com",
  phone: "+92 306 9744983",
  phoneHref: "tel:+923069744983",
  github: "https://github.com/Musaddiq174",
  linkedin: "https://linkedin.com/in/musaddiq-hussain/",
  intro:
    "I build backend APIs and AI-powered web applications using Python, Django, and FastAPI. I work with LLM APIs, RAG, and LangChain, and pair them with React and Next.js to take features from database to interface, with a focus on clean code, secure authentication, and practical problem-solving.",
  about: [
    "I'm a Python and Generative AI developer who builds backend APIs and AI-powered web applications. I work with Django, Django REST Framework, and FastAPI on the backend, and with LLM APIs, RAG, and LangChain on the AI side.",
    "As an Associate Software Engineer at VisNext Software Solutions, I developed Python and Django backend solutions that improved system performance by 30%, and I supported senior developers in building and maintaining RESTful APIs.",
    "I've deployed 7 web applications, and I'm now going deeper into RAG pipelines and AI agents. I'm looking for a Python, backend, or Generative AI role where I can contribute to real products and keep growing.",
  ].join("\n\n"),
  education: {
    degree: "Bachelor of Science in Computer Science",
    school: "University of Central Punjab",
    period: "Graduated 2025",
    location: "Lahore, Pakistan",
    certifications: [
      "AWS Academy Cloud Foundations (2024)",
      "Coursera: Django & Backend Development",
    ],
  },
};

export type SkillGroup = {
  title: string;
  items: string[];
  learningItems?: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Generative AI",
    items: [
      "LLM APIs (OpenAI, Claude, Gemini)",
      "LangChain",
      "RAG",
      "Embeddings",
      "Prompt Engineering",
      "Tool / Function Calling",
      "LangGraph",
      "AI Agents",
    ],
    learningItems: ["LangGraph", "AI Agents"],
  },
  {
    title: "Backend Development",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "Authentication",
      "API Integration",
    ],
  },
  { title: "Databases & Vector Stores", items: ["SQL", "SQLite", "MySQL", "Chroma", "FAISS"] },
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Responsive Web Design",
    ],
  },
  {
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "C", "C++", "OOP", "Data Structures"],
  },
  {
    title: "Tools & Cloud",
    items: ["Git", "GitHub", "Postman", "PyCharm", "Vercel", "AWS Cloud Foundations"],
  },
  {
    title: "SEO & Content Creation",
    items: [
      "SEO Content Writing",
      "Keyword Research",
      "On-Page SEO",
      "Product Description Writing",
      "Content Optimization",
      "Meta Title & Description Optimization",
      "Shopify",
      "Website Content Management",
    ],
  },
  {
    title: "Professional Skills",
    items: [
      "Problem Solving",
      "Team Collaboration",
      "Testing",
      "Debugging",
      "Deployment",
      "Clean Code",
      "Continuous Learning",
    ],
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  location?: string;
  period: string;
  description?: string;
  highlight?: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Associate Trainee Intern",
    company: "VisNext Software Solutions",
    location: "Lahore, Pakistan",
    period: "March 2026 – April 2026",
    highlight: "30% performance improvement",
    points: [
      "Improved system performance by 30% by developing robust backend solutions using Python and Django.",
      "Assisted in developing and maintaining RESTful APIs for web applications.",
      "Collaborated with senior developers to improve application functionality and performance.",
      "Participated in debugging, testing, and database-related tasks.",
      "Contributed to team projects while following clean coding practices and version control workflows.",
    ],
  },
  {
    role: "SEO Content Writer",
    company: "SehgalMotors.pk",
    period: "May 2025 – August 2026",
    description:
      "Worked as an SEO Content Writer, contributing to website content creation and search engine optimization.",
    points: [
      "Wrote SEO-focused website content.",
      "Created and optimized content for search visibility.",
      "Supported content development and on-page SEO activities.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  filters: string[];
  demo: string;
  repo: string;
  accent: "emerald" | "cyan" | "violet" | "amber";
  note?: string;
  metrics?: string[];
  featured?: boolean;
  core?: boolean;
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "resume-insight-ai",
    name: "AI Resume Analyzer",
    category: "AI Application",
    description:
      "An AI-focused resume analysis interface designed to help users evaluate resumes, review ATS-style insights, analyze skills, and compare profiles with job requirements.",
    features: [
      "Resume analysis",
      "ATS-style score",
      "Skills analysis",
      "Missing skills",
      "Job matching",
      "Resume insights",
      "Dashboard",
      "Responsive interface",
    ],
    tags: ["AI", "Resume Analysis", "ATS", "Job Matching", "Frontend"],
    filters: ["AI"],
    demo: "https://resume-insight-ai-82.vercel.app/",
    repo: "https://github.com/Musaddiq174/resume-insight-ai-82",
    accent: "violet",
    image: "/images/ai-resume-analyzer-preview.png",
    note: "Presented as an AI resume analysis interface / prototype — no real LLM backend is claimed.",
    featured: true,
  },
  {
    slug: "assistai-suite",
    name: "AI Customer Support Assistant",
    category: "AI / Customer Support",
    description:
      "A modern AI customer-support interface designed around intelligent conversations, knowledge-base search, FAQs, customer feedback, and support analytics.",
    features: [
      "AI chat interface",
      "Suggested questions",
      "Conversation history",
      "Knowledge base",
      "FAQ system",
      "Customer feedback",
      "Support analytics",
      "Admin dashboard",
    ],
    tags: ["AI", "Customer Support", "Chat Interface", "Knowledge Base", "Analytics"],
    filters: ["AI"],
    demo: "https://assistai-suite.vercel.app/",
    repo: "https://github.com/Musaddiq174/assistai-suite",
    accent: "cyan",
    image: "/images/assistai-suite-preview.png",
    note: "Presented as an AI customer support interface / prototype — no real LLM backend is claimed.",
    featured: true,
  },
  {
    slug: "ai-insights-hub",
    name: "AI Knowledge Base & Document Assistant",
    category: "AI / Knowledge Management",
    description:
      "A modern AI knowledge-management interface designed to help users explore documents, search a knowledge base, ask questions, review AI-style responses, and monitor usage analytics.",
    features: [
      "Document management",
      "AI assistant interface",
      "Knowledge base",
      "Document summaries",
      "Search",
      "Conversation history",
      "Analytics",
      "Responsive dashboard",
    ],
    tags: ["AI", "Document Management", "Knowledge Base", "Search", "Analytics"],
    filters: ["AI"],
    demo: "https://ai-insights-hub-kappa.vercel.app/",
    repo: "https://github.com/Musaddiq174/ai-insights-hub",
    accent: "amber",
    image: "/images/ai-insights-hub-preview.png",
    note: "Presented as an AI document assistant interface / prototype — no real document-processing backend is claimed.",
    featured: true,
  },
  {
    slug: "css-success-path",
    name: "CSS Success Path",
    category: "Backend Development / REST APIs",
    description:
      "A mock testing platform built with RESTful APIs for creating, retrieving, and submitting mock tests and results.",
    features: [
      "RESTful APIs",
      "Dynamic question selection",
      "Secure authentication",
      "Automated test evaluation",
      "Admin dashboard",
      "User performance tracking",
      "Pagination",
      "Filtering",
    ],
    tags: ["Python", "Django", "Django REST Framework", "SQLite", "REST APIs", "Authentication"],
    filters: ["Backend", "Django", "REST APIs"],
    demo: "https://path-to-proficiency.vercel.app/",
    repo: "https://github.com/Musaddiq174/path-to-proficiency",
    accent: "emerald",
    image: "/images/css-success-path-preview.png",
    core: true,
  },
  {
    slug: "smart-assess",
    name: "Smart Assess",
    category: "Backend Development / API",
    description:
      "A quiz and assessment platform focused on user management, quiz creation, authentication, and performance tracking.",
    features: [
      "User management",
      "Quiz creation",
      "Performance tracking",
      "Role-based authentication",
      "Unit testing",
      "API integration",
    ],
    tags: ["Python", "Django", "Django REST Framework", "REST APIs", "Authentication", "Testing"],
    filters: ["Backend", "Django", "REST APIs"],
    demo: "https://smart-assess-platform.vercel.app/",
    repo: "https://github.com/Musaddiq174/smart-assess-platform",
    accent: "emerald",
    image: "/images/smart-assess-preview.png",
    core: true,
  },
  {
    slug: "little-lemon",
    name: "Little Lemon Restaurant Website",
    category: "Web Application",
    description:
      "A responsive restaurant website designed to improve customer engagement with menu management and a database-connected contact system.",
    features: [
      "Responsive design",
      "Menu management",
      "Contact form",
      "Database connectivity",
      "Mobile responsiveness",
    ],
    tags: ["HTML", "CSS", "Bootstrap", "Django", "Database"],
    filters: ["Web Applications", "Django"],
    demo: "https://little-lemon-zeta-bice.vercel.app/",
    repo: "https://github.com/Musaddiq174/little-lemon-showcase",
    accent: "amber",
    image: "/images/little-lemon-preview.png",
    metrics: ["50% customer engagement improvement", "20% mobile responsiveness improvement"],
    note: "Metrics are as stated in my CV.",
  },
  {
    slug: "inventory-master",
    name: "Inventory & Sales Management System",
    category: "Business Management / Dashboard",
    description:
      "A modern business management dashboard designed to manage products, inventory, customers, orders, suppliers, sales analytics, and business reports.",
    features: [
      "Product management",
      "Inventory tracking",
      "Low-stock monitoring",
      "Customer management",
      "Order management",
      "Supplier management",
      "Sales analytics",
      "Business reports",
      "Responsive dashboard",
    ],
    tags: ["React", "TypeScript", "Dashboard", "Inventory", "Sales", "Business Management"],
    filters: ["Business Applications", "Web Applications"],
    demo: "https://inventory-master-liart.vercel.app/",
    repo: "https://github.com/Musaddiq174/inventory-master",
    accent: "cyan",
    image: "/images/inventory-master-preview.png",
    note: "Presented as a frontend business application.",
  },
];

export const projectFilters = [
  "All",
  "Backend",
  "Django",
  "REST APIs",
  "AI",
  "Web Applications",
  "Business Applications",
];

export const certifications = [
  { name: "APIs", platform: "Coursera", url: "https://coursera.org/verify/2YQLAM88ED4Q" },
  {
    name: "Backend Development and API Creation",
    platform: "Coursera",
    url: "https://coursera.org/verify/P9AR4AWWSIXW",
  },
  {
    name: "Django Application Development with SQL and Databases",
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/CRRFEGR4VAS3",
  },
  {
    name: "Django Web Framework",
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/V0TFBPECU03D",
  },
];
