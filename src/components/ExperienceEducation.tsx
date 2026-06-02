import { motion } from 'motion/react';
import { EXPERIENCES, EDUCATION_LIST, CERTIFICATIONS } from '../data';
import { Calendar, MapPin, Award } from 'lucide-react';
import TextScramble from './TextScramble';

export default function ExperienceEducation() {
  return (
    <section 
      id="experience" 
      className="dark-section py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-cream-text/10 relative z-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Sticky Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <div id="experience_title_block" className="flex items-baseline space-x-3 mb-6">
              <span className="font-mono text-cream-text/30 text-xs tracking-widest uppercase">/ 04</span>
              <h2 id="experience_title" className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-none">
                TIMELINE & <br /> CREDENTIALS <span className="text-cream-text/30 font-sans font-light not-italic">/</span>
              </h2>
            </div>
            <p className="font-sans text-cream-text/50 text-sm leading-relaxed max-w-xs">
              A comprehensive tracking of academic achievements, professional internships, and industry certifications.
            </p>
          </div>

          {/* Right Column: Timelines Grid */}
          <div id="history_grid" className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:pl-8">
            
            {/* Experience Column */}
            <div className="space-y-8">
              <div className="flex items-center space-x-3 pb-4 border-b border-cream-text/10">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-text/55">
                  / PROFESSIONAL EXPERIENCE
                </span>
              </div>

              <div className="space-y-10">
                {EXPERIENCES.map((exp, index) => (
                  <motion.div
                    key={index}
                    id={`experience_item_${index}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5 }}
                    className="group relative pl-6 border-l border-cream-text/10 hover:border-cream-text transition-colors py-1"
                  >
                    {/* Circle timeline point */}
                    <div className="absolute -left-[5px] top-[14px] w-2.5 h-2.5 rounded-full bg-cream-text/25 group-hover:bg-cream-text border-2 border-dark-bg transition-colors" />

                    <div className="flex flex-wrap gap-x-3 gap-y-1 items-center text-cream-text/45 font-mono text-[10px] uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {exp.period}</span>
                      <span className="opacity-30">•</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {exp.location}</span>
                    </div>

                    <h4 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
                      <TextScramble text={exp.role} triggerOnScroll={true} triggerOnHover={true} />
                    </h4>
                    
                    <div className="font-mono text-xs text-cream-text/60 font-medium mt-1 mb-4">
                      {exp.company}
                    </div>

                    <ul className="space-y-3 mt-2">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="text-cream-text/60 font-sans text-xs sm:text-sm leading-relaxed flex items-start space-x-2 text-justify">
                          <span className="text-cream-text/20 mt-1 font-mono">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education & Certs Column */}
            <div className="space-y-12">
              
              {/* Education Block */}
              <div className="space-y-8">
                <div className="flex items-center space-x-3 pb-4 border-b border-cream-text/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-text/55">
                    / ACADEMIC BACKGROUND
                  </span>
                </div>

                <div className="space-y-8">
                  {EDUCATION_LIST.map((edu, index) => (
                    <motion.div
                      key={index}
                      id={`education_item_${index}`}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="pl-6 border-l border-cream-text/10 py-1 relative group hover:border-cream-text transition-colors"
                    >
                      <div className="absolute -left-[5px] top-[14px] w-2.5 h-2.5 rounded-full bg-cream-text/25 group-hover:bg-cream-text border-2 border-dark-bg transition-colors" />

                      <div className="flex items-center space-x-2 text-cream-text/45 font-mono text-[10px] uppercase tracking-wider mb-2">
                        <Calendar className="w-3 h-3" />
                        <span>{edu.period}</span>
                      </div>

                      <h4 className="font-display text-base md:text-lg font-bold text-white tracking-tight uppercase">
                        <TextScramble text={edu.degree} triggerOnScroll={true} triggerOnHover={true} />
                      </h4>

                      <p className="text-cream-text/60 text-xs sm:text-sm mt-1 font-sans">
                        {edu.institution}
                      </p>
                      
                      <span className="font-mono text-[9px] text-cream-text/30 uppercase tracking-[0.2em] mt-2 block">
                        {edu.location}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Certifications Block */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-cream-text/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-text/55">
                    / ACCREDITATIONS
                  </span>
                </div>

                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert, index) => (
                    <motion.div
                      key={index}
                      id={`cert_item_${index}`}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="p-4 rounded-2xl border border-cream-text/10 bg-white/[0.01] flex justify-between items-center group hover:border-cream-text/30 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <h4 className="font-display text-xs sm:text-sm font-bold text-white uppercase tracking-tight">
                          {cert.name}
                        </h4>
                        <p className="font-mono text-[9px] text-cream-text/40 uppercase tracking-wider">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="font-mono text-[9px] text-cream-text/50 whitespace-nowrap bg-cream-text/5 border border-cream-text/10 px-2 py-1 rounded-md uppercase tracking-wider group-hover:bg-cream-text group-hover:text-dark-bg transition-colors">
                        {cert.date}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
