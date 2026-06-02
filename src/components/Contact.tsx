import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Send, ArrowDownToLine, Check, Mail, Phone, Calendar } from 'lucide-react';
import TextScramble from './TextScramble';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all details.");
      return;
    }
    
    setStatus('sending');
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error("Web3Forms API Error:", result);
        alert(result.message || "Failed to send message. Please try again.");
        setStatus('idle');
      }
    } catch (error) {
      console.error("Network or Web3Forms Error:", error);
      alert("An error occurred while sending. Please try again later.");
      setStatus('idle');
    }
  };

  return (
    <div className="relative">
      {/* 1. Contact Form Section (Slides up and overlay) */}
      <section 
        id="contact" 
        className="dark-section py-24 md:py-32 px-6 md:px-12 lg:px-24 rounded-b-[2.5rem] md:rounded-b-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative z-20"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Title */}
          <div id="contact_title_block" className="flex items-baseline space-x-3 mb-16">
            <span className="font-mono text-cream-text/30 text-xs tracking-widest block uppercase">/ 05</span>
            <h2 id="contact_title" className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-none">
              LET'S COLLABORATE <span className="text-cream-text/30 font-sans font-light not-italic">/</span>
            </h2>
          </div>

          <div id="contact_grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Info & Branding */}
            <div className="lg:col-span-5 space-y-8">
              <h3 id="contact_subheading" className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight uppercase leading-[1.1] max-w-sm">
                Have a project or partnership in mind?
              </h3>
              <p id="contact_desc" className="text-cream-text/60 font-sans text-sm sm:text-base leading-relaxed text-justify max-w-md">
                If you are looking to build conversational voice agents, optimize GPU inference pipelines, integrate generative LLM interfaces, or design fully responsive, high-end web platforms, let's talk!
              </p>

              <div id="contact_links" className="space-y-5 pt-4">
                <a
                  id="contact_link_email"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center space-x-4 text-cream-text/60 hover:text-white transition-colors group"
                >
                  <div className="p-3 rounded-full border border-cream-text/10 bg-white/[0.02] group-hover:border-cream-text/40 transition-colors">
                    <Mail className="w-4 h-4 text-cream-text" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cream-text/30 block uppercase tracking-[0.25em]">EMAIL DIRECT</span>
                    <span className="font-sans text-sm sm:text-base">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                <a
                  id="contact_link_phone"
                  href={`tel:${PERSONAL_INFO.phone.replace(/[\s-]/g, '')}`}
                  className="flex items-center space-x-4 text-cream-text/60 hover:text-white transition-colors group"
                >
                  <div className="p-3 rounded-full border border-cream-text/10 bg-white/[0.02] group-hover:border-cream-text/40 transition-colors">
                    <Phone className="w-4 h-4 text-cream-text" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cream-text/30 block uppercase tracking-[0.25em]">CALL MOBILE</span>
                    <span className="font-sans text-sm sm:text-base">{PERSONAL_INFO.phone}</span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 text-cream-text/60">
                  <div className="p-3 rounded-full border border-cream-text/10 bg-white/[0.02]">
                    <Calendar className="w-4 h-4 text-cream-text" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-cream-text/30 block uppercase tracking-[0.25em]">AVAILABILITY</span>
                    <span className="font-sans text-sm sm:text-base">Immediate Placement / Contracts</span>
                  </div>
                </div>
              </div>

              {/* CV Button */}
              <div className="pt-6 mt-8 border-t border-cream-text/10 border-dashed">
                <a
                  id="contact_download_btn"
                  href="/resume.pdf"
                  download="resume.pdf"
                  className="inline-flex items-center space-x-2 bg-cream-text/5 border border-cream-text/15 hover:border-cream-text px-6 py-3 rounded-full text-xs text-cream-text/80 hover:text-white transition-all cursor-pointer font-mono uppercase tracking-widest font-semibold"
                >
                  <ArrowDownToLine className="w-4 h-4 animate-pulse" />
                  <TextScramble text="DOWNLOAD RESUME (PDF)" triggerOnScroll={false} triggerOnHover={true} />
                </a>
              </div>
            </div>

            {/* Right Column: Interaction Form */}
            <div className="lg:col-span-7 bg-white/[0.015] border border-cream-text/10 rounded-[2rem] p-6 sm:p-10 lg:pl-12">
              <h4 className="font-mono text-[9px] text-cream-text/35 uppercase tracking-[0.25em] mb-8">
                SECURE CORRESPONDENCE
              </h4>

              <form id="contact_form" onSubmit={handleSubmit} className="space-y-8">
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-mono text-cream-text/40 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    id="contact_form_name"
                    type="text"
                    required
                    placeholder="E.g. John Doe / Company Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b border-cream-text/15 focus:border-cream-text text-white font-sans placeholder-white/10 py-3 text-sm sm:text-base outline-none transition-colors rounded-none"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-mono text-cream-text/40 uppercase tracking-widest">
                    Your Email
                  </label>
                  <input
                    id="contact_form_email"
                    type="email"
                    required
                    placeholder="E.g. electronic@address.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b border-cream-text/15 focus:border-cream-text text-white font-sans placeholder-white/10 py-3 text-sm sm:text-base outline-none transition-colors rounded-none"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-mono text-cream-text/40 uppercase tracking-widest">
                    Project Message
                  </label>
                  <textarea
                    id="contact_form_message"
                    required
                    rows={4}
                    placeholder="Describe your project timeline, role details, or partnership..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-cream-text/15 focus:border-cream-text text-white font-sans placeholder-white/10 py-3 text-sm sm:text-base outline-none transition-colors resize-none rounded-none"
                  />
                </div>

                <button
                  id="contact_form_submit"
                  type="submit"
                  disabled={status !== 'idle'}
                  className="w-full bg-cream-bg text-charcoal-text font-bold text-xs tracking-wider py-4.5 rounded-full hover:bg-white cursor-pointer transition-all disabled:opacity-50 flex items-center justify-center space-x-2 uppercase shadow-xl hover:scale-[1.01]"
                >
                  {status === 'idle' && (
                    <>
                      <TextScramble text="SUBMIT CORRESPONDENCE" triggerOnScroll={false} triggerOnHover={true} />
                      <Send className="w-3.5 h-3.5 ml-1" />
                    </>
                  )}
                  {status === 'sending' && (
                    <span className="font-mono text-xs animate-pulse tracking-widest">TRANSMITTING...</span>
                  )}
                  {status === 'success' && (
                    <>
                      <span>TRANSMISSION COMPLETE</span>
                      <Check className="w-4 h-4 text-emerald-600" />
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <motion.div
                    id="form_success_alert"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-emerald-400 text-xs font-mono"
                  >
                    Your message has been transmitted successfully! Thank you.
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Revealed Footer (Sticky background revealed as user scrolls past Contact card) */}
      <footer 
        id="portfolio_footer" 
        className="sticky bottom-0 left-0 w-full min-h-[50vh] md:min-h-[45vh] lg:min-h-[50vh] z-[12] bg-cream-bg text-charcoal-text py-16 px-6 md:px-12 lg:px-24 flex flex-col justify-between"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start gap-12 mt-4">
          {/* Section links */}
          <div className="flex flex-col space-y-3 font-display font-black text-xl sm:text-2xl uppercase">
            <a href="#hero" className="hover:text-charcoal-text/60 transition-colors">/ Home</a>
            <a href="#services" className="hover:text-charcoal-text/60 transition-colors">/ Services</a>
            <a href="#works" className="hover:text-charcoal-text/60 transition-colors">/ Works</a>
            <a href="#skills" className="hover:text-charcoal-text/60 transition-colors">/ Skills</a>
            <a href="#contact" className="hover:text-charcoal-text/60 transition-colors">/ Contact</a>
          </div>

          {/* Social connections */}
          <div className="flex flex-col space-y-4">
            <span className="font-mono text-[9px] text-charcoal-text/40 tracking-[0.25em] uppercase">CONNECT /</span>
            <div className="flex flex-col space-y-2 font-mono text-xs font-semibold">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-charcoal-text/50 transition-colors uppercase">
                GITHUB ↗
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-charcoal-text/50 transition-colors uppercase">
                LINKEDIN ↗
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-charcoal-text/50 transition-colors uppercase">
                EMAIL ↗
              </a>
            </div>
          </div>

          {/* Phone call & Loc */}
          <div className="flex flex-col space-y-4 max-w-xs">
            <span className="font-mono text-[9px] text-charcoal-text/40 tracking-[0.25em] uppercase">LOCATED IN /</span>
            <div className="font-sans text-sm text-charcoal-text/75 leading-relaxed">
              Kerala, India. Open for remote contracts and physical relocations worldwide.
            </div>
          </div>
        </div>

        {/* Bottom Massive Signature brand and copyrights */}
        <div className="max-w-7xl mx-auto w-full border-t border-charcoal-text/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-mono text-[10px] text-charcoal-text/40 tracking-widest uppercase">
            © 2026 — Y S ABDUL FAHIME. ALL RIGHTS RESERVED.
          </div>
          {/* Giant decorative signature logo */}
          <div className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter text-charcoal-text/10 uppercase select-none pointer-events-none">
            FAHIME
          </div>
        </div>
      </footer>
    </div>
  );
}
