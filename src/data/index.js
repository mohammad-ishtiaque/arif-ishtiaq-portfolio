export const ME = {
  name: "Arif Ishtiaq",
  role: "Full-Stack AI Engineer",
  location: "Dhaka, Bangladesh",
  email: "kazimdarifishtiaque@gmail.com",
  bio2: "Hi, Ishtiaq on this side! I am a Full-Stack AI Engineer based in Dhaka, and I build backend systems and AI agents. I enjoy football, and I am a Barcelona fan (obviously, Messi is the GOAT). I also love spending time cooking in my kitchen. Glad to see you, cheers!",
  links: {
    github: "https://github.com/mohammad-ishtiaque",
    linkedin: "https://www.linkedin.com/in/mdarifiishtiaq",
    leetcode: "https://leetcode.com/u/ishtiaque-9",
  },
};

export const TYPEWRITER_LINES = [
  "Building intelligent backend systems 🚀",
  "Shipping AI agents and voice assistants 🧠",
  "Exploring LLMs & RAG pipelines 🤖",
  "Always learning, always shipping ✨",
  "Passionate about AI & NLP 💜",
];

export const FILES = [
  { id: "home", name: "home.tsx", folder: "src", lang: "TypeScript React" },
  { id: "about", name: "about.html", folder: "src", lang: "HTML" },
  { id: "projects", name: "projects.js", folder: "src", lang: "JavaScript" },
  { id: "skills", name: "skills.json", folder: "data", lang: "JSON" },
  { id: "experience", name: "experience.ts", folder: "src", lang: "TypeScript" },
  { id: "contact", name: "contact.css", folder: "src", lang: "CSS" },
  { id: "readme", name: "README.md", folder: "root", lang: "Markdown" },
  { id: "resume", name: "Arif_Ishtiaq_Resume.pdf", folder: "root", lang: "PDF", download: true },
];

export const EDUCATION = [

  {
    id: 1,
    university: "Jahangirnagar University",
    degree: "Master of Science in Computer Science & Engineering",
    major: "Majors: Natural Language Processing & Deep Learning (NLP/ML)",
    // gpa: "CGPA: 3.91",
    period: "2026 – 2027",
    location: "Savar, Dhaka, DHK",
    icon: "🎓",
  },
  {
    id: 2,
    university: "Gono University",
    degree: "Bachelor of Science in Computer Science & Engineering",
    major: "Majors: Artificial Intelligence & Machine Learning (AI/ML)",
    // gpa: "CGPA: 3.91",
    period: "2021 – 2025",
    location: "Nolam, Dhaka, DHK",
    icon: "🎓",
  },
  // {
  //   id: 2,
  //   institution: "New Horizon Public School, Airoli",
  //   degree: "Higher Secondary Education",
  //   gpa: "Class 12th: 89.6%  |  Class 10th: 91.8%",
  //   period: "2007 – 2021",
  //   location: "Airoli, MH",
  //   icon: "🏫",
  // },
];

export const PROJECTS = [
  {
    id: 10, icon: "🤖", accent: "#4ec9b0",
    type: "AI Agents · SaaS · Automation",
    name: "LaudeAI - AI Employees for Bangladeshi Businesses",
    desc: "A platform that gives small businesses AI employees for customer support, sales, social media, ads, and bookkeeping. They reply in Bangla, Banglish, or English, take orders over chat, and ask the owner for approval on Telegram before any money decision.",
    tags: ["AI Agents", "Messenger", "WhatsApp", "Telegram", "Meta Ads"],
    demo: "https://laudeai.weblaud.com/",
  },
  {
    id: 9, icon: "🦷", accent: "#4fc1ff",
    type: "Voice AI · SaaS · AI Receptionist",
    name: "LaudLine - AI Voice Receptionist for Dental Practices",
    desc: "An AI voice agent that answers missed and after-hours calls for dental practices and books appointments. It handles emergency triage, qualifies leads, and gives the practice a transcript and summary of every call.",
    tags: ["Python", "FastAPI", "LiveKit", "Deepgram", "OpenAI", "Twilio", "MongoDB", "Redis", "React"],
    demo: "https://laudline.weblaud.com/",
  },
  {
    id: 11, icon: "🥗", accent: "#4CAF50",
    type: "Mobile · iOS · Android · AI",
    name: "Fitco - AI Calorie Tracking App",
    desc: "A calorie tracking app for Saudi Arabia with AI meal scanning and a Saudi food database. I delivered versions 1.3.0 and 1.4.0, fixed a bug that stopped saved AI-scanned meals from being logged, and added daily notifications in English and Arabic.",
    tags: ["React Native", "Expo", "TypeScript"],
    demo: "https://apps.apple.com/us/app/id6755593832",
  },
  {
    id: 12, icon: "🎓", accent: "#a855f7",
    type: "RAG · LLM · Web Scraping",
    name: "University RAG Assistant",
    desc: "An assistant that crawls a university website and its PDFs, stores the content in a vector database, and answers questions only from that content. It works with OpenAI or with free local models.",
    tags: ["Python", "LangChain", "ChromaDB", "OpenAI", "Streamlit", "Docker"],
    link: "https://github.com/mohammad-ishtiaque/university-rag-assistant-system",
    period: "Mar 2026",
  },
  {
    id: 1, icon: "👨🏼‍💼", accent: "#e2b064",
    type: "Mobile · Management · Backend · Dashboard",
    name: "FibrePro - Application for managing work, expenses, and invoices",
    desc: "FibrePro is a simple and effective mobile financial management application designed for freelancers, tradespeople, self-employed entrepreneurs, and small businesses",
    tags: ["Node js", "Express js", "MongoDB", "React js", "Tailwind css", "Flutter"],
    link: "https://github.com/mohammad-ishtiaque/many-stack-backend",
    period: "March 2025",
  },
  {
    id: 2, icon: "📖", accent: "#6c63ff",
    type: "Mobile · Audio Book · Backend · Dashboard",
    name: "Grambix - UNLIMITED EBOOKS & AUDIOBOOKS",
    desc: "Grambix gives you access to ebooks and audiobooks on AI, business, productivity, health, psychology, personal growth and emerging trends. Discover practical insights, new ideas and future technologies in minutes, not hours.",
    tags: ["Node js", "Express js", "MongoDB", "React js", "Tailwind css", "Flutter"],
    link: "https://github.com/mohammad-ishtiaque/grambix",
    period: "Jun 2025",
  },
  {
    id: 3, icon: "🐕", accent: "#f153ea",
    type: "Mobile · Pet App · Backend · Dashboard",
    name: "Sansaland - Pet service provider and pet owner management of the pet",
    desc: "Everything that connects you to your pet, including their appointments, health history, and pet places in your country. You can view your pet’s health records, connect, chat, and book appointments directly with your vet. You can also connect and book appointments with pet groomers, pet hotels, and discover all the pet-friendly places in your country.",
    tags: ["Node js", "Express js", "MongoDB", "React js", "Tailwind css", "Flutter",],
    link: "https://github.com/mohammad-ishtiaque/petApp_backend",
    period: "Feb 2026",
  },
  {
    id: 4, icon: "⚕️", accent: "#22c55e",
    type: "Website · E-commerce · Full Stack",
    name: "DENTAL WEBSITE - Dental E-commerce Website",
    desc: "A website by which user can buy dental equipments.",
    tags: ["Next js", "Redux Toolkit", "Tailwind CSS 4", "Stripe SDK"],
    link: "https://github.com/mohammad-ishtiaque/dental-website",
    period: "Mar 2026",
  },
  {
    id: 5, icon: "🏥", accent: "#38bdf8",
    type: "AI Agent · SaaS · AI Receptionist",
    name: "MEDICAL-AI-CALLING-AGENT",
    desc: "A system of Medical Center rely on AI voice agent to perform 24/7 call",
    tags: ["Python", "Redis", "Openai", "Numpy", "Pandas"],
    link: "https://github.com/mohammad-ishtiaque/Medical-AI-Receptionist-Calling-Agent",
    period: "Feb 2026",
  },
  {
    id: 13, icon: "🏨", accent: "#f97316",
    type: "AI Agent · Voice · Messaging",
    name: "Hotel AI Receptionist Agent",
    desc: "An AI guest support and booking system for hotels. It handles guest questions, room availability, bookings, and cancellations over voice and messaging.",
    tags: ["Python", "FastAPI", "MongoDB", "OpenAI"],
    link: "https://github.com/mohammad-ishtiaque/Hotel-AI-Receptionist-Agent-voice-and-message",
    period: "May 2026",
  },
  {
    id: 6, icon: "👩🏼‍🍼", accent: "#facc15",
    type: "Website · Frontend · Landing page",
    name: "We Mama",
    desc: "A landing page where user can understand which digital service are provided.",
    tags: ["Next Js", "Tailwind css", "Vercel"],
    link: "http://github.com/mohammad-ishtiaque/we-mama-website",
    period: "April 2026",
  },
  {
    id: 7, icon: "🚢", accent: "#ef4444",
    type: "Website · Frontend · Dashboard",
    name: "Boat for Sale Dashboard",
    desc: "Admin dashboard from where admin can control the app and see the insight of the users.",
    tags: ["Typescript", "Tailwind css", "React Js"],
    link: "https://github.com/mohammad-ishtiaque/bfs-dashboard",
    period: "Jan 2026",
  },
  {
    id: 8, icon: "🛡️", accent: "#ff6fd8",
    type: "Website · Backend · Ed Tech · Dashboard",
    name: "Mathsbook Website",
    desc: "Website with three different role School, Teacher, and Student",
    tags: ["React js", "Node js", "Express js", "MongoDB", "Website"],
    link: "https://github.com/mohammad-ishtiaque/mathbook",
    liveLink: "",
    // link: "https://github.com/mohammad-ishtiaque/mathbook",
    period: "Oct 2025 – Dec 2025",
  },
];

export const SKILLS = [


  {
    group: "Languages",
    items: [
      { name: "Python", pct: 92, color: "#ff6fd8" },
      { name: "C++", pct: 72, color: "#f97316" },
      { name: "JavaScript", pct: 78, color: "#facc15" },
      { name: "TypeScript", pct: 74, color: "#38bdf8" },
      { name: "SQL", pct: 88, color: "#a855f7" },
    ],
  },

  {
    group: "Backend & APIs",
    items: [
      { name: "Node js", pct: 90, color: "#7631d1" },
      { name: "Express js", pct: 80, color: "#f97316" },
      { name: "FastAPI", pct: 90, color: "#34d399" },
      { name: "Flask", pct: 82, color: "#6366f1" },
      { name: "Django", pct: 76, color: "#22c55e" },
    ],
  },

  {
    group: "Generative AI & LLM Engineering",
    items: [
      { name: "LangChain", pct: 82, color: "#34d399" },
      { name: "LangGraph", pct: 78, color: "#22c55e" },
      { name: "RAG Pipelines", pct: 85, color: "#38bdf8" },
      { name: "Prompt Engineering", pct: 90, color: "#fbbf24" },
      { name: "Agentic Workflows", pct: 80, color: "#a855f7" },
      { name: "Hugging Face Transformers", pct: 83, color: "#f97316" },
    ],
  },

  {
    group: "AI · ML · Data Science",
    items: [
      { name: "PyTorch", pct: 85, color: "#ef4444" },
      { name: "TensorFlow", pct: 80, color: "#f97316" },
      { name: "scikit-learn", pct: 90, color: "#facc15" },
      { name: "Pandas", pct: 88, color: "#6366f1" },
      { name: "NumPy", pct: 86, color: "#38bdf8" },
      // { name: "spaCy", pct: 80, color: "#22c55e" },
      // { name: "NLTK", pct: 75, color: "#6366f1" },
    ],
  },

  {
    group: "Frontend & Frameworks",
    items: [
      { name: "React Js", pct: 80, color: "#34d399" },
      { name: "Next Js", pct: 72, color: "#6366f1" },
      { name: "Tailwind CSS", pct: 78, color: "#22c55e" },
      { name: "CSS", pct: 75, color: "#38bdf8" },
      { name: "Responsive Design", pct: 88, color: "#22c55e" },
    ],
  },



  {
    group: "Databases",
    items: [
      { name: "PostgreSQL", pct: 85, color: "#38bdf8" },
      { name: "Redis", pct: 72, color: "#ef4444" },
      { name: "MongoDB", pct: 80, color: "#4cceb4" },
    ],
  },

  {
    group: "Vector Databases",
    items: [
      { name: "FAISS", pct: 82, color: "#38bdf8" },
      { name: "Pinecone", pct: 78, color: "#a855f7" },
    ],
  },

  {
    group: "DevOps & Tools",
    items: [
      { name: "AWS", pct: 74, color: "#f97316" },
      { name: "Docker", pct: 80, color: "#38bdf8" },
      { name: "Git", pct: 90, color: "#f97316" },
      { name: "Linux", pct: 88, color: "#facc15" },
      { name: "GitHub Actions", pct: 80, color: "#6366f1" },
      { name: "Jupyter", pct: 85, color: "#ff6fd8" },
    ],
  },

  // {
  //   group: "Frontend",
  //   items: [
  //     { name: "React", pct: 80, color: "#38bdf8" },
  //     { name: "Next.js", pct: 72, color: "#a855f7" },
  //     { name: "TailwindCSS", pct: 85, color: "#34d399" },

  //   ],
  // },

  // {
  //   group: "Design",
  //   items: [
  //     { name: "Figma", pct: 78, color: "#a855f7" },
  //     { name: "UX Prototyping", pct: 75, color: "#34d399" },
  //   ],
  // },


  // {
  //   group: "Data Analytics",
  //   items: [
  //     { name: "Tableau", pct: 72, color: "#f97316" },
  //     { name: "Power BI", pct: 74, color: "#facc15" },
  //   ],
  // },
];

export const PILLS = [
  "Pandas", "NumPy", "Matplotlib", "Jupyter",
  "RAG", "FAISS", "Pinecone", "LangGraph", "OpenAI API",
  "LLM Fine-tuning", "Vector DBs",
];

export const EXPERIENCE = [
  {
    date: "Nov 2026 - Present", current: true,
    role: "Full-Stack AI Engineer",
    company: "WEBLAUD LLC",
    location: "United States (Remote)",
    desc: "I work remotely on AI products and backend systems. I reduced the search response time of an app that depends on five government APIs from 20 seconds to about 5 seconds, and its map pin loading from 9.5 seconds to 0.5 seconds. I did this by moving slow lookups out of the critical path, batching API calls, and running independent requests in parallel.",
    tags: ["AI/ML", "Knowledge Engineering", "API Performance", "Backend"],
  },
  {
    date: "Mar 2025 - Oct 2026", current: false,
    role: "Senior Executive (Backend)",
    company: "Sparktech IT Ltd.",
    location: "Dhaka",
    desc: "I built and deployed backend services in Node.js, Express, and FastAPI for multi-tenant client systems. I designed database schemas, authentication, and role-based access, built chat, search, and workflow automation features, and maintained production infrastructure on AWS.",
    tags: ["Node.js", "Express.js", "FastAPI", "Python", "JavaScript", "TypeScript", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Django", "React.js", "Next.js", "Tailwind CSS", "GenAI"],
  },
  // {
  //   date: "Jan 2023 - Feb 2024", current: false,
  //   role: "Frontend Developer",
  //   company: "Softvence",
  //   location: "Dhaka",
  //   desc: "Designed UI for a simulation platform and improved user experience through design thinking principles. Delivered research-backed interface improvements that enhanced usability.",
  //   tags: ["React Js", "Next JS", "Design Thinking", "API Integration"],
  // },
  // {
  //   date: "Jun 2023 - Jul 2023", current: false,
  //   role: "Back End Intern",
  //   company: "Laser Technologies Pvt Ltd",
  //   location: "Navi Mumbai",
  //   desc: "Managed and maintained backend systems and databases to support enterprise-level web applications. Ensured uptime, performance, and data integrity across production systems.",
  //   tags: ["Backend", "Databases", "SQL", "Web Applications"],
  // },
];

export const ACHIEVEMENTS = [
  {
    icon: "🥇",
    title: "2nd Runner Up – Intra University Programming Contest",
    event: "Programming Contest (2023)",
    desc: "Participating and successfully secure the second position amoung the whole Department",
  },
  // {
  //   icon: "🥇",
  //   title: "1st Prize – TechXter Research Paper Presentation",
  //   event: "SIES GST (2025)",
  //   desc: "For research and development on Safe Yatra, focusing on women's safety innovations.",
  // },
  // {
  //   icon: "🥈",
  //   title: "2nd Prize – CSI TechNext Research Paper Presentation",
  //   event: "VIT (2024)",
  //   desc: "'From Traditional to Digital: Evaluating the Role of Spirituality in Mental Health and Therapy.'",
  // },
  // {
  //   icon: "🥇",
  //   title: "1st Prize – Cognition Technical Fest",
  //   event: "SIES GST (2023)",
  //   desc: "For GitaGPT, a web app providing personalized emotional support using AI.",
  // },
];

// export const CERTIFICATIONS = [
//   { name: "Introduction to Statistics",       platform: "Stanford University (via Coursera)", color: "#f97316" },
//   { name: "Introduction to Machine Learning", platform: "Kaggle",                             color: "#4ec9b0" },
//   { name: "AWS Cloud Foundation",             platform: "AWS Educate / Academy",              color: "#facc15" },
// ];

export const TERMINAL_FS_FILES = [
  "home.tsx", "about.html", "projects.js", "skills.json",
  "experience.ts", "contact.css", "README.md", "Arif_Ishtiaq_Resume.pdf"
];

export const TERMINAL_FILE_MAP = {
  "home.tsx": "home",
  "about.html": "about",
  "projects.js": "projects",
  "skills.json": "skills",
  "experience.ts": "experience",
  "contact.css": "contact",
  "README.md": "readme",
};