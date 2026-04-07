export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  badge?: string;
  status?: string;
  techStack: string[];
  features: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    id: "meme-cat",
    title: "Meme Cat (Mcat)",
    description: "An AI-powered meme generator using advanced language models to create hilarious, context-aware cat memes.",
    tech: ["HTML", "CSS", "JavaScript", "Google Gemini API"],
    image: "https://images.unsplash.com/photo-1709547228697-fa1f424a3f39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGNhdCUyMGNvbXB1dGVyJTIwY29kaW5nfGVufDF8fHx8MTc3NTQ4NTc0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://www.furrealfunny.co/",
    badge: "🏆 SharkHack 2025 Winner",
    techStack: ["HTML", "CSS", "JavaScript", "Google Gemini API", "React"],
    features: [
      "AI-driven meme generation",
      "Real-time cat image processing",
      "Context-aware humor engine",
      "One-click social sharing"
    ],
    github: "https://github.com/aditi-dheer/FurRealFunny",
    demo: "https://www.furrealfunny.co/"
  },
  {
    id: "transit-boston",
    title: "Transit Boston",
    description: "A smart urban mobility tool focusing on public transit optimization. Providing real-time tracking and route suggestions to improve daily commuting efficiency in busy city environments.",
    tech: ["React", "Node.js", "Maps API", "Tailwind", "Spring Boot"],
    image: "/images/TransitBoston.png",
    link: "https://github.com/Khang2710/Transit-Boston",
    status: "In Progress",
    techStack: ["React", "Node.js", "Google Maps API", "Tailwind CSS", "Spring Boot"],
    features: [
      "Real-time vehicle tracking",
      "Optimized route suggestions",
      "Multi-modal transit analysis",
      "Interactive heatmaps for accessibility"
    ],
    github: "https://github.com/Khang2710/Transit-Boston",
    demo: ""
  },
  {
    id: "photo-booth",
    title: "Photo Booth",
    description: "An interactive, privacy-focused web application that replicates the classic photobooth experience directly in the browser. Built purely with JavaScript and HTML5 Canvas.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/photobooth.png",
    link: "https://github.com/Khang2710/Transit-Boston",
    status: "In Progress",
    techStack: ["HTML5", "CSS3", "JavaScript", "WebRTC", "Canvas API"],
    features: [
      "Real-time camera streaming",
      "Automatic photo sequence capture",
      "Customizable photo strip generation",
      "100% Client-side processing (Privacy first)"
    ],
    github: "https://github.com/Khang2710/Photo-Booth",
    demo: "#"
  }
];
