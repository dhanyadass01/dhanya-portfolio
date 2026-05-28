import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Terminal, Sparkles, Brain, Code, Github, FileText } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const leftColumnVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 14,
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const rightColumnVariants = {
    hidden: { opacity: 0, x: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 60,
        damping: 15,
        delay: 0.35
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-luxury-black text-[#e0e0e0]">
      {/* Decorative Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#121212_1px,transparent_1px),linear-gradient(to_bottom,#121212_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_75%,transparent_100%)] opacity-20" />
      
      {/* Warm Ambient Gold Radial Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[340px] h-[340px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
 
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Info with interactive staggered entry */}
          <motion.div
            variants={leftColumnVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Elegant Tagline */}
            <motion.p 
              variants={itemVariants}
              className="text-gold text-sm font-serif italic mb-4 self-center lg:self-start w-fit"
            >
              AI Product Developer &amp; Web Architect
            </motion.p>
 
            {/* Title & Role */}
            <motion.h1 
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-6xl font-serif font-light leading-[1.05] text-white mb-6"
              id="hero-developer-name"
            >
              {personalInfo.name}
            </motion.h1>
 
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-2 justify-center lg:justify-start text-xs uppercase tracking-[0.25em] text-[#888] font-mono mb-8"
            >
              <Terminal className="w-3.5 h-3.5 text-gold animate-pulse" />
              <span>Academic timeline: 2024 &mdash; 2027</span>
            </motion.div>
 
            {/* Profile Bio */}
            <motion.p 
              variants={itemVariants}
              className="text-[#888] text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto lg:mx-0 font-sans"
              id="hero-profile-summary"
            >
              {personalInfo.profileSummary}
            </motion.p>
 
            {/* Active Info Links */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 text-[11px] font-mono max-w-xl mx-auto lg:mx-0"
              id="hero-pills-list"
            >
              <div className="flex items-center gap-3 px-4 py-3 rounded border border-luxury-border bg-luxury-gray-dark hover:border-gold/30 transition-all duration-300">
                <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <a href={`mailto:${personalInfo.email}`} className="text-[#aaa] hover:text-white truncate transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded border border-luxury-border bg-luxury-gray-dark hover:border-gold/30 transition-all duration-300">
                <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <a href={`tel:${personalInfo.phone}`} className="text-[#aaa] hover:text-white transition-colors">
                  +91 {personalInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded border border-luxury-border bg-luxury-gray-dark hover:border-gold/30 transition-all duration-300">
                <Github className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#aaa] hover:text-white truncate transition-colors">
                  {personalInfo.github}
                </a>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded border border-luxury-border bg-luxury-gray-dark hover:border-gold/30 transition-all duration-300">
                <Linkedin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#aaa] hover:text-white truncate transition-colors">
                  {personalInfo.linkedin}
                </a>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded border border-luxury-border bg-luxury-gray-dark hover:border-gold/30 transition-all duration-300">
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="text-[#aaa] truncate">{personalInfo.location}</span>
              </div>
            </motion.div>
 
            {/* Buttons / CTA */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start flex-wrap"
            >
              <a 
                href="#copilot" 
                className="px-5 py-3 border border-gold bg-gold/5 text-gold hover:bg-gold hover:text-luxury-black text-[10px] uppercase tracking-[0.2em] font-sans rounded transition-all inline-flex items-center justify-center gap-2 font-medium"
                id="cta-copilot-button"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold group-hover:scale-110 transition-transform" />
                Launch AI Co-Pilot
              </a>
              
              <button 
                onClick={onOpenResume}
                className="px-5 py-3 border border-[#333] hover:border-gold text-[10px] uppercase tracking-[0.2em] font-sans rounded transition-all inline-flex items-center justify-center gap-2 font-medium bg-luxury-gray-dark text-[#ccc] hover:text-gold cursor-pointer"
                id="cta-resume-button"
              >
                <FileText className="w-3.5 h-3.5 text-gold" />
                View My Resume
              </button>

              <a 
                href="#projects" 
                className="px-5 py-3 border border-luxury-border text-[10px] uppercase tracking-[0.2em] font-sans rounded transition-all inline-flex items-center justify-center gap-2 font-medium bg-[#121212] text-[#aaa] hover:bg-white hover:text-black hover:border-white"
                id="cta-projects-button"
              >
                <Code className="w-3.5 h-3.5 text-[#fff]" />
                Projects
              </a>
            </motion.div>
          </motion.div>
 
          {/* Right Floating Technical Core Card with smooth float motion */}
          <motion.div 
            variants={rightColumnVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full max-w-[340px]"
            >
              <div className="absolute inset-0 bg-gold/5 rounded-3xl blur-2xl opacity-10" />
              
              <div className="relative border border-luxury-border bg-luxury-gray-dark rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden group">
                <div className="flex flex-col h-full justify-between gap-6">
                  {/* Decorative Header */}
                  <div className="flex items-center justify-between border-b border-luxury-border pb-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">D_SYSTEM_CORE</span>
                    <span className="text-[10px] text-[#555] font-mono">dhanya.exe</span>
                  </div>
 
                  {/* Icon Node cluster */}
                  <div className="flex items-center justify-center py-4 relative">
                    <div className="relative z-10 w-16 h-16 rounded border border-luxury-border bg-luxury-black flex items-center justify-center text-gold group-hover:scale-105 transition-transform duration-300">
                      <Brain className="w-7 h-7" />
                    </div>
                  </div>
 
                  {/* Short Bullet Points showcasing technical value */}
                  <div className="space-y-4 font-mono text-[10px]">
                    <div className="p-3 bg-luxury-black/60 rounded border border-luxury-border hover:border-[#444] transition-colors">
                      <div className="text-[#555] mb-1 uppercase tracking-widest">&gt; CURRENT_ENROLLMENT</div>
                      <div className="text-[#ddd] font-medium">B.Sc CS &amp; Data Analytics</div>
                    </div>
                    
                    <div className="p-3 bg-luxury-black/60 rounded border border-luxury-border hover:border-[#444] transition-colors">
                      <div className="text-[#555] mb-1 uppercase tracking-widest">&gt; SPECIALTIES</div>
                      <div className="text-[#ddd] font-medium">AI Web Dev, Database Flow</div>
                    </div>
 
                    <div className="p-3 bg-luxury-black/60 rounded border border-luxury-border hover:border-[#444] transition-colors">
                      <div className="text-[#555] mb-1 uppercase tracking-widest">&gt; FOCUS_TECH</div>
                      <div className="text-[#ddd] font-medium">Python, JS, MongoDB, SQL</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
