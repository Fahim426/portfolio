import { SERVICES } from '../data';
import { BrainCircuit, Cpu, Globe } from 'lucide-react';
import TextScramble from './TextScramble';

const serviceIcons = [
  <BrainCircuit className="w-6 h-6 text-cream-text/60" key="ai" />,
  <Globe className="w-6 h-6 text-cream-text/60" key="fullstack" />,
  <Cpu className="w-6 h-6 text-cream-text/60" key="optimization" />
];

export default function Services() {
  return (
    <section 
      id="services" 
      className="section-overlay dark-section py-24 md:py-32 px-6 md:px-12 lg:px-24 rounded-t-[2.5rem] md:rounded-t-[3.5rem] shadow-[0_-20px_50px_rgba(0,0,0,0.15)] relative z-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Section Header */}
        <div id="services_title_block" className="flex items-baseline space-x-4 mb-16 md:mb-24">
          <span className="font-mono text-cream-text/30 text-xs tracking-widest uppercase">/ 01</span>
          <h2 id="services_title" className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white uppercase leading-none">
            WHAT I DO <span className="text-cream-text/30 font-sans font-light not-italic">/</span>
          </h2>
          <span className="font-mono text-[10px] text-cream-text/50 uppercase tracking-widest px-2 py-0.5 border border-cream-text/10 rounded-full">
            (SERVICES)
          </span>
        </div>

        {/* Services List - Full Width Rows */}
        <div id="services_list" className="border-t border-cream-text/10">
          {SERVICES.map((s, index) => (
            <div
              key={s.id}
              id={`service_card_${s.id}`}
              className="py-12 md:py-16 border-b border-cream-text/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:bg-white/[0.015] px-4 md:px-8 -mx-4 md:-mx-8 transition-colors duration-300 group"
            >
              {/* Left Column: Index & Icon */}
              <div className="lg:col-span-2 flex items-center justify-between lg:justify-start lg:gap-6 font-mono">
                <span className="text-cream-text/30 text-sm group-hover:text-cream-text transition-colors">
                  ({s.id})
                </span>
                <div className="p-3 border border-cream-text/10 rounded-full bg-cream-text/5 group-hover:scale-105 group-hover:border-cream-text/30 transition-all">
                  {serviceIcons[index]}
                </div>
              </div>

              {/* Middle Column: Title & Description */}
              <div className="lg:col-span-6 space-y-4">
                <h3 id={`service_title_${s.id}`} className="font-display text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight uppercase">
                  <TextScramble text={s.title} triggerOnScroll={true} triggerOnHover={true} />
                </h3>
                <p id={`service_desc_${s.id}`} className="font-sans text-cream-text/60 text-sm sm:text-base leading-relaxed text-justify max-w-2xl">
                  {s.description}
                </p>
              </div>

              {/* Right Column: Key Technologies Tag Container */}
              <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end pt-4 lg:pt-0">
                {index === 0 && ["Gemini API", "OpenAI", "Speech Agents", "Whisper AI"].map(tag => (
                  <span key={tag} className="font-mono text-[10px] text-cream-text/50 bg-cream-text/5 border border-cream-text/10 px-3 py-1 rounded-full uppercase">
                    {tag}
                  </span>
                ))}
                {index === 1 && ["React.js", "FastAPI", "SQLite", "WebSockets", "Tailwind"].map(tag => (
                  <span key={tag} className="font-mono text-[10px] text-cream-text/50 bg-cream-text/5 border border-cream-text/10 px-3 py-1 rounded-full uppercase">
                    {tag}
                  </span>
                ))}
                {index === 2 && ["PyTorch", "OpenCV", "Real-ESRGAN", "GPU Acceleration"].map(tag => (
                  <span key={tag} className="font-mono text-[10px] text-cream-text/50 bg-cream-text/5 border border-cream-text/10 px-3 py-1 rounded-full uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
