import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Plus, Minus, Github } from 'lucide-react';
import TextScramble from './TextScramble';

export default function Works() {
  const [expandedId, setExpandedId] = useState<string | null>("01"); // First project open by default
  const headerRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -35% 0px', // Active triggers within the middle 30% of the viewport
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('data-project-id');
          if (id) {
            setExpandedId(id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe each project header item
    Object.values(headerRefs.current).forEach((el) => {
      if (el) observer.observe(el as HTMLDivElement);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section 
      id="works" 
      className="dark-section py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-cream-text/10 relative z-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Sticky Section Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <div id="works_title_block" className="flex items-baseline space-x-3 mb-6">
              <h2 id="works_title" className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-none">
                SELECTED <br /> WORKS <span className="text-cream-text/30 font-sans font-light not-italic">/</span>
              </h2>
            </div>
            <p className="font-sans text-cream-text/50 text-sm leading-relaxed max-w-xs mb-8">
              A curated selection of AI models, full-stack voice assistants, and medical image processing engines.
            </p>
            {/* Massive visual index overlay */}
            <div className="hidden lg:block font-display text-[150px] font-black text-white/5 leading-none select-none mt-12">
              PROJ
            </div>
          </div>

          {/* Right Column: Scrollable Projects (Scroll-Activated Accordions) */}
          <div className="lg:col-span-8 space-y-10">
            {PROJECTS.map((proj) => {
              const isExpanded = expandedId === proj.id;
              return (
                <div
                  key={proj.id}
                  id={`work_item_${proj.id}`}
                  className="group border-b border-cream-text/10 pb-8 transition-all [content-visibility:auto]"
                >
                  {/* Info Header Row */}
                  <div 
                    ref={(el) => {
                      headerRefs.current[proj.id] = el;
                    }}
                    data-project-id={proj.id}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <h3 
                        onClick={() => toggleExpand(proj.id)}
                        className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight uppercase hover:text-cream-text cursor-pointer transition-colors"
                      >
                        <TextScramble text={proj.title} triggerOnScroll={true} triggerOnHover={true} />
                      </h3>
                      <div className="flex items-center flex-wrap gap-2.5 font-mono text-xs text-cream-text/50">
                        <span className="text-cream-text/75 uppercase tracking-wider">{proj.subtext}</span>
                        <span>•</span>
                        <span className="uppercase">{proj.category}</span>
                        <span>•</span>
                        <span className="text-cream-text/70">{proj.year}</span>
                      </div>
                    </div>

                    {/* Expand Trigger Icon */}
                    <button
                      onClick={() => toggleExpand(proj.id)}
                      className="p-3.5 rounded-full border border-cream-text/10 hover:border-cream-text bg-cream-text/5 hover:bg-cream-text hover:text-dark-bg text-cream-text transition-all self-end sm:self-center cursor-pointer shadow-lg"
                      aria-label="Expand project details"
                    >
                      {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Expanded Content Drawer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={`work_expand_content_${proj.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-8 mt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-12 gap-8">
                          
                          {/* Narrative points */}
                          <div className="md:col-span-8 space-y-4">
                            <h4 className="font-mono text-[9px] text-cream-text/30 uppercase tracking-[0.25em]">
                              CORE PIPELINE & IMPLEMENTATION
                            </h4>
                            <ul className="space-y-4">
                              {proj.description.map((desc, i) => (
                                <li key={i} className="text-cream-text/70 font-sans text-sm sm:text-base leading-relaxed flex items-start space-x-3 text-justify">
                                  <span className="text-cream-text/30 font-mono text-xs mt-1.5">/</span>
                                  <span>{desc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technical summary & actions panel */}
                          <div className="md:col-span-4 p-6 rounded-2xl border border-cream-text/10 bg-white/[0.015] flex flex-col justify-between space-y-6 h-fit">
                            <div className="space-y-4">
                              <h4 className="font-mono text-[9px] text-cream-text/30 uppercase tracking-[0.25em]">
                                STACK ARCHITECTURE
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {proj.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="font-mono text-[10px] text-cream-text/60 bg-cream-text/5 border border-cream-text/10 px-2.5 py-1 rounded-md"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {proj.githubUrl && (
                              <div className="pt-4 border-t border-white/5">
                                <a
                                  href={proj.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="w-full flex justify-center items-center space-x-2 font-mono text-[10px] px-4 py-3 rounded-full border border-cream-text/15 hover:border-cream-text text-cream-text/50 hover:text-white hover:bg-cream-text/5 transition-all text-center uppercase tracking-widest font-semibold"
                                >
                                  <Github className="w-3.5 h-3.5" />
                                  <span>GITHUB SOURCE</span>
                                </a>
                              </div>
                            )}
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
