import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Send, Sparkles, AlertCircle, CheckCircle2, MapPin, RefreshCw, Github } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'detail-error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('detail-error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate standard webhook / mail submission cleanly
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-luxury-black border-t border-luxury-border text-[#e0e0e0]">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header Title with Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left mb-16"
        >
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#bbb] font-mono mb-3 bg-[#121212] border border-luxury-border px-4 py-1.5 rounded">
            <Mail className="w-3.5 h-3.5 text-[#aaa]" />
            Join Forces
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-white tracking-tight" id="contact-section-title">
            Get In Touch
          </h2>
          <p className="mt-4 text-[#888] max-w-md font-sans text-sm sm:text-base leading-relaxed">
            Interested in adding an AI-driven thinker who loves database workflows and modern code? Let's talk about your opportunities!
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Detailed Info Cards: Left */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-[10px] font-mono font-medium text-[#555] uppercase tracking-widest leading-loose">
              // CONTACT SPECIFICATION
            </h3>

            {/* Email Card */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ x: 4, borderColor: "rgba(230, 195, 109, 0.2)" }}
              className="flex items-start gap-4 p-6 rounded border border-luxury-border bg-luxury-gray-dark transition-all duration-300 shadow-lg"
            >
              <div className="w-10 h-10 rounded bg-[#0a0a0a] border border-luxury-border flex items-center justify-center text-gold flex-shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider mb-1">Send an Email</div>
                <a href={`mailto:${personalInfo.email}`} className="text-sm font-sans text-[#ccc] hover:text-white transition-colors underline decoration-gold/30">
                  {personalInfo.email}
                </a>
              </div>
            </motion.div>

            {/* Direct Phone Card */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ x: 4, borderColor: "rgba(230, 195, 109, 0.2)" }}
              className="flex items-start gap-4 p-6 rounded border border-luxury-border bg-luxury-gray-dark transition-all duration-300"
            >
              <div className="w-10 h-10 rounded bg-[#0a0a0a] border border-luxury-border flex items-center justify-center text-gold flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider mb-1">Call Directly</div>
                <a href={`tel:${personalInfo.phone}`} className="text-sm font-sans text-[#ccc] hover:text-white transition-colors">
                  +91 {personalInfo.phone}
                </a>
              </div>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ x: 4, borderColor: "rgba(230, 195, 109, 0.2)" }}
              className="flex items-start gap-4 p-6 rounded border border-luxury-border bg-luxury-gray-dark transition-all duration-300"
            >
              <div className="w-10 h-10 rounded bg-[#0a0a0a] border border-luxury-border flex items-center justify-center text-gold flex-shrink-0">
                <Linkedin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider mb-1">LinkedIn Network</div>
                <a href={personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-sans text-[#ccc] hover:text-white transition-colors underline decoration-gold/30">
                  {personalInfo.linkedin}
                </a>
              </div>
            </motion.div>

            {/* GitHub Card */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
              whileHover={{ x: 4, borderColor: "rgba(230, 195, 109, 0.2)" }}
              className="flex items-start gap-4 p-6 rounded border border-luxury-border bg-luxury-gray-dark transition-all duration-300"
            >
              <div className="w-10 h-10 rounded bg-[#0a0a0a] border border-luxury-border flex items-center justify-center text-gold flex-shrink-0">
                <Github className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider mb-1">GitHub Codebase</div>
                <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-sans text-[#ccc] hover:text-white transition-colors underline decoration-gold/30">
                  {personalInfo.github}
                </a>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-start gap-4 p-6 rounded border border-luxury-border bg-luxury-gray-dark transition-all duration-300 font-sans"
            >
              <div className="w-10 h-10 rounded bg-[#0a0a0a] border border-luxury-border flex items-center justify-center text-gold flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#555] uppercase tracking-wider mb-1">Workplace Location</div>
                <span className="text-sm font-sans text-[#aaa] font-medium leading-relaxed">
                  {personalInfo.location} (Open to Remote)
                </span>
              </div>
            </motion.div>

          </div>

          {/* Interactive Secure Form: Right */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-lg bg-luxury-gray-dark border border-luxury-border relative shadow-2xl">
              
              <div className="space-y-5">
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-input-name" className="text-[9px] uppercase font-mono tracking-wider text-[#555]">
                      Name *
                    </label>
                    <input
                      id="form-input-name"
                      type="text"
                      placeholder=""
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={isSubmitting}
                      className="bg-[#0a0a0a] px-4 py-3 rounded border border-luxury-border text-xs sm:text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 text-white transition-all placeholder-[#444]"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-input-email" className="text-[9px] uppercase font-mono tracking-wider text-[#555]">
                      Email Address *
                    </label>
                    <input
                      id="form-input-email"
                      type="email"
                      placeholder=""
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={isSubmitting}
                      className="bg-[#0a0a0a] px-4 py-3 rounded border border-luxury-border text-xs sm:text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 text-white transition-all placeholder-[#444]"
                      required
                    />
                  </div>
                </div>

                {/* Company (Optional) */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-input-company" className="text-[9px] uppercase font-mono tracking-wider text-[#555]">
                    Company / Organization (Optional)
                  </label>
                  <input
                    id="form-input-company"
                    type="text"
                    placeholder=""
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    disabled={isSubmitting}
                    className="bg-[#0a0a0a] px-4 py-3 rounded border border-luxury-border text-xs sm:text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 text-white transition-all placeholder-[#444]"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-input-message" className="text-[9px] uppercase font-mono tracking-wider text-[#555]">
                    Your Message *
                  </label>
                  <textarea
                    id="form-input-message"
                    rows={4}
                    placeholder="Type your message here...."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={isSubmitting}
                    className="bg-[#0a0a0a] px-4 py-3.5 rounded border border-luxury-border text-xs sm:text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 text-white transition-all resize-none mb-2 placeholder-[#444]"
                    required
                  />
                </div>
              </div>

              {/* Form alerts */}
              <AnimatePresence mode="wait">
                {submitStatus === 'detail-error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 p-4 rounded bg-red-950/20 border border-red-900/40 text-rose-300 text-xs sm:text-sm flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Please enter all mandatory fields (Name, Email, Message) correctly.</span>
                  </motion.div>
                )}

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 p-4 rounded bg-gold/5 border border-gold/25 text-gold text-xs sm:text-sm flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Excellent! Your network request has been archived. Dhanya will write back immediately.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold hover:bg-gold/90 text-luxury-black font-semibold text-xs tracking-widest uppercase transition-all duration-200 select-none cursor-pointer"
                id="contact-form-submit-button"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-luxury-black/60" />
                    <span>Transmitting packet...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message Pack</span>
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
