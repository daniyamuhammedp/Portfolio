
export const profile = {
  name: "Daniya Muhammed",
  initials: "DM",
  role: "Full Stack Developer",
  location: "Perinthalmanna, Kerala",
  status: "Open to intern & junior roles",
  email: "daniyamuhdp@gmail.com",
  headline:
    "BCA graduate and full stack developer building with Python, Django, React and Generative AI. Looking for a Full Stack Developer Intern or Junior Full Stack Developer role.",
  bio: "I'm a BCA graduate with hands-on, project-based experience across the full stack: Python, Django, REST APIs, React, SQL and object-oriented design. I've completed two internships, one in software testing and one in software development, and I'm now finishing a Python Full Stack Development program with JavaScript, React and Generative AI modules, including LangChain and RAG. I'm looking to grow inside a real engineering team.",
  socials: {
    linkedin: "https://linkedin.com/in/daniya-muhammed",
    github: "https://github.com/daniyamuhammedp",
  },
};

export const stats = [
  { value: 2, suffix: "", label: "Internships" },
  { value: 4, suffix: "", label: "Projects" },
  { value: 3, suffix: "", label: "Languages spoken" },
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "RARE Architect",
    period: "Oct 2025 – Present",
    points: [
      "Contributing to the development and improvement of a Project and Site Management System.",
      "Working on frontend development, UI/UX improvements and functional testing.",
      "Collaborating with a team to identify issues, improve features and maintain application quality.",
    ],
  },
  {
    role: "Software Testing Intern",
    company: "ELITECAS",
    period: "Mar 2025 – May 2025",
    points: [
      "Collaborated on software quality assurance during a 2-month internship.",
      "Designed and executed test cases to identify software defects and ensure quality standards.",
      "Documented bug reports and assisted with basic automation workflows to streamline testing cycles.",
    ],
  },
];

export const education = [
  {
    title: "Python Full Stack Development",
    place: "Haris and Co Academy, Tech School",
    period: "May 2026 – Present",
    note: "Covering Python, Django, REST APIs, React, MySQL, and Generative AI with LangChain and RAG.",
  },
  {
    title: "Bachelor of Computer Application (BCA)",
    place: "Iss Arts and Science College",
    period: "2023 – 2026",
    note: "CGPA: 7.37",
  },
];

export const categories = [
  "All",
  "AI / Full-stack",
  "Full-stack",
  "Backend",
];

export const projects = [
  
  {
    id: "ai-tool-assistant",
    title: "AI Tool Assistant",
    category: "AI / Full-stack",
    year: "project",
    role: "Solo build",
    description:
      "AI-powered chatbot that understands user requests and uses intelligent tool calling to perform different tasks.",
    image: "/images/project-1.png",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "JavaScript",
      "Groq API",
      "MySQL",
    ],
    link: "https://github.com/daniyamuhammedp/AI-ToolAssistant",
    summary:
      "A full-stack AI assistant powered by Groq LLM that selects and executes tools based on user requests, with session-based conversational memory.",
    highlights: [
      "Integrated 13 tools across six categories: Calculator, Weather, Internet Search, MySQL Database, JavaScript Utilities, and File Search.",
      "Implemented LLM-based function calling to identify, execute, and process tool results.",
      "Built REST APIs using Express.js and added session-based conversational memory to maintain chat context.",
    ],
  },

{
    id: "lumino",
    title: "Lumino",
    category: "Full-stack",
    year: "Team project",
    role: "Contributor",
    description:
      "Student productivity platform with role-based dashboards for students, teachers and admins.",
    image: "/images/project-2.png",
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    link: "https://github.com/daniyamuhammedp/lumino",
    summary:
      "A full-stack academic productivity platform where students, teachers and admins each get a dashboard tailored to their role.",
    highlights: [
      "Task management and goal tracking for students.",
      "Focus sessions to support study routines.",
      "Attendance check-in across role-based dashboards.",
    ],
  },
    {
    id: "rare",
    title: "RARE: Project & Site Management",
    category: "Full-stack",
    year: "Internship",
    role: "Contributor",
    description:
      "Web-based system that streamlines construction project coordination and site operations.",
    image: "/images/project-3.png",
    stack: [
      "React.js",
      "Python",
      "Django REST Framework",
      "PostgreSQL",
    ],
    link: "https://github.com/rarearchitectcalicut",
    summary:
      "A web-based Project & Site Management System built for an architecture firm. I contributed to full-stack development and functional testing, helping teams coordinate construction projects and site work in one place.",
    highlights: [
      "Role-based workflows, task management, approval processes and deadline tracking.",
      "Daily site reporting to support efficient project coordination.",
      "Frontend-backend API integration, database operations and functional testing.",
    ],
  }
];

export const skillGroups = [
  {
    title: "Core Engine",
    caption: "Languages & backend",
    skills: [
      { name: "Python", icon: "Braces" },
      { name: "JavaScript", icon: "Code2" },
      { name: "PHP & C", icon: "Boxes" },
      { name: "Node.js & Express", icon: "Server" },
      { name: "Django & DRF", icon: "Layers" },
      { name: "REST API integration", icon: "Network" },
    ],
  },
  {
    title: "Interface",
    caption: "Frontend",
    skills: [
      { name: "React.js", icon: "Component" },
      { name: "Redux", icon: "Blocks" },
      { name: "Tailwind CSS", icon: "Wind" },
      { name: "HTML5 & CSS3", icon: "Frame" },
      { name: "Zod validation", icon: "Activity" },
      { name: "Generative AI, RAG", icon: "Sparkles" },
    ],
  },
  {
    title: "Data & Tools",
    caption: "Databases & workflow",
    skills: [
      { name: "PostgreSQL & MySQL", icon: "Database" },
      { name: "SQLite & data modeling", icon: "Database" },
      { name: "Git & GitHub", icon: "GitBranch" },
      { name: "Pandas & Matplotlib", icon: "Activity" },
      { name: "Test cases & bug reports", icon: "Activity" },
      { name: "OOP & data structures", icon: "Code2" },
    ],
  },
];
