import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CoPilot from './components/CoPilot';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { Menu, X, Sparkles, Terminal, Linkedin, Mail, Github, FileText } from 'lucide-react';
import { personalInfo } from './data';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Force loading from the top (Overview page) rather than cached hashes or restored scrolls
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    
    // Redirect #contact or general cache hash to #hero (Overview) on fresh mount to guarantee top view
    if (window.location.hash === '#contact' || window.location.hash === '#copilot') {
      window.location.hash = '#hero';
    }

    const loadTimer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);

    return () => clearTimeout(loadTimer);
  }, []);

  // Monitor scroll height to make navigation bar frosted glass on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Overview', href: '#hero' },
    { label: 'Applications', href: '#projects' },
    { label: 'Technical Core', href: '#skills' },
    { label: 'Resume', onClick: () => setResumeOpen(true) },
    { label: 'AI Twin Co-Pilot', href: '#copilot' },
    { label: 'Get In Touch', href: '#contact' }
  ];


  return (
    <div className="min-h-screen bg-luxury-black text-[#e0e0e0] flex flex-col font-sans select-none scroll-smooth selection:bg-gold selection:text-luxury-black">
      
      {/* Dynamic Frosted Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-luxury-black/90 backdrop-blur-md border-luxury-border shadow-2xl'
            : 'bg-transparent border-transparent'
        }`}
        id="main-app-header"
      >
        <div className="container mx-auto px-6 max-w-5xl h-18 sm:h-20 flex items-center justify-between">
          
          {/* Brand Logo in Sophisticated typography style */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="text-xl font-bold tracking-tighter uppercase font-serif">
              <span className="text-white">DHANYA</span><span className="text-gold">.</span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest text-[#888]">
            {navItems.map((item) => (
              item.onClick ? (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="hover:text-white transition-colors py-2 relative group cursor-pointer text-left bg-transparent border-none outline-none font-sans text-[11px] uppercase tracking-widest"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full" />
                </button>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="hover:text-white transition-colors py-2 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full" />
                </a>
              )
            ))}
            
            {/* Nav button to direct recruiter to chat co-pilot */}
            <a
              href="#copilot"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-luxury-border text-[10px] uppercase tracking-[0.2em] text-[#bbb] hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer font-sans"
            >
              <Sparkles className="w-3 h-3 text-gold" />
              <span>CO-PILOT</span>
            </a>
          </nav>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center border border-luxury-border bg-luxury-gray-dark rounded text-slate-400 hover:text-white"
            id="mobile-menu-trigger-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[72px] left-0 right-0 z-40 md:hidden bg-luxury-black/95 border-b border-luxury-border text-xs uppercase tracking-widest py-4 px-6 shadow-2xl backdrop-blur-lg"
            id="mobile-drawer-navigator"
          >
            <div className="space-y-3 font-sans py-2">
              {navItems.map((item) => (
                item.onClick ? (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.onClick();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 text-slate-400 hover:text-white font-medium bg-transparent border-none outline-none font-sans text-xs uppercase tracking-widest cursor-pointer"
                  >
                    {item.label}
                  </button>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-slate-400 hover:text-white font-medium"
                  >
                    {item.label}
                  </a>
                )
              ))}
              <div className="pt-4 border-t border-luxury-border">
                <a
                  href="#copilot"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-gold text-gold uppercase tracking-[0.15em] text-[10px]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
                  <span>START DETAILED CHAT</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sections flow */}
      <main className="flex-grow">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <Projects />
        <Skills />
        <CoPilot />
        <Contact />
      </main>

      {/* Interactive Resume View Dialog */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Sleek Polished Grid-line Footer */}
      <footer className="bg-luxury-black border-t border-luxury-border py-16 text-[#666] text-xs">
        <div className="container mx-auto px-6 max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <div className="text-white font-serif italic text-lg tracking-tight">
              Dhanya D
            </div>
            <div className="font-mono text-[10px] text-[#555] uppercase tracking-wider">
              B.Sc Computer Science with Data Analytics // Class of 2027
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <a 
              href={personalInfo.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 border border-[#222222] flex items-center justify-center text-[#666] hover:border-gold hover:text-white transition-colors" 
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={personalInfo.linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 border border-[#222222] flex items-center justify-center text-[#666] hover:border-gold hover:text-white transition-colors" 
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`} 
              className="w-10 h-10 border border-[#222222] flex items-center justify-center text-[#666] hover:border-gold hover:text-white transition-colors" 
              title="Email Direct Address"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center sm:text-right font-mono text-[10px] text-[#444] uppercase tracking-widest">
            &copy; 2026 Dhanya D // Sophisticated Dark Edition.
          </div>
        </div>
      </footer>

    </div>
  );
}
