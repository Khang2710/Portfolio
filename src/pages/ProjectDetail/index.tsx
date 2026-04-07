import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  Cpu, 
  Layers, 
  Star, 
  ChevronRight,
  Home
} from 'lucide-react';
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { projects } from "../../data/projects";

// Type definition for Project
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  features: string[];
  github: string;
  demo: string;
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find project by ID
  const project = projects.find((p) => p.id === id);

  // Handle 404 if project not found
  if (!project) {
    return (
      <div className="min-h-screen bg-[#030014] text-white flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6"
        >
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">404</h1>
          <p className="text-xl text-gray-400">Oops! Your requested page was not found.</p>
          <Button 
            onClick={() => navigate('/')}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8"
          >
            <Home className="w-4 h-4 mr-2" /> Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white font-sans selection:bg-purple-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Navigation & Breadcrumb */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12"
        >
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="w-fit text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Button>

          <nav className="flex items-center text-sm font-medium text-gray-500">
            <span className="hover:text-purple-400 cursor-pointer" onClick={() => navigate('/')}>Projects</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-purple-400 truncate max-w-[150px] sm:max-w-none">{project.title}</span>
          </nav>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-start">
          
          {/* Left Column (60%) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight"
              >
                {project.title}
              </motion.h1>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
                {project.description}
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-4">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <span className="text-purple-400"><Cpu className="w-5 h-5" /></span>
                </div>
                <div>
                  <div className="text-2xl font-bold">{project.techStack.length}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Technologies</div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl flex items-center gap-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <span className="text-blue-400"><Layers className="w-5 h-5" /></span>
                </div>
                <div>
                  <div className="text-2xl font-bold">{project.features.length}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Key Features</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8 h-14 font-semibold shadow-[0_0_20px_rgba(147,51,234,0.3)]">
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-5 h-5 mr-2" /> Live Demo
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl px-8 h-14 font-semibold backdrop-blur-sm">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5 mr-2" /> GitHub Code
                </a>
              </Button>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    <Badge variant="secondary" className="bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border-purple-500/20 px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column (40%) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 space-y-8"
          >
            {/* Project Preview Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0a]">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Key Features List */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Key Features
              </h3>
              <ul className="space-y-4">
                {project.features.map((feature, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-start gap-3 text-gray-400"
                  >
                    <div className="mt-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                    </div>
                    <span className="text-sm md:text-base leading-relaxed">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Footer Decoration */}
      <div className="h-24 bg-gradient-to-t from-purple-900/10 to-transparent" />
    </div>
  );
}
