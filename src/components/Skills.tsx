import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data';
import TextScramble from './TextScramble';

function SkillBadge({ label }: { label: string; key?: string }) {
  return (
    <div 
      className="px-4 py-2 border border-cream-text/10 hover:border-cream-text bg-cream-text/5 text-cream-text/70 hover:bg-cream-text hover:text-dark-bg transition-all duration-300 select-none cursor-default rounded-xl font-mono text-[11px] sm:text-xs"
    >
      <TextScramble text={label} triggerOnScroll={false} triggerOnHover={true} />
    </div>
  );
}

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="dark-section py-24 md:py-32 px-6 md:px-12 lg:px-24 border-t border-cream-text/10 relative z-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Sticky branding & description */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
            <span className="font-mono text-cream-text/30 text-xs tracking-widest uppercase block mb-4">/ 03</span>
            <h2 id="skills_title" className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-none mb-6">
              ENGINEER <br /> DESIGNER <br /> CREATOR <span className="text-cream-text/30 font-sans font-light not-italic">/</span>
            </h2>
            <p className="font-sans text-cream-text/50 text-sm leading-relaxed max-w-xs">
              A comprehensive toolset spanning artificial intelligence architectures, speech syntheses, full-stack pipelines, and database systems.
            </p>
          </div>

          {/* Right Column: Skills categories list */}
          <div id="skills_categories" className="lg:col-span-8 space-y-12 lg:pl-8">
            {SKILL_GROUPS.map((group, index) => {
              return (
                <motion.div
                  key={group.category}
                  id={`skills_group_${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-4 pb-8 border-b border-cream-text/10 last:border-b-0 last:pb-0"
                >
                  {/* Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white uppercase">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[9px] text-cream-text/30 uppercase tracking-[0.25em]">
                      CAPABILITY SET 0{index + 1}
                    </span>
                  </div>

                  {/* Badges Container */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {group.items.map((item) => (
                      <SkillBadge 
                        key={item} 
                        label={item} 
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
