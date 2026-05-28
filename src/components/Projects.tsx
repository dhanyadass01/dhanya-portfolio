import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Database, Cpu, Layout, Layers, Shield, ChevronRight, CheckCircle2 } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-luxury-black border-t border-luxury-border text-[#e0e0e0]">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header Block with Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center md:text-left mb-16"
        >
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#bbb] font-mono mb-3 bg-[#121212] border border-luxury-border px-4 py-1.5 rounded">
            <Layers className="w-3.5 h-3.5 text-[#aaa]" />
            Featured Work
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-white tracking-tight" id="projects-section-title">
            Accomplishments &amp; Applications
          </h2>
          <p className="mt-4 text-[#888] max-w-md font-sans text-sm sm:text-base leading-relaxed">
            Responsive full-stack applications showcasing database integration, workflow automation, interface design, and intelligent feature routing.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((proj, idx) => {
            const isSmartLeave = proj.id === 'smart-leave';
            return (
              <motion.div
                key={proj.id}
                initial={{ y: 35, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5, borderColor: "rgba(230, 195, 109, 0.25)" }}
                className="relative border border-luxury-border bg-luxury-gray-dark rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-xl flex flex-col justify-between group overflow-hidden"
                id={`project-card-${proj.id}`}
              >
                {/* Decorative glowing gradient warm golden aura on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 opacity-60 pointer-events-none" />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] uppercase tracking-widest font-mono px-3 py-1 rounded bg-luxury-black border border-luxury-border text-[#888]">
                      {proj.category}
                    </span>
                    <div className="w-9 h-9 rounded border border-luxury-border bg-luxury-black flex items-center justify-center text-gold group-hover:text-white transition-colors">
                      {isSmartLeave ? (
                        <Cpu className="w-4 h-4 text-gold" />
                      ) : (
                        <Database className="w-4 h-4 text-gold" />
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-serif font-light text-white mb-3 group-hover:text-gold transition-colors">
                    {proj.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-[#888] text-sm leading-relaxed mb-6 font-sans">
                    {proj.description}
                  </p>

                  {/* Highlights Bullet Points list for direct display */}
                  <div className="space-y-2 mb-6 text-[11px] text-[#aaa] font-sans">
                    {isSmartLeave ? (
                      <>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                          <span>AI-powered automated leave cycle &amp; college workflow handler</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                          <span>Submissions to approval pipelines with validation layers</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                          <span>Product listings, search catalog, and secure checkout simulation</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                          <span>Comprehensive user, product, and order-related operations management</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-luxury-black text-gold/80 border border-luxury-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions - Vance elegant button styles */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-luxury-border/40">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-gold bg-gold/5 text-gold hover:bg-gold hover:text-luxury-black text-[10px] uppercase tracking-[0.1em] font-sans rounded transition-all font-medium"
                    id={`live-link-${proj.id}`}
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setSelectedProject(selectedProject?.id === proj.id ? null : proj)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-luxury-border bg-luxury-black text-[#aaa] hover:text-white hover:border-white text-[10px] uppercase tracking-[0.1em] font-sans rounded transition-all font-medium"
                  >
                    <span>{selectedProject?.id === proj.id ? 'Hide Details' : 'View Full Scope'}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${selectedProject?.id === proj.id ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Details Expansion Display */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
              id="projects-expanded-details"
            >
              <div className="border border-luxury-border bg-luxury-gray-dark/40 rounded-xl p-6 sm:p-8 mt-4">
                <div className="flex items-center justify-between border-b border-luxury-border pb-4 mb-4">
                  <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold font-medium">
                    &gt; TECHNICAL_SPECIFICATION // {selectedProject.id.toUpperCase()}
                  </h4>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-[10px] uppercase tracking-widest text-gold hover:text-white font-mono decoration-solid underline underline-offset-4 cursor-pointer"
                  >
                    [Close]
                  </button>
                </div>
                
                <p className="text-[#888] leading-relaxed text-sm mb-6 font-sans">
                  {selectedProject.longDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[10px] font-mono bg-luxury-black p-4 rounded border border-luxury-border">
                  <div className="p-3 bg-luxury-gray-dark/50 rounded">
                    <div className="text-[#555] mb-1 uppercase tracking-widest">ARCHITECTURE</div>
                    <div className="text-[#bbb]">
                      {selectedProject.id === 'smart-leave' ? 'Node-Express REST Client' : 'Full-stack Client-Side State Router'}
                    </div>
                  </div>
                  <div className="p-3 bg-luxury-gray-dark/50 rounded">
                    <div className="text-[#555] mb-1 uppercase tracking-widest">DEPLOYED VIA</div>
                    <div className="text-[#bbb]">Vercel Automation</div>
                  </div>
                  <div className="p-3 bg-luxury-gray-dark/50 rounded">
                    <div className="text-[#555] mb-1 uppercase tracking-widest">PRIMARY DATABASES</div>
                    <div className="text-[#bbb]">
                      {selectedProject.id === 'smart-leave' ? 'MongoDB Atlas cluster' : 'PostgreSQL integration'}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
