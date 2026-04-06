import { Github, Linkedin, ExternalLink, Mail, Menu, X, GraduationCap, Heart, Download } from 'lucide-react';
import { useState } from 'react';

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
    <div className="min-h-screen bg-[#121212] text-white font-['Inter']">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#121212]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold font-['JetBrains_Mono']">Portfolio</h1>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                About Me
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('experience')}
                className="text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Contact Me
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                About Me
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-left text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('experience')}
                className="text-left text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-300 hover:text-[#00F5FF] transition-colors"
              >
                Contact Me
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-[#00F5FF] opacity-10 rounded-full blur-[120px] -top-20 -right-20 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-[#00F5FF] opacity-10 rounded-full blur-[120px] -bottom-20 -left-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to my portfolio!!
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-8">
            Manh Khang Ho
          </p>
          <button
            onClick={() => scrollToSection('about')}
            className="text-[#00F5FF] hover:underline"
          >
            Learn more ↓
          </button>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="px-6 py-24 max-w-7xl mx-auto scroll-mt-20">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>

        <div className="flex flex-col gap-12">
          {/* Top Row: Image and Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="relative mx-auto md:mx-0 w-full rounded-2xl overflow-hidden border-2 border-[#00F5FF]/20 shadow-[0_0_30px_rgba(0,245,255,0.1)] group">
              <img
                src="/images/IMG_0371.png"
                alt="Manh Khang Ho"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/60 to-transparent"></div>
            </div>

            {/* About Text */}
            <div className="flex flex-col justify-center">
              <div className="relative">
                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-[#00F5FF] rounded-full hidden md:block"></div>
                <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-bold md:pl-6 italic">
                  "I'm extremely passionate about everything computer science, from full-stack web
                  development to computer vision and new fields like AI/Machine Learning. I'm excited
                  to learn more and build my career in the world of tech!"
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Row: Info Cards and Resume */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-[#00F5FF]/30 transition-all hover:bg-white/[0.08] group">
              <div className="p-3 bg-[#00F5FF]/10 rounded-xl group-hover:bg-[#00F5FF]/20 transition-colors">
                <GraduationCap className="w-6 h-6 text-[#00F5FF]" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Education</h4>
                <p className="text-sm text-gray-400 leading-snug">Computer Science @ Bunker Hill Community College</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:border-[#00F5FF]/30 transition-all hover:bg-white/[0.08] group">
              <div className="p-3 bg-[#00F5FF]/10 rounded-xl group-hover:bg-[#00F5FF]/20 transition-colors">
                <Heart className="w-6 h-6 text-[#00F5FF]" />
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Interests</h4>
                <p className="text-sm text-gray-400 leading-snug">AI Research, Web Dev, Photography, Video Games</p>
              </div>
            </div>

            <div className="flex items-center">
              <a
                href="/documents/Resume.pdf"
                download="ManhKhangHo_Resume.pdf"
                className="w-full h-full flex items-center justify-center gap-3 px-8 py-5 bg-[#00F5FF] text-[#121212] rounded-2xl font-bold hover:bg-[#00d9e8] transition-all transform hover:-translate-y-1 active:scale-95 shadow-[0_10px_20px_rgba(0,245,255,0.1)]"
              >
                <Download className="w-6 h-6" />
                <span className="text-lg">Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-24 max-w-7xl mx-auto scroll-mt-20">
        <h2 className="text-4xl font-bold mb-12">Projects</h2>

        <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-6 p-6">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1709547228697-fa1f424a3f39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdW5ueSUyMGNhdCUyMGNvbXB1dGVyJTIwY29kaW5nfGVufDF8fHx8MTc3NTQ4NTc0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Meme Cat (Mcat) Project"
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 right-4 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded">
                🏆 SharkHack 2025 Winner
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-3">Meme Cat (Mcat)</h3>
              <p className="text-gray-300 mb-4">
                An AI-powered meme generator using advanced language models to create
                hilarious, context-aware cat memes.
              </p>

              <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
                {["HTML", "CSS", "JavaScript", "Google Gemini API"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-[#00F5FF]/5 border border-[#00F5FF]/20 text-[#00F5FF] rounded-md">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="https://www.furrealfunny.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00F5FF] text-[#121212] rounded font-semibold hover:bg-[#00d9e8] transition-colors w-fit"
              >
                Try it Live
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="group bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:border-[#00F5FF]/30 transition-all duration-500">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Ảnh bên trái */}
            <div className="relative rounded-xl overflow-hidden aspect-video shadow-2xl bg-[#1a1a1a]">
              <img
                src="/images/TransitBoston.png"
                alt="TransitShark Project"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay báo hiệu đang phát triển nếu dự án chưa xong */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
            </div>

            {/* Nội dung bên phải */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-3xl font-bold text-white">Transit Boston</h3>
                <span className="px-2 py-0.5 bg-white/10 text-gray-400 text-[10px] font-bold rounded border border-white/20 uppercase tracking-widest">
                  In Progress
                </span>
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed">
                A smart urban mobility tool focusing on public transit optimization.
                Providing real-time tracking and route suggestions to improve daily commuting
                efficiency in busy city environments.
              </p>

              <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
                {["React", "Node.js", "Maps API", "Tailwind", "Spring Boot"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-[#00F5FF]/5 border border-[#00F5FF]/20 text-[#00F5FF] rounded-md">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/Khang2710/Transit-Boston"
                  target="_blank"
                  className="flex items-center gap-2 px-6 py-3 border border-white/10 text-white rounded-lg font-bold hover:bg-white/5 transition-all w-fit"
                >
                  View Repository
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="px-6 py-24 max-w-5xl mx-auto scroll-mt-20">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#00F5FF]/30"></div>

          <div className="relative pl-8 pb-8">
            <div className="absolute left-[-4px] top-2 w-3 h-3 rounded-full bg-[#00F5FF]"></div>

            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <h3 className="text-xl font-bold mb-1">TASC Tutor</h3>
              <p className="text-[#00F5FF] mb-4">Bunker Hill Community College</p>

              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• Provided one-on-one academic support to students in Computer Science and Mathematics</li>
                <li>• Developed personalized learning strategies to improve student performance</li>
                <li>• Assisted with programming assignments in Python, Java, and web technologies</li>
                <li>• Created supplemental learning materials for complex topics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24 max-w-5xl mx-auto scroll-mt-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Contact Me</h2>

        <div className="text-center mb-8">
          <p className="text-gray-400 mb-6">Feel free to reach out for collaborations or opportunities</p>
          <a
            href="mailto:contact@khangmanhho.dev"
            className="inline-flex items-center gap-2 text-[#00F5FF] hover:underline text-lg"
          >
            <Mail className="w-5 h-5" />
            manhkhang271005@gmail.com
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a
            href="www.linkedin.com/in/dustin-ho-529b17345"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-[#00F5FF] transition-colors"
          >
            <Linkedin className="w-6 h-6 text-[#00F5FF]" />
          </a>
          <a
            href="https://github.com/Khang2710"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-[#00F5FF] transition-colors"
          >
            <Github className="w-6 h-6 text-[#00F5FF]" />
          </a>
        </div>

        <p className="text-center text-gray-500 text-sm mt-12 font-['JetBrains_Mono']">
          © 2026 Khang Manh Ho
        </p>
      </section>
    </div>
  );
}