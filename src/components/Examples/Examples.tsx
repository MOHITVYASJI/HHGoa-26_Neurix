import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { EXAMPLE_BUILDERS, EVENT } from '../../lib/constants';

// Neon accent colors per card
const accentColors = [
  { primary: '#DFFF00', glow: '#DFFF0030', bg: '#DFFF0008' },
  { primary: '#FF1678', glow: '#FF167830', bg: '#FF167808' },
  { primary: '#18E8FF', glow: '#18E8FF30', bg: '#18E8FF08' },
  { primary: '#FF8A25', glow: '#FF8A2530', bg: '#FF8A2508' },
  { primary: '#00e87b', glow: '#00e87b30', bg: '#00e87b08' },
];

export default function Examples() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 260;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const displayed = showAll ? [...EXAMPLE_BUILDERS, ...EXAMPLE_BUILDERS] : EXAMPLE_BUILDERS;

  return (
    <section id="examples" className="relative py-12 md:py-20 section-glow-top">
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #020806 0%, #07130F 40%, #0B1F17 60%, #07130F 80%, #020806 100%)'
      }} />

      <div className="section-container relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-section">
            MADE <span className="text-hh-yellow text-glow-yellow">BY</span> BUILDERS
          </h2>
          <p className="text-sm font-body text-hh-muted mt-2">Real IDs. Real vibes. Demo examples.</p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-hh-card border border-hh-card-border flex items-center justify-center text-hh-muted hover:text-hh-yellow hover:border-hh-yellow/30 transition-all shadow-lg"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Cards */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide px-2 py-3 scroll-smooth snap-x"
          >
            {displayed.map((builder, i) => {
              const accent = accentColors[i % accentColors.length];
              return (
                <motion.div
                  key={`${builder.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.06, 0.3) }}
                  className="shrink-0 w-[210px] sm:w-[230px] snap-start"
                >
                  <div
                    className="rounded-xl border overflow-hidden h-full transition-all duration-300 hover:scale-[1.02]"
                    style={{
                      borderColor: accent.primary + '30',
                      background: `linear-gradient(180deg, #020d1a, #0a0d18 40%, #120a18 70%, #020806)`,
                      boxShadow: `0 4px 24px rgba(0,0,0,0.5), 0 0 1px ${accent.primary}20`,
                    }}
                  >
                    {/* Mini card content */}
                    <div className="p-3 h-full flex flex-col">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="text-[7px] font-mono" style={{ color: accent.primary }}>2:47PM</div>
                          <div className="text-[5px] font-mono text-hh-muted">STUDIO</div>
                        </div>
                        <div className="text-center">
                          <div className="font-display text-[8px] text-[#F7F7F0] tracking-wider leading-none">HACKER HOUSE</div>
                          <div className="text-[10px] font-bold italic text-hh-pink leading-none mt-0.5" style={{ fontFamily: 'Georgia, serif' }}>
                            Goa <span className="text-[7px] not-italic" style={{ color: accent.primary }}>2026</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-display text-[8px]" style={{ color: accent.primary }}>247</div>
                        </div>
                      </div>

                      {/* Separator */}
                      <div className="h-px mb-2" style={{ background: `linear-gradient(90deg, transparent, ${accent.primary}20, transparent)` }} />

                      {/* Avatar */}
                      <div className="flex justify-center mb-2">
                        <div className="relative">
                          {/* Ring */}
                          <div
                            className="absolute -inset-1.5 rounded-full border"
                            style={{ borderColor: accent.primary, boxShadow: `0 0 10px ${accent.glow}` }}
                          />
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center text-base font-display"
                            style={{
                              backgroundColor: accent.bg,
                              color: accent.primary,
                              border: `1px solid ${accent.primary}40`,
                            }}
                          >
                            {builder.name.charAt(0)}
                          </div>
                        </div>
                      </div>

                      {/* Name */}
                      <h4 className="font-display text-sm text-[#F7F7F0] text-center tracking-wider leading-none mb-1">
                        {builder.name.toUpperCase()}
                      </h4>

                      {/* Role pill */}
                      <div className="flex justify-center mb-1.5">
                        <div
                          className="px-2 py-0.5 rounded text-[6px] font-mono tracking-wider"
                          style={{ border: `1px solid ${accent.primary}30`, backgroundColor: accent.bg, color: accent.primary }}
                        >
                          {builder.role.toUpperCase()}
                        </div>
                      </div>

                      {/* Builder class */}
                      <div className="text-center mb-2">
                        <div className="text-[5px] font-mono text-hh-muted tracking-[0.15em] mb-0.5">BUILDER CLASS</div>
                        <div className="text-[8px] font-display italic tracking-wider" style={{ color: accent.primary }}>
                          ⚡ {builder.builderClass} ⚡
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-auto pt-1.5">
                        <div className="h-px mb-1.5" style={{ background: `linear-gradient(90deg, transparent, ${accent.primary}15, transparent)` }} />
                        <div className="flex justify-between items-center">
                          <span className="text-[5px] font-mono text-hh-muted">📍 GOA</span>
                          <div className="flex gap-px items-end">
                            {Array.from({ length: 15 }).map((_, j) => (
                              <div
                                key={j}
                                style={{ width: Math.random() > 0.5 ? 1 : 0.5, height: 5 + Math.random() * 3, backgroundColor: `${accent.primary}40` }}
                              />
                            ))}
                          </div>
                          <span className="text-[5px] font-mono text-hh-muted">OCT '26</span>
                        </div>
                        <div className="text-center mt-1">
                          <span className="text-[5px] font-mono text-hh-muted/60">DEMO BUILDER</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-hh-card border border-hh-card-border flex items-center justify-center text-hh-muted hover:text-hh-yellow hover:border-hh-yellow/30 transition-all shadow-lg"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* View more */}
        <div className="text-center mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-secondary text-sm"
          >
            <Eye size={14} />
            {showAll ? 'SHOW LESS' : 'VIEW MORE EXAMPLES'} ⚡
          </button>
        </div>
      </div>
    </section>
  );
}
