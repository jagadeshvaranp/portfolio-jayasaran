import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Mail, MapPin, ExternalLink, 
  Database, Cpu, Award, BookOpen, ChevronRight, 
  Terminal, Monitor, Zap, Code2, Globe, ShieldCheck
} from 'lucide-react';

const Portfolio = () => {
  const [activeLayer, setActiveLayer] = useState('Backend');
  const [isBooted, setIsBooted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsBooted(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      title: "Healthcare Information System",
      layer: "Backend",
      tech: "Java, Web Tech, Database",
      desc: "Architected a medicinal intelligence platform providing data on 11,000+ medicines. Managed complex datasets including side effects, composition, and manufacturer details to aid healthcare professionals.",
      impact: "11K+ Data Nodes Managed",
      link: "https://www.linkedin.com/in/jayasaran-s-511921290/"
    },
    {
      title: "Airline Reservation System",
      layer: "Database",
      tech: "SQL, Relational Mapping",
      desc: "Engineered a robust SQL-based booking system. Implemented advanced joins, constraints, and queries to manage seat availability, cancellations, and real-time booking reports with zero data redundancy.",
      impact: "Normalized Architecture",
      link: "https://www.linkedin.com/in/jayasaran-s-511921290/"
    },
    {
      title: "Responsive Shopping Hub",
      layer: "Frontend",
      tech: "React, HTML5, Tailwind",
      desc: "Developed an interactive e-commerce interface focusing on state management. Features real-time quantity adjustments, price calculations, and a mobile-first responsive layout for seamless user experience.",
      impact: "Real-time State Sync",
      link: "https://www.linkedin.com/in/jayasaran-s-511921290/"
    }
  ];

  const themes = {
    Backend: { color: "#f97316", glow: "rgba(249, 115, 22, 0.15)", icon: <Cpu size={20}/> },
    Frontend: { color: "#3b82f6", glow: "rgba(59, 130, 246, 0.15)", icon: <Monitor size={20}/> },
    Database: { color: "#10b981", glow: "rgba(16, 185, 129, 0.15)", icon: <Database size={20}/> }
  };

  if (!isBooted) {
    return (
      <div className="h-screen bg-[#050505] flex items-center justify-center font-mono">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blue-500 text-sm tracking-[0.5em]">
          &gt; INITIALIZING_JAYASARAN_PORTFOLIO_v2.6...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050506] text-slate-400 font-sans overflow-x-hidden">
      
      {/* HUD Navigation */}
      <nav className="fixed top-0 w-full z-50 px-10 py-8 flex justify-between items-center bg-gradient-to-b from-black to-transparent">
        <div className="flex items-center gap-4">
          <div className="h-[2px] w-8 bg-blue-600" />
          <span className="text-white font-black tracking-widest text-[10px]">JAYASARAN.CORE</span>
        </div>
        <div className="flex gap-8">
          <a href="https://www.linkedin.com/in/jayasaran-s-511921290/" target="_blank" rel="noreferrer" className="text-[10px] font-black hover:text-blue-500 transition tracking-[0.2em] flex items-center gap-2">
            <Linkedin size={14}/> LINKEDIN
          </a>
          <a href="mailto:jayasaransundaram@gmail.com" className="text-[10px] font-black hover:text-white transition tracking-[0.2em] flex items-center gap-2">
            <Mail size={14}/> CONTACT
          </a>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-10 pt-48 pb-20">
        
        {/* Cinematic Header */}
        <section className="mb-64">
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <p className="text-blue-500 font-mono text-[10px] tracking-[0.5em] mb-4 uppercase">System Identity: Java Full Stack Engineer</p>
            <h1 className="text-[12vw] font-black text-white leading-[0.8] tracking-tighter mb-12">
              JAYASARAN <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-400 italic">SUNDARAM.</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 mt-20 border border-white/5 p-1 bg-white/5 rounded-2xl">
            {Object.keys(themes).map((layer) => (
              <button
                key={layer}
                onClick={() => setActiveLayer(layer)}
                className={`flex items-center justify-center gap-3 py-6 rounded-xl transition-all duration-500 ${
                  activeLayer === layer ? 'bg-white text-black shadow-2xl' : 'hover:bg-white/5 text-slate-500'
                }`}
              >
                {themes[layer].icon}
                <span className="text-[10px] font-black tracking-widest uppercase">{layer} ARCHITECTURE</span>
              </button>
            ))}
          </div>
        </section>

        {/* Dynamic Project Display */}
        <section className="mb-64">
          <AnimatePresence mode="wait">
            {projects.filter(p => p.layer === activeLayer).map((proj) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
              >
                <div>
                  <h3 className="text-blue-500 text-[10px] font-black tracking-[0.4em] mb-8 uppercase flex items-center gap-2">
                    <ShieldCheck size={16}/> System Component: {proj.layer}
                  </h3>
                  <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight uppercase">{proj.title}</h2>
                  <p className="text-lg text-slate-500 leading-relaxed mb-10">{proj.desc}</p>
                  <div className="flex gap-4">
                    <div className="px-6 py-4 border border-white/10 rounded-2xl bg-white/[0.02]">
                      <p className="text-[10px] uppercase font-bold text-slate-600 mb-2 tracking-widest">Stack</p>
                      <p className="text-white font-mono text-sm">{proj.tech}</p>
                    </div>
                    <div className="px-6 py-4 border border-white/10 rounded-2xl bg-white/[0.02]">
                      <p className="text-[10px] uppercase font-bold text-slate-600 mb-2 tracking-widest">Impact</p>
                      <p className="text-blue-500 font-mono text-sm">{proj.impact}</p>
                    </div>
                  </div>
                </div>
                <div className="relative aspect-square lg:aspect-video rounded-[3rem] overflow-hidden border border-white/5 bg-[#0a0a0c] flex items-center justify-center group">
                   <Code2 size={120} className="text-white/5 absolute" />
                   <motion.div whileHover={{ scale: 1.1 }} className="text-center z-10 cursor-pointer">
                      <a href={proj.link} target="_blank" rel="noreferrer" className="flex flex-col items-center">
                        <Globe size={48} className="mb-6 text-blue-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                        <p className="text-[10px] font-mono tracking-[0.5em] uppercase text-white">View Protocol</p>
                      </a>
                   </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </section>

        {/* Experience & Academic Log */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-white p-16 rounded-[4rem] text-black">
            <h3 className="text-[10px] font-black tracking-[0.4em] mb-12 uppercase text-blue-600 flex items-center gap-2">
               <Terminal size={14}/> Professional Log
            </h3>
            <div className="space-y-16">
              <div className="flex gap-10">
                <span className="font-mono text-[10px] opacity-40 pt-1">2024-PRES</span>
                <div>
                  <h4 className="text-3xl font-black uppercase tracking-tighter">Full Stack Intern</h4>
                  <p className="text-blue-600 font-bold text-sm mb-4">Litz Tech Private Limited</p>
                  <p className="opacity-60 max-w-md text-sm leading-relaxed">Developing real-world platforms using Java and Spring Boot. Building RESTful APIs and integrating databases to create dynamic, high-performance web applications.</p>
                </div>
              </div>
              <div className="flex gap-10">
                <span className="font-mono text-[10px] opacity-40 pt-1">2021-2025</span>
                <div>
                  <h4 className="text-3xl font-black uppercase tracking-tighter">Paavai Engineering College</h4>
                  <p className="text-slate-500 font-bold text-sm mb-4">B.E. Computer Science & Engineering</p>
                  <p className="opacity-60 max-w-md text-sm">Focused on software architecture and AI-integrated solutions. Maintaining a 7.14 CGPA academic standing.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div className="flex-1 bg-blue-600 p-12 rounded-[4rem] text-white flex flex-col justify-between group">
              <Award size={32} className="group-hover:rotate-12 transition-transform"/>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-2 opacity-60">Verified Skill</h4>
                <p className="text-3xl font-bold leading-none uppercase italic">Java Masterclass</p>
                <p className="text-xs mt-4 opacity-80 uppercase tracking-widest">Udemy Certified</p>
              </div>
            </div>
            <div className="flex-1 bg-[#111] border border-white/10 p-12 rounded-[4rem] flex flex-col justify-between">
              <div className="flex flex-wrap gap-2">
                {["Java", "SQL", "React", "Spring Boot", "Git"].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest text-white">{skill}</span>
                ))}
              </div>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-2 text-slate-500">Location Base</h4>
                <p className="text-white font-bold uppercase tracking-widest">Salem // Chennai</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 text-center border-t border-white/5 mt-32">
        <p className="text-[9px] font-black tracking-[1em] text-slate-800 uppercase">Engineered by Jayasaran S // 2026</p>
      </footer>
    </div>
  );
};

export default Portfolio;