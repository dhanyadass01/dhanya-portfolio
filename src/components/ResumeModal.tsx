import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Printer, FileText, Check, Globe, Github, Linkedin, Mail, Phone, MapPin, 
  ExternalLink, GraduationCap, Laptop, Sparkles, Award
} from 'lucide-react';
import { personalInfo, projects, skillsData, educationData } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeTab, setActiveTab] = useState<'interactive' | 'official'>('interactive');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const printableRef = useRef<HTMLDivElement>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handlePrint = () => {
    // Elegant standard printable trigger
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
        {/* Backdrop animates in */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 1, y: '100%' }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1, y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 220 }}
          className="relative w-full h-full bg-luxury-black flex flex-col overflow-hidden z-10"
          id="resume-modal-wrapper"
        >
          {/* Header Section */}
          <div className="flex items-center justify-between border-b border-luxury-border px-6 py-4 bg-[#0a0a0a]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-gold/5 border border-gold/20 flex items-center justify-center text-gold">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-widest font-mono font-medium text-white flex items-center gap-2">
                  Dhanya D <span className="text-gold">/</span> Resume
                </h3>
                <p className="text-[10px] text-[#555] tracking-wider uppercase font-mono">B.Sc Computer Science & Data Analytics</p>
              </div>
            </div>

            {/* View Mode Tabs */}
            <div className="hidden sm:flex items-center gap-1.5 p-1 bg-luxury-black border border-luxury-border rounded-lg text-[10px] font-mono uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('interactive')}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                  activeTab === 'interactive' 
                    ? 'bg-gold/10 text-gold font-medium' 
                    : 'text-[#666] hover:text-[#bbb]'
                }`}
              >
                Interactive
              </button>
              <button
                onClick={() => setActiveTab('official')}
                className={`px-3 py-1.5 rounded transition-all cursor-pointer ${
                  activeTab === 'official' 
                    ? 'bg-white/10 text-white font-medium' 
                    : 'text-[#666] hover:text-[#bbb]'
                }`}
              >
                Official CV Template
              </button>
            </div>

            {/* Quick Actions & Close button */}
            <div className="flex items-center gap-3">
              {activeTab === 'official' && (
                <button
                  onClick={handlePrint}
                  className="px-3.5 py-1.5 bg-white text-black hover:bg-slate-200 text-[10px] font-mono uppercase tracking-wider rounded inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  title="Print Resume"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
              )}
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[#121212] hover:bg-[#222] border border-luxury-border flex items-center justify-center text-[#888] hover:text-white transition-colors cursor-pointer"
                id="close-resume-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tab Selector on Mobile View */}
          <div className="flex sm:hidden border-b border-luxury-border p-2 bg-[#0d0d0d] gap-2 items-center text-[10px] font-mono leading-none justify-center">
            <button
              onClick={() => setActiveTab('interactive')}
              className={`flex-1 py-2 text-center rounded transition-all cursor-pointer ${
                activeTab === 'interactive' 
                  ? 'bg-gold/10 text-gold font-medium border border-gold/20' 
                  : 'text-[#666] hover:text-slate-300 border border-transparent'
              }`}
            >
              Interactive Board
            </button>
            <button
              onClick={() => setActiveTab('official')}
              className={`flex-1 py-2 text-center rounded transition-all cursor-pointer ${
                activeTab === 'official' 
                  ? 'bg-white/10 text-white font-medium border border-white/10' 
                  : 'text-[#666] hover:text-slate-300 border border-transparent'
              }`}
            >
              Official Format
            </button>
          </div>

          {/* Modal Content - Scrollable */}
          <div className="flex-grow p-6 sm:p-8 overflow-y-auto bg-luxury-black/40 print-container-source">
            
            {/* 1. INTERACTIVE DIGITAL DESIGN TAB */}
            {activeTab === 'interactive' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-5xl mx-auto space-y-8 w-full"
              >
                {/* Header Information Card */}
                <div className="relative border border-luxury-border bg-luxury-gray-dark/40 overflow-hidden rounded-xl p-6 sm:p-8">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
                  <div className="md:flex justify-between items-start gap-6 relative z-10">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-gold/5 border border-gold/15 text-[9px] font-mono uppercase tracking-[0.15em] text-gold">
                        <Sparkles className="w-3 h-3 animate-pulse" /> Available for Roles now
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-serif font-light text-white">{personalInfo.name}</h2>
                      <p className="text-sm font-sans text-[#bbb] font-medium">{personalInfo.title}</p>
                      <p className="text-xs text-[#888] font-sans max-w-xl leading-relaxed">
                        {personalInfo.profileSummary}
                      </p>
                    </div>
                    
                    {/* Quick copy info board */}
                    <div className="mt-6 md:mt-0 flex flex-wrap md:flex-col gap-2.5 text-[10px] font-mono text-[#aaa]">
                      <button 
                        onClick={() => copyToClipboard(personalInfo.email, 'email')}
                        className="flex items-center gap-2 px-3 py-2 rounded bg-luxury-black border border-luxury-border hover:border-gold/30 transition-all cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                        <span>{personalInfo.email}</span>
                        {copiedText === 'email' ? <Check className="w-3 h-3 text-emerald-400 ml-1" /> : null}
                      </button>
                      <button 
                        onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                        className="flex items-center gap-2 px-3 py-2 rounded bg-luxury-black border border-luxury-border hover:border-gold/30 transition-all cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                        <span>+91 {personalInfo.phone}</span>
                        {copiedText === 'phone' ? <Check className="w-3 h-3 text-emerald-400 ml-1" /> : null}
                      </button>
                      <div className="flex items-center gap-2 px-3 py-2 rounded bg-luxury-black border border-luxury-border">
                        <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                        <span>{personalInfo.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Left segment (Education & Languages) */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Education Card */}
                    <div className="p-6 rounded-xl border border-luxury-border bg-luxury-gray-dark/40 uppercase font-mono">
                      <div className="flex items-center gap-2 mb-4 text-[10px] text-[#555] tracking-[0.15em]">
                        <GraduationCap className="w-4 h-4 text-gold" />
                        <span>GRADUATE STUDY</span>
                      </div>
                      {educationData.map((edu, idx) => (
                        <div key={idx} className="space-y-2 uppercase font-mono normal-case">
                          <h4 className="text-sm font-serif font-light text-white antialiased leading-tight normal-case">{edu.degree}</h4>
                          <p className="text-xs text-gold font-medium normal-case">{edu.institution}</p>
                          <div className="flex items-center justify-between text-[10px] text-[#666] font-mono pt-1">
                            <span>{edu.period}</span>
                            <span>{edu.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Multilingual Support */}
                    <div className="p-6 rounded-xl border border-luxury-border bg-luxury-gray-dark/40">
                      <div className="flex items-center gap-2 mb-4 text-[10px] font-mono uppercase tracking-[0.15em] text-[#555]">
                        <Globe className="w-4 h-4 text-gold" />
                        <span>LANGUAGES SPOKEN</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {personalInfo.languages.map((lang) => (
                          <span 
                            key={lang} 
                            className="px-3 py-1.5 rounded bg-luxury-black border border-luxury-border text-[10px] font-mono text-[#aaa] inline-flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Social networks links */}
                    <div className="p-6 rounded-xl border border-luxury-border bg-luxury-gray-dark/40 space-y-3 font-mono text-xs">
                      <div className="text-[10px] text-[#555] uppercase tracking-[0.15em] mb-2">VERIFIED PROFILES</div>
                      <a 
                        href={personalInfo.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded bg-luxury-black border border-luxury-border hover:border-gold/30 text-[#888] hover:text-white transition-all"
                      >
                        <span className="flex items-center gap-2 text-[10px]">
                          <Github className="w-4 h-4 text-gold" /> GitHub Codebases
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#555]" />
                      </a>
                      <a 
                        href={personalInfo.linkedinUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded bg-luxury-black border border-luxury-border hover:border-gold/30 text-[#888] hover:text-white transition-all"
                      >
                        <span className="flex items-center gap-2 text-[10px]">
                          <Linkedin className="w-4 h-4 text-gold" /> LinkedIn Profile
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#555]" />
                      </a>
                    </div>
                  </div>

                  {/* Right segment (Skills & Core Stack) */}
                  <div className="md:col-span-7 space-y-6">
                    {/* Skills Grouping */}
                    <div className="p-6 rounded-xl border border-luxury-border bg-luxury-gray-dark/40 space-y-5">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-[#555]">
                        <Laptop className="w-4 h-4 text-gold" />
                        <span>TECH STACK ARCHITECTURE</span>
                      </div>
                      
                      <div className="space-y-4">
                        {skillsData.map((group) => (
                          <div key={group.category} className="space-y-2">
                            <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider block">{group.category}</span>
                            <div className="flex flex-wrap gap-1.5">
                              {group.skills.map((skill) => (
                                <span 
                                  key={skill} 
                                  className="text-[10px] font-mono bg-luxury-black text-[#bbb] border border-luxury-border px-2.5 py-1.5 rounded"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mini Achievements or Core Attributes */}
                    <div className="p-6 rounded-xl border border-luxury-border bg-luxury-gray-dark/40 space-y-3 font-sans">
                      <div className="flex items-center gap-2 mb-1 text-[10px] font-mono uppercase tracking-[0.15em] text-[#555]">
                        <Award className="w-4 h-4 text-gold" />
                        <span>KEY COMPETENCIES</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-xs leading-relaxed text-[#aaa] font-mono pt-1">
                        <div className="p-2.5 bg-luxury-black rounded border border-luxury-border">
                          ⚡ Highly analytical student solver
                        </div>
                        <div className="p-2.5 bg-luxury-black rounded border border-luxury-border">
                          🚀 Rapid builder of AI features
                        </div>
                        <div className="p-2.5 bg-luxury-black rounded border border-luxury-border">
                          📁 Clean relational system logic
                        </div>
                        <div className="p-2.5 bg-luxury-black rounded border border-luxury-border">
                          🎨 Professional UI/UX developer
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Handcrafted Projects Breakdown */}
                <div className="space-y-4">
                  <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider">PROJECT APPLICATIONS CHRONICLE</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <div 
                        key={proj.id} 
                        className="p-5 sm:p-6 rounded-xl border border-luxury-border bg-luxury-black/60 flex flex-col justify-between"
                      >
                        <div>
                          <div className="inline-block text-[9px] px-2 py-1 rounded border border-gold/10 bg-gold/5 text-gold font-mono uppercase mb-3">
                            {proj.category}
                          </div>
                          <h4 className="text-base font-serif text-white mb-2">{proj.title}</h4>
                          <p className="text-xs text-[#888] font-sans leading-relaxed mb-4">
                            {proj.description}
                          </p>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-1">
                            {proj.techStack.map((tech) => (
                              <span key={tech} className="text-[9px] font-mono bg-luxury-gray-dark text-[#888] px-2 py-1 rounded">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <a 
                            href={proj.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono uppercase tracking-widest text-[#aaa] hover:text-white transition-colors flex items-center gap-1 w-fit group"
                          >
                            <span>Live Product URL</span>
                            <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform text-gold" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* 2. OFFICIAL MINIMALIST PRINT READY RESUME */}
            {activeTab === 'official' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-[21cm] mx-auto"
              >
                {/* Visual Frame mimicking standard white paper layout */}
                <div 
                  ref={printableRef} 
                  className="bg-white text-[#111] p-8 sm:p-12 font-sans shadow-2xl rounded-lg border border-slate-300 min-h-[1100px] leading-relaxed relative text-[13px] print_resume_style"
                  style={{ color: '#1a1a1a' }}
                >
                  {/* Decorative Banner */}
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-mono text-slate-400 pb-4 mb-6 border-b border-slate-100 print:hidden">
                    <span>OFFICIAL RESUME TEMPLATE FOR {personalInfo.name.toUpperCase()}</span>
                    <span>COIMBATORE, INDIA</span>
                  </div>

                  {/* Header Title Information */}
                  <div className="text-center space-y-2 mb-6">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-950 font-sans uppercase">
                      {personalInfo.name}
                    </h1>
                    <p className="text-sm font-medium tracking-wide text-slate-700 font-sans uppercase">
                      {personalInfo.title}
                    </p>
                    {/* Centered Contacts Banner */}
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 font-medium">
                      <span className="flex items-center gap-1 font-sans">
                        📱 +91 {personalInfo.phone}
                      </span>
                      <span className="flex items-center gap-1 font-sans text-emerald-800 hover:underline">
                        ✉️ {personalInfo.email}
                      </span>
                      <span className="flex items-center gap-1 font-sans">
                        📍 {personalInfo.location}
                      </span>
                    </div>
                    {/* Essential web codes */}
                    <div className="flex justify-center gap-x-4 text-xs font-semibold text-slate-700 decoration-slate-300">
                      <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-black hover:underline">
                        GitHub: {personalInfo.github}
                      </a>
                      <span className="text-slate-300">|</span>
                      <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-black hover:underline">
                        LinkedIn: {personalInfo.linkedin}
                      </a>
                    </div>
                  </div>

                  {/* Summary Block */}
                  <div className="space-y-1.5 mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800 font-sans">
                      Professional Summary
                    </h2>
                    <p className="text-slate-700 font-sans leading-relaxed text-[12px] antialiased">
                      {personalInfo.profileSummary}
                    </p>
                  </div>

                  {/* Education Grid block */}
                  <div className="space-y-2 mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800 font-sans">
                      Academic Credentials
                    </h2>
                    {educationData.map((edu, idx) => (
                      <div key={idx} className="space-y-1 font-sans">
                        <div className="flex justify-between items-start font-bold text-slate-950">
                          <span className="text-[13px]">{edu.degree}</span>
                          <span className="text-xs text-slate-600 font-normal">{edu.period}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-medium text-slate-700">
                          <span>{edu.institution}</span>
                          <span className="italic text-slate-500 font-normal">{edu.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Work and/or Project Applications block */}
                  <div className="space-y-4 mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-0.5 border-b-2 border-slate-800 font-sans">
                      Technical Projects Chronicle
                    </h2>
                    
                    <div className="space-y-3">
                      {projects.map((proj) => (
                        <div key={proj.id} className="space-y-1 text-[12px] font-sans">
                          <div className="flex justify-between items-center font-bold text-slate-950">
                            <span>{proj.title}</span>
                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 border border-slate-200 rounded font-mono text-slate-600 font-normal select-none uppercase">{proj.category}</span>
                          </div>
                          <div className="text-[11px] font-medium text-slate-800 italic">
                            Tech stack: {proj.techStack.join(', ')}
                          </div>
                          <p className="text-slate-600 leading-relaxed text-[11.5px] font-normal">
                            {proj.longDescription || proj.description}
                          </p>
                          <div className="text-[10px] text-[#222] font-semibold flex items-center gap-1.5 pt-0.5">
                            🔗 Website: <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-black underline break-all font-sans font-medium">{proj.url}</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Core Technical skills */}
                  <div className="space-y-2.5 mb-6">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800 font-sans">
                      Skills Architecture
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
                      {skillsData.map((group) => (
                        <div key={group.category} className="space-y-0.5 font-sans">
                          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-800 block">{group.category}</span>
                          <div className="text-slate-600 leading-snug">
                            {group.skills.join(', ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Languages block */}
                  <div className="space-y-2 mb-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800 font-sans">
                      Multilingual Proficiency
                    </h2>
                    <p className="text-slate-600 font-sans text-xs">
                      <span className="font-semibold text-slate-800">Languages:</span> {personalInfo.languages.join(', ')}
                    </p>
                  </div>

                  {/* Real Sign of verification in bottom margin */}
                  <div className="absolute bottom-4 left-8 right-8 flex justify-between items-center text-[10px] font-mono text-slate-400 uppercase pt-4 border-t border-slate-100 select-none print:hidden">
                    <span>Generated via real-time Antigravity React Core</span>
                    <span>Ready for professional Print / PDF save</span>
                  </div>

                </div>
              </motion.div>
            )}

          </div>

          {/* Footer of Modal */}
          <div className="flex items-center justify-between border-t border-luxury-border px-6 py-4 bg-[#0a0a0a] text-[10.5px] font-mono text-[#555]">
            <span>Active Student Profile // Coimbatore, India</span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#888]">Direct verification secured</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
