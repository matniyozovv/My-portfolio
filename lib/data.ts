import { Project, Skill, Experience, Testimonial } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "game-review",
    title: "Gaming Review Platform",
    description: "An immersive user-centric hub displaying trending titles, custom user ratings, personalized dashboard layouts, and threaded reviews.",
    tags: ["React 19", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
    githubUrl: "https://github.com/MansurbekMatniyozov",
    liveUrl: "#",
    longDescription: "A luxurious multi-page style playground for modern gamers. Allows clients to explore ratings, filter reviews, search games dynamically, look at detailed visual cards, and curate their own gamer profiles with tailored custom banners.",
    isDashboardDemo: false
  },
  {
    id: "airplane-game",
    title: "Shooting Airplane Game",
    description: "A canvas-driven, retro-inspired retro-arcade flight simulator featuring HP recovery systems, custom laser tech, and level-ups.",
    tags: ["HTML5 Canvas", "React Hooks", "Framer Motion", "Audio Synthesis"],
    githubUrl: "https://github.com/MansurbekMatniyozov",
    liveUrl: "#",
    longDescription: "An entirely playable custom arcade flight action mini-game. Drive a supersonic sci-fi jet, evade waves of glowing enemy micro-vessels, track health status, fire homing pulse lasers, rack up high-scores, and trigger dynamic retro sound synthesizers directly inside the browser.",
    isPlayable: true
  },
  {
    id: "historical-khorezm",
    title: "Historical Khorezm Website",
    description: "An elegant interactive journey to the legendary Silk Road visual landmarks of Ichan Qala, Uzbekistan with responsive spatial charts.",
    tags: ["Tailwind v4", "Storytelling", "SVG Maps", "Framer Motion"],
    githubUrl: "https://github.com/MansurbekMatniyozov",
    liveUrl: "#",
    longDescription: "An immersive educational landing page. Embark on a highly sensory tour around the ancient city of Ichan Qala in Khorezm. Features precise SVG coordinates, historical parallax storytelling, and voice synthesizer guides.",
    isStoryDemo: true
  },
  {
    id: "modern-dashboard",
    title: "Modern Dashboard",
    description: "A highly-responsive glassmorphic admin terminal featuring live interactive widgets, dynamic metric line charts, and status grids.",
    tags: ["TypeScript", "SVG Graphs", "State Engine", "Glassmorphism"],
    githubUrl: "https://github.com/MansurbekMatniyozov",
    liveUrl: "#",
    longDescription: "An award-winning SaaS administrative nerve center. Includes functional dashboard metrics, animated analytics widgets, simulated CPU frequencies, fully reactive toggle buttons, and visually polished line charts calculated programmatically with high performance.",
    isDashboardDemo: true
  },
  {
    id: "ai-assistant",
    title: "AI Portfolio Assistant",
    description: "A custom full-stack chatbot system connected securely to Gemini 3.5-flash for real-time virtual dialogue about Mansurbek's stack.",
    tags: ["Gemini 3.5-flash", "Node.js/Express", "Full-Stack Proxy", "JetBrains Mono"],
    githubUrl: "https://github.com/MansurbekMatniyozov",
    liveUrl: "#",
    longDescription: "A server-authoritative conversational AI system. Safely proxies input commands through an Express routing controller to a server-side Gemini client, keeping API keys guarded. Provides instant, interactive feedback using a custom cybernetic synth personality.",
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Vite", percent: 95, category: "Frontend" },
  { name: "Next.js 15", percent: 90, category: "Frontend" },
  { name: "TypeScript", percent: 92, category: "Frontend" },
  { name: "JavaScript ES6+", percent: 96, category: "Frontend" },
  { name: "Tailwind CSS", percent: 98, category: "Styles & Animations" },
  { name: "Framer Motion", percent: 90, category: "Styles & Animations" },
  { name: "HTML5 Canvas Api", percent: 85, category: "Styles & Animations" },
  { name: "Git & GitHub", percent: 92, category: "Core Tools" },
  { name: "Express / Node.js", percent: 80, category: "Core Tools" },
];

export const EXPERIENCES: Experience[] = [
  {
    year: "2024 - Present",
    title: "Specialist Frontend Architect",
    company: "Creative Studio Craft",
    description: "Building bleeding-edge web portfolios, responsive custom dashboards, and web-based gaming canvases. Orchestrates high-frequency UX interactions, fluid micro-transitions, and highly secure API proxies.",
    tags: ["React 19", "Tailwind v4", "Next.js 15", "Vite"]
  },
  {
    year: "2023 - 2024",
    title: "Creative Interactive Developer",
    company: "UzTech Solutions",
    description: "Created rich storytelling sites for cultural landmarks and educational institutions in Uzbekistan. Implemented advanced HTML5 custom canvas loops, SVG visual navigators, and full-screen layout layouts.",
    tags: ["JavaScript", "HTML5 Canvas", "Responsive Design", "CSS Grid"]
  },
  {
    year: "2022 - 2023",
    title: "Junior UI Engineer",
    company: "Nexus Digital Agency",
    description: "Cooperated closely with UI design teams to translate high-fidelity templates into production-ready responsive markup. Mastered layout optimization, local state managers, and keyframe-based CSS animations.",
    tags: ["HTML5", "CSS3", "Tailwind CSS", "Git Hub"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Alex Thorne",
    role: "Senior Product Director",
    company: "Vektor Platforms",
    text: "Mansurbek is a rare talent who bridges the gap between premium design and cutting-edge engineering. Our product’s frontend performance feels almost organic. Incredible attention to detail.",
    rating: 5
  },
  {
    name: "Elena Rostova",
    role: "Lead Creative Producer",
    company: "Aura Media Studio",
    text: "He turned our cultural visualization project into an interactive masterpiece. His Khorezm historical site left our stakeholders speechless. Top-tier professional who delivers true craft.",
    rating: 5
  },
  {
    name: "Sherzod Alimov",
    role: "Engineering Chief Co-founder",
    company: "UzCommerce LLC",
    text: "Working with Mansurbek on our SaaS analytical cockpit was a breeze. He engineered modular, high-contrast dashboard systems that are blisteringly fast. Highly recommended!",
    rating: 5
  }
];
