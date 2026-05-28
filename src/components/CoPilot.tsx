import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, AlertCircle, ArrowRight, RefreshCw, Terminal, Check } from 'lucide-react';
import { Message } from '../types';
import { sampleQuestions, personalInfo } from '../data';

// Simple lightweight robust custom renderer to handle basic Markdown format safely in React 19
function renderMarkdown(text: string) {
  if (!text) return null;
  
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed text-[#bbb] font-sans">
      {lines.map((line, idx) => {
        // Bullet points
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          const content = line.trim().substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-gold mt-1.5 h-1.5 w-1.5 rounded-full bg-gold flex-shrink-0" />
              <span>{parseBoldText(content)}</span>
            </div>
          );
        }
        
        // Numbered lists
        const numMatch = line.trim().match(/^(\d+)\.\s(.*)/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-gold font-mono font-medium text-xs mt-0.5">{numMatch[1]}.</span>
              <span>{parseBoldText(numMatch[2])}</span>
            </div>
          );
        }

        // Section Headers
        if (line.trim().startsWith('###')) {
          return (
            <h5 key={idx} className="text-sm font-semibold text-white mt-3 mb-1 font-sans">
              {parseBoldText(line.trim().substring(3).trim())}
            </h5>
          );
        }
        if (line.trim().startsWith('##')) {
          return (
            <h4 key={idx} className="text-base font-bold text-white mt-4 mb-2 font-sans border-b border-luxury-border pb-1">
              {parseBoldText(line.trim().substring(2).trim())}
            </h4>
          );
        }

        // Standard paragraphs
        if (line.trim() === '') return <div key={idx} className="h-1" />;
        return <p key={idx}>{parseBoldText(line)}</p>;
      })}
    </div>
  );
}

// Utility to replace **text** with bold spans
function parseBoldText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.substring(2, part.length - 2)}
        </strong>
      );
    }
    return part;
  });
}

export default function CoPilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I am Dhanya's interactive AI Co-Pilot, powered by Gemini.

Ask me anything about Dhanya's projects (like **Smart Leave**), technical stacks, databases, or academic timeline! I can even help outline solutions showcasing how Dhanya fits into your team.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [tickerMsg, setTickerMsg] = useState('Analyzing portfolio indexes...');
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const timeout = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeout);
  }, [messages, isTyping]);

  // Loading ticker animation
  useEffect(() => {
    if (!isTyping) return;
    const tickers = [
      'Scanning resume repository...',
      'Mapping technical proficiencies...',
      'Drafting detailed context framework...',
      'Synthesizing accomplishments detail...'
    ];
    let tickerIdx = 0;
    const interval = setInterval(() => {
      tickerIdx = (tickerIdx + 1) % tickers.length;
      setTickerMsg(tickers[tickerIdx]);
    }, 1500);

    return () => clearInterval(interval);
  }, [isTyping]);

  const handleSendMessage = async (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed) return;

    setErrorStatus(null);
    setInputMessage('');

    const newMsg: Message = {
      id: `m-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [...messages, newMsg].map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned error: ${response.status}`);
      }

      const data = await response.json();
      
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: data.text || 'I was unable to search specified attributes at this time.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botResponse]);
    } catch (err: any) {
      console.error(err);
      setErrorStatus("Failed to contact the AI server. Running fallback interface...");
      
      // Fallback Answer Simulation
      setTimeout(() => {
        let answer = "I'm sorry, I'm currently having trouble contacting the core AI twin models.";
        const lower = trimmed.toLowerCase();
        
        if (lower.includes('expert') || lower.includes('skill') || lower.includes('proficiency')) {
          answer = `Dhanya D's technical competencies include:
* **Programming Languages**: Python, HTML, CSS, JavaScript
* **Databases**: MongoDB, PostgreSQL, Database Integration
* **AI/ML Tech**: AI Prompting, UI/UX Designing, AI Web Development
* **Areas of Expertise**: Web developments, Teamwork, Web designs`;
        } else if (lower.includes('leave') || lower.includes('smart')) {
          answer = `The **Smart Leave Full-stack Application** is live at: https://smartleave.vercel.app/
It is designed to automate the college leave management lifecycle, featuring:
- Seamless submission-to-approval workflows
- Clean interactive responsive interfaces
- Secure administrative validation controls`;
        } else if (lower.includes('commerce') || lower.includes('shopping') || lower.includes('solace')) {
          answer = `The **E-Commerce Application** is live at: https://solace-shopping-hub-1.vercel.app/
Key elements built by Dhanya:
- Premium responsive interface using modern web technologies
- Interactive product catalogs and shopping cart
- Multi-tier secure user authentication and order routers`;
        } else if (lower.includes('college') || lower.includes('education') || lower.includes('study')) {
          answer = `Dhanya is currently pursuing a **B.Sc. in Computer Science with Data Analytics** at *Sankara College of Science and Commerce*, Coimbatore. The timeline is July 2024 to April 2027.`;
        } else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone')) {
          answer = `You can contact Dhanya D directly:
- **Email**: dhanyadass025@gmail.com
- **Phone**: +91 9150960105
- **LinkedIn**: https://linkedin.com/in/dhanya-d`;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `fallback-${Date.now()}`,
            role: 'assistant',
            content: answer,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        setErrorStatus(null);
      }, 1500);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputMessage);
    }
  };

  const clearConversation = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: `Conversation reset. Write a custom question or choose one of the quick inquiry cards below to discover Dhanya's background!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <section id="copilot" className="py-24 bg-luxury-black border-t border-luxury-border text-[#e0e0e0] relative">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header Block */}
        <div className="text-center md:text-left mb-16">
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold font-mono mb-3 bg-[#121212] border border-luxury-border px-4 py-1.5 rounded">
            <Bot className="w-3.5 h-3.5 animate-pulse" />
            AI Experience Proxy
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-light text-white tracking-tight" id="copilot-section-title">
            Dhanya's AI Twin &amp; Co-Pilot
          </h2>
          <p className="mt-4 text-[#888] max-w-md font-sans text-sm sm:text-base leading-relaxed">
            Ask professional questions about database models, AI workflows, or contact pipelines. Witness live full-stack Gemini capabilities in real-time.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Preset Questions Panel: Left */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-luxury-gray-dark border border-luxury-border rounded-lg relative overflow-hidden">
              <h3 className="text-[10px] font-mono text-[#555] tracking-widest mb-4 uppercase">
                // QUICK INTEREST POINTS
              </h3>
              <div className="space-y-3">
                {sampleQuestions.map((q, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => handleSendMessage(q)}
                    disabled={isTyping}
                    className="w-full text-left p-3 text-xs rounded border border-luxury-border bg-[#0a0a0a] hover:border-gold/30 hover:text-white text-[#bbb] transition-all font-sans flex items-start justify-between group active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    id={`quick-ask-button-${qIdx}`}
                  >
                    <span>{q}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#555] group-hover:text-gold transition-colors mt-0.5 flex-shrink-0 ml-1.5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Stats Column Info */}
            <div className="p-6 text-[10px] font-mono bg-luxury-gray-dark/40 border border-luxury-border rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-[#555]">ENGINE:</span>
                <span className="text-[#aaa]">gemini-3.5-flash</span>
              </div>
              <div className="flex justify-between border-t border-luxury-border/60 pt-2">
                <span className="text-[#555]">CAPABILITY:</span>
                <span className="text-[#aaa]">Full-Stack LLM Proxy</span>
              </div>
              <div className="flex justify-between border-t border-luxury-border/60 pt-2">
                <span className="text-[#555]">AI TWIN:</span>
                <span className="text-gold uppercase">Active / Online</span>
              </div>
            </div>
          </div>

          {/* Interactive Chat Window: Right */}
          <div className="lg:col-span-8">
            <div className="relative border border-luxury-border bg-[#0e0e0e] rounded-lg shadow-2xl flex flex-col h-[520px] overflow-hidden">
              
              {/* Chat Terminal Header */}
              <div className="px-6 py-4 border-b border-luxury-border bg-luxury-gray-dark flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  <span className="text-[10px] font-mono text-[#666]">assistant@dhanya-twin.co</span>
                </div>
                
                <button
                  onClick={clearConversation}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono text-[#555] hover:text-white transition-colors bg-[#0a0a0a] border border-luxury-border rounded"
                  title="Reset conversation flow"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>RESET</span>
                </button>
              </div>

              {/* Chat Content Panel */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scrollbar-thin">
                <AnimatePresence initial={false}>
                  {messages.map((m) => {
                    const isBot = m.role === 'assistant';
                    return (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`flex items-start gap-4 ${!isBot ? 'flex-row-reverse' : ''}`}
                      >
                        {/* Avatar Node */}
                        <div className={`w-8 h-8 rounded flex items-center justify-center border shrink-0 bg-luxury-black border-luxury-border text-[#888] ${
                          isBot ? 'text-gold border-gold/25 bg-gold/5' : ''
                        }`}>
                          {isBot ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                        </div>

                        {/* Content text block */}
                        <div className={`max-w-[82%] px-4 py-3.5 rounded-lg ${
                          isBot 
                            ? 'bg-luxury-gray-dark border border-luxury-border text-[#bbb]' 
                            : 'bg-luxury-black border border-gold/20 text-[#eee]'
                        }`}>
                          <div className="flex items-center justify-between mb-1.5 text-[9px] font-mono text-[#555]">
                            <span>{isBot ? 'CO-PILOT // ASSISTANT' : 'RECRUITER'}</span>
                            <span>{m.timestamp}</span>
                          </div>
                          {isBot ? renderMarkdown(m.content) : <p className="text-sm font-sans">{m.content}</p>}
                        </div>
                      </motion.div>
                    );
                  })}
                  
                  {/* Streaming / Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-8 h-8 rounded border border-luxury-border bg-luxury-black text-gold/85 flex items-center justify-center shrink-0 select-none">
                        <Terminal className="w-3.5 h-3.5 animate-spin" />
                      </div>
                      <div className="max-w-[80%] px-4 py-3 bg-luxury-gray-dark border border-luxury-border rounded space-y-1.5">
                        <div className="flex gap-1 items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce delay-100" />
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce delay-200" />
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce delay-300" />
                        </div>
                        <span className="text-[9px] font-mono text-[#555] block uppercase tracking-wider">
                          {tickerMsg}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div ref={chatEndRef} />
              </div>

              {/* Error strip */}
              {errorStatus && (
                <div className="px-6 py-2 bg-[#1c140d] text-gold/80 border-t border-b border-gold/10 text-[11px] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-gold" />
                  <span>{errorStatus}</span>
                </div>
              )}

              {/* Chat Input panel */}
              <div className="p-4 border-t border-luxury-border bg-[#0a0a0a] flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Ask about Dhanya's skillset, databases, or workflow accomplishments..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={isTyping}
                  className="flex-1 bg-luxury-gray-dark px-4 py-3.5 border border-luxury-border focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/30 text-xs sm:text-sm text-white placeholder-slate-600 font-sans tracking-wide rounded-md disabled:opacity-60"
                  id="chat-input-message-box"
                />
                <button
                  onClick={() => handleSendMessage(inputMessage)}
                  disabled={isTyping || !inputMessage.trim()}
                  className="w-12 h-12 bg-gold hover:bg-gold/90 text-luxury-black rounded flex items-center justify-center font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-40 disabled:pointer-events-none"
                  id="chat-submit-message-button"
                  title="Submit messages to server"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

