import { Github, Linkedin, ExternalLink, Mail, Menu, X, GraduationCap, Heart, Download, Briefcase, Code, Cloud, Search, ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './components/ui/avatar';
import { projects } from './data/projects';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white font-['Inter'] dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#121212]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold font-['JetBrains_Mono'] tracking-tight">
              KHANG<span className="text-cyan-400">.DEV</span>
            </h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['about', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors uppercase tracking-widest"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
              {['about', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-left text-gray-300 hover:text-cyan-400 transition-colors py-2 uppercase tracking-widest text-sm"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[500px] h-[500px] bg-cyan-500 opacity-[0.05] rounded-full blur-[120px] -top-40 -right-20 animate-pulse"></div>
          <div className="absolute w-[500px] h-[500px] bg-blue-600 opacity-[0.05] rounded-full blur-[120px] -bottom-40 -left-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Badge variant="outline" className="mb-6 border-cyan-400/30 text-cyan-400 px-4 py-1 rounded-full bg-cyan-400/5 backdrop-blur-sm">
            Available for new opportunities
          </Badge>
          <h2 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter">
            Welcome <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">My Portfolio</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            I'm Khang, a sophomore majoring in Computer Science At Bunker Hill Community College, and gonna transfer to WentWorth Insititution.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-600 text-[#121212] font-bold rounded-full px-8 h-12"
              onClick={() => scrollToSection('projects')}
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/10 hover:bg-white/5 rounded-full px-8 h-12"
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="px-6 py-32 relative overflow-hidden scroll-mt-20">
        {/* Background Effect for About Me */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/10 aspect-square md:aspect-auto md:h-[500px]">
                  <img
                    src="/images/IMG_0371.png"
                    alt="Khang"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-8 tracking-tight">About Me</h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed font-light">
                I'm extremely passionate about everything computer science, from full-stack web development to computer vision and new fields like AI/Machine Learning. I'm excited to learn more and build my career in the world of tech!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="p-3 bg-cyan-400/10 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1 text-sm">Education</h4>
                    <p className="text-xs text-gray-400">Computer Science Major  @ Bunker Hill Community College</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="p-3 bg-blue-400/10 rounded-lg">
                    <Heart className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1 text-sm">Interests</h4>
                    <p className="text-xs text-gray-400">AI, Photography, Gaming</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-2">
                <a
                  href="/documents/Resume.pdf"
                  download="Khang_Resume.pdf"
                  className="w-fit inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-xl"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-32 bg-white/[0.02] scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4 tracking-tight">Featured Projects</h2>
              <p className="text-gray-400 max-w-xl">
                A selection of my recent work in web development, showcasing full-stack capabilities and design sensibilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {projects.map((project, index) => (
              <Card key={index} className="bg-[#1a1a1a] border-white/10 hover:border-cyan-400/30 transition-all duration-500 group overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative h-64 md:h-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    {project.badge && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded shadow-lg">
                        {project.badge}
                      </div>
                    )}
                    {project.status && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold rounded border border-white/20 uppercase tracking-widest">
                        {project.status}
                      </div>
                    )}
                  </div>

                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-2 mb-6 font-mono text-[10px]">
                      {project.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-cyan-400/5 border border-cyan-400/20 text-cyan-400 rounded-md uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                    <CardTitle className="text-3xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">{project.title}</CardTitle>
                    <CardDescription className="text-gray-400 text-lg leading-relaxed mb-8">
                      {project.description}
                    </CardDescription>
                    <div className="flex gap-4">
                      <Button asChild className="bg-cyan-500 hover:bg-cyan-600 text-[#121212] font-bold rounded-lg px-6">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          View Project <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-6 py-32 relative overflow-hidden scroll-mt-20">
        {/* Background Effect for Experience (Dot Pattern) */}
        <div className="absolute inset-0 pointer-events-none opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
        </div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#121212] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#121212] to-transparent"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold mb-16 text-center tracking-tight">Experience</h2>

          <div className="space-y-12">
            <div className="relative pl-10 border-l border-white/10 pb-8">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>

              <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-white/10 backdrop-blur-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
                  <div>
                    <h3 className="text-2xl font-bold">TASC Tutor</h3>
                    <p className="text-cyan-400 font-medium">Bunker Hill Community College</p>
                  </div>
                  <Badge variant="outline" className="w-fit text-gray-400 border-white/10">2024 - Present</Badge>
                </div>

                <ul className="space-y-3 text-gray-400">
                  <li className="flex gap-3"><span className="text-cyan-400">•</span> Provided one-on-one academic support to students in Computer Science and Mathematics.</li>
                  <li className="flex gap-3"><span className="text-cyan-400">•</span> Developed personalized learning strategies to improve student performance.</li>
                  <li className="flex gap-3"><span className="text-cyan-400">•</span> Assisted with programming assignments in Python, Java, and web technologies.</li>
                  <li className="flex gap-3"><span className="text-cyan-400">•</span> Created supplemental learning materials for complex topics.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-40 relative overflow-hidden scroll-mt-20">
        {/* Background Effect for Contact (Radial Glow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none"></div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">Let's Connect</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open!
          </p>

          <div className="flex flex-col items-center gap-8">
            <a
              href="mailto:khang@example.com"
              className="group relative inline-flex items-center gap-4 text-3xl md:text-4xl font-bold text-white hover:text-cyan-400 transition-colors"
            >
              <div className="absolute -bottom-2 left-0 w-0 h-1 bg-cyan-400 transition-all duration-300 group-hover:w-full"></div>
            </a>

            <div className="flex justify-center gap-6">
              {[
                { icon: <Linkedin className="w-6 h-6" />, href: "#", label: "LinkedIn" },
                { icon: <Github className="w-6 h-6" />, href: "#", label: "GitHub" },
                { icon: <Mail className="w-6 h-6" />, href: "mailto:manhkhang271005@gmail.com", label: "Email" }
              ].map((social, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  size="icon"
                  asChild
                  className="w-14 h-14 rounded-full border border-white/10 bg-white/5 hover:bg-cyan-400 hover:text-[#121212] transition-all hover:-translate-y-1"
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/5 text-center">
        <p className="text-gray-500 text-sm font-['JetBrains_Mono'] mb-4">
          Built with React & Tailwind CSS
        </p>
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">
          © 2026 Khang Manh Ho. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}