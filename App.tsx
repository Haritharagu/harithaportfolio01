
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  User, 
  Cpu, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Github, 
  Linkedin, 
  Code2,
  ChevronRight,
  Send,
  ExternalLink
} from 'lucide-react';
import { SKILLS, LEARNING_JOURNEY, PROJECTS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'learning', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -100 && rect.top <= 300) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-mesh text-gray-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <nav className="fixed bottom-0 left-0 w-full md:w-64 md:h-screen glass md:border-r border-gray-800 z-50 flex md:flex-col items-center justify-around md:justify-start p-4 md:pt-10 gap-8">
        <div className="hidden md:flex flex-col items-center mb-10 w-full px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 mb-4 flex items-center justify-center text-3xl font-bold border-2 border-white/20">
            H
          </div>
          <h2 className="text-xl font-bold text-white">Haritha</h2>
          <p className="text-xs text-gray-400 font-medium">Engineer Student</p>
        </div>

        {[
          { id: 'hero', icon: LayoutDashboard, label: 'Home' },
          { id: 'about', icon: User, label: 'About' },
          { id: 'skills', icon: Cpu, label: 'Skills' },
          { id: 'learning', icon: GraduationCap, label: 'Learning' },
          { id: 'projects', icon: Briefcase, label: 'Projects' },
          { id: 'contact', icon: Mail, label: 'Contact' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 w-full group ${
              activeSection === item.id 
              ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={`transition-transform duration-300 ${activeSection === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className="hidden md:block font-medium">{item.label}</span>
          </button>
        ))}

        <div className="hidden md:flex flex-col gap-4 mt-auto w-full px-4 pb-4">
          <div className="flex justify-center gap-4">
            <a href="#" className="p-2 glass rounded-lg hover:text-blue-400 transition-colors"><Github size={18} /></a>
            <a href="#" className="p-2 glass rounded-lg hover:text-blue-400 transition-colors"><Linkedin size={18} /></a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 pb-24 md:pb-12">
        {/* Hero Section */}
        <section id="hero" className="min-h-[80vh] flex flex-col justify-center mb-20">
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <span className="text-blue-400 font-semibold tracking-widest text-sm uppercase mb-4 block">Welcome to my digital space</span>
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Haritha.</span>
            </h1>
            <h3 className="text-2xl md:text-3xl text-gray-400 font-medium max-w-2xl mb-10 leading-relaxed">
              Pursuing B.Tech in Computer and Communication Engineering at 
              <span className="text-white"> Sri Manakula Vinayagar Engineering College.</span>
            </h3>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollTo('skills')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all flex items-center gap-2 group shadow-lg shadow-blue-500/20"
              >
                View My Skills
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollTo('contact')}
                className="px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-2xl transition-all"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mb-32 scroll-mt-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-px bg-blue-500 flex-1"></div>
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-blue-400">01. About Me</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  I am a passionate engineering student currently navigating the intersection of computer science and modern communications. My journey is fueled by a deep curiosity about how systems interact and a drive to build scalable solutions.
                </p>
                <p>
                  Based in <span className="text-white font-semibold underline decoration-blue-500">Sri Manakula Vinayagar Engineering College</span>, I am currently exploring the depths of low-level programming while expanding my horizons into full-stack architecture and digital security.
                </p>
                <div className="glass p-6 rounded-2xl border-l-4 border-purple-500">
                  <p className="italic text-gray-400">
                    "Technology is best when it brings people together and solves real-world challenges efficiently."
                  </p>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative glass p-8 rounded-2xl h-full flex flex-col justify-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl"><GraduationCap className="text-blue-400" /></div>
                    <div>
                      <h4 className="font-bold text-white">Academic Status</h4>
                      <p className="text-sm text-gray-400 underline">Currently Pursuing B.Tech</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 rounded-xl"><Briefcase className="text-purple-400" /></div>
                    <div>
                      <h4 className="font-bold text-white">Focus Area</h4>
                      <p className="text-sm text-gray-400">Communication Engineering</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-32 scroll-mt-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-blue-400">02. Technical Skills</h2>
              <div className="h-px bg-blue-500 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILLS.map((skill, index) => (
                <div key={index} className="glass group hover:border-blue-500/50 p-8 rounded-3xl transition-all duration-500 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Code2 size={80} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{skill.name}</h3>
                  <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden mb-4">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-400 h-full transition-all duration-1000 group-hover:scale-x-105" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm font-medium">Expertise</span>
                    <span className="text-blue-400 font-bold">{skill.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Journey Section */}
        <section id="learning" className="mb-32 scroll-mt-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-px bg-purple-500 flex-1"></div>
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-purple-400">03. Current Learning</h2>
            </div>

            <div className="space-y-6">
              {LEARNING_JOURNEY.map((item, index) => (
                <div key={index} className="glass p-8 rounded-3xl border-l-4 border-purple-500 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{item.name}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-xs font-bold border border-purple-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-purple-600 bg-purple-200">
                          Progress
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-purple-400">
                          {item.progress}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-1 mb-4 text-xs flex rounded bg-gray-800">
                      <div style={{ width: `${item.progress}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-purple-500 transition-all duration-1000"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-32 scroll-mt-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4 mb-2">
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-blue-400">04. Projects</h2>
              <div className="h-px bg-blue-500 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, index) => (
                <div key={index} className="glass rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border border-white/5">
                  <div className="relative h-48 overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                    <div className="absolute top-4 right-4">
                      <a href={project.githubUrl} className="p-2 bg-black/50 backdrop-blur-md rounded-lg hover:text-blue-400 transition-colors border border-white/10">
                        <Github size={20} />
                      </a>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] uppercase tracking-wider font-bold text-gray-500">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <button className="text-sm font-bold flex items-center gap-2 text-white hover:text-blue-400 transition-colors uppercase tracking-widest">
                      Case Study <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-32 scroll-mt-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-px bg-blue-500 flex-1"></div>
              <h2 className="text-3xl font-bold uppercase tracking-tighter text-blue-400">05. Get In Touch</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="text-4xl font-black mb-4">Let's build something <span className="text-blue-400 italic">amazing</span> together.</h3>
                  <p className="text-gray-400 text-lg">
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="p-4 glass rounded-2xl group-hover:border-blue-500/50 transition-all">
                      <Mail className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Email Me</p>
                      <p className="text-white font-medium">haritha@smvec.edu.in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="p-4 glass rounded-2xl group-hover:border-purple-500/50 transition-all">
                      <Linkedin className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Connect</p>
                      <p className="text-white font-medium">linkedin.com/in/haritha</p>
                    </div>
                  </div>
                </div>
              </div>

              <form className="lg:col-span-3 glass p-8 md:p-10 rounded-[2.5rem] border border-white/5 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 ml-1">Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell me about your project..." 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black rounded-2xl hover:shadow-xl hover:shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-widest"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-20 border-t border-white/5 text-center">
          <div className="mb-8 flex justify-center gap-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
            <Github className="cursor-pointer" />
            <Linkedin className="cursor-pointer" />
            <Mail className="cursor-pointer" />
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Haritha. Designed with excellence for Engineering & Innovation.
          </p>
          <div className="mt-2 text-[10px] text-gray-700 uppercase tracking-widest font-bold">
            Built using React, Tailwind & Lucide
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
