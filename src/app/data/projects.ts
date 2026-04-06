export interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  badge?: string;
  status?: string;
}

export const projects: Project[] = [
  {
    title: "Meme Cat (Mcat)",
    description: "An AI-powered meme generator using advanced language models to create hilarious, context-aware cat memes.",
    tech: ["HTML", "CSS", "JavaScript", "Google Gemini API"],
    image: "https://images.unsplash.com/photo-1709547228697-fa1f424a3f39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGNhdCUyMGNvbXB1dGVyJTIwY29kaW5nfGVufDF8fHx8MTc3NTQ4NTc0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://www.furrealfunny.co/",
    badge: "🏆 SharkHack 2025 Winner"
  },
  {
    title: "Transit Boston",
    description: "A smart urban mobility tool focusing on public transit optimization. Providing real-time tracking and route suggestions to improve daily commuting efficiency in busy city environments.",
    tech: ["React", "Node.js", "Maps API", "Tailwind", "Spring Boot"],
    image: "/images/TransitBoston.png",
    link: "https://github.com/Khang2710/Transit-Boston",
    status: "In Progress"
  },
  {
    title: "Photo Booth",
    description: "An interactive, privacy-focused web application that replicates the classic photobooth experience directly in the browser. Built purely with JavaScript and HTML5 Canvas, the app handles real-time camera streams via WebRTC, automatically captures a sequence of photos with countdowns, and generates a customizable photo strip. Because it operates entirely locally, user data and images are processed securely on the client side with zero server uploads.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/photobooth.png", // Note: Replace this with actual photo booth image when available
    link: "https://github.com/Khang2710/Transit-Boston", // Note: Update to correct link when available
    status: "In Progress"
  }
];
