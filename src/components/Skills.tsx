import { motion } from 'motion/react';
import { skillsData, educationData, personalInfo } from '../data';
import { GraduationCap, BrainCircuit, Globe } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-luxury-black border-t border-luxury-border text-[#e0e0e0]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education & Achievements */}
          <div className="lg:col-span-12 lg:mb-10 block xl:hidden">
            {/* Keeping it beautifully modular in grid below */}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-10"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#bbb] font-mono mb-3 bg-[#121212] border border-luxury-border px-4 py-1.5 rounded">
                <GraduationCap className="w-3.5 h-3.5 text-[#aaa]" />
                Academic Background
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-white mb-6">
                Education &amp; Growth
              </h2>
            </div>

            {/* Academic Card */}
            {educationData.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative border border-luxury-border bg-luxury-gray-dark p-6 sm:p-8 rounded-lg overflow-hidden shadow-xl"
                id={`edu-card-${idx}`}
              >
                {/* Silver elegant leading accent line */}
                <div className="absolute top-0 left-0 w-[2px] bg-white/40 h-full" />
                
                <h3 className="text-xl font-serif font-light text-white mb-2 leading-tight">
                  {edu.degree}
                </h3>
                <p className="text-[#eee] font-sans font-medium text-sm mb-4">
                  {edu.institution}
                </p>
                <div className="space-y-3 font-sans text-xs sm:text-sm text-[#888]">
                  <div className="flex justify-between border-b border-luxury-black pb-2">
                    <span className="text-[#555]">Duration</span>
                    <span className="text-[#aaa] font-mono">{edu.period}</span>
                  </div>
                  <div className="flex justify-between border-b border-luxury-black pb-2">
                    <span className="text-[#555]">Location</span>
                    <span className="text-[#aaa]">{edu.location}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-[#555]">Specialization</span>
                    <span className="text-[#aaa]">Data Analytics &amp; Web</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Languages Display */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-lg border border-luxury-border bg-luxury-gray-dark/40 relative"
            >
              <div className="flex items-center gap-2 mb-4 text-[10px] font-mono uppercase tracking-[0.2em] text-[#555]">
                <Globe className="w-4 h-4 text-[#aaa]" />
                <span>MULTILINGUAL PROFICIENCY</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {personalInfo.languages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-x-1.5 px-3.5 py-2 rounded text-[11px] font-mono font-medium bg-[#0a0a0a] text-[#aaa] border border-luxury-border"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Expertise & Proficiencies Showcase */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 space-y-10"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#bbb] font-mono mb-3 bg-[#121212] border border-luxury-border px-4 py-1.5 rounded">
                <BrainCircuit className="w-3.5 h-3.5 text-[#aaa]" />
                Skill Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-white mb-6">
                Technical Proficiencies
              </h2>
            </div>

            {/* Skills Grid Category breakdown */}
            <div className="space-y-6">
              {skillsData.map((group, gIdx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: gIdx * 0.1 }}
                  className="p-6 rounded-lg border border-luxury-border bg-luxury-gray-dark hover:border-[#444] transition-all duration-300 shadow-lg"
                  id={`skill-group-${gIdx}`}
                >
                  <h3 className="text-[10px] font-mono font-medium text-[#555] uppercase tracking-widest mb-4">
                    // {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => {
                      const isHighlit = ['AI Prompting', 'AI Web Development', 'Python', 'PostgreSQL', 'UI/UX Designing'].includes(skill);
                      return (
                        <span
                          key={skill}
                          className={`text-xs px-3 py-2 rounded font-mono font-medium transition-all duration-200 border ${
                            isHighlit
                              ? 'bg-white/5 text-white border-[#3b3b3b] shadow-sm'
                              : 'bg-[#0a0a0a] text-[#888] border-luxury-border hover:text-white hover:border-[#444]'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
