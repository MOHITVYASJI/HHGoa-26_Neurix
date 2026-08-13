import { motion } from 'framer-motion';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useState, useEffect } from 'react';
import { ASSETS } from '../../lib/assets';

const stats = [
  { value: '4', label: 'DAYS', sub: '28-31 OCT 2026', color: '#DFFF00' },
  { value: '247', label: 'BUILDERS', sub: 'IN PERSON', color: '#DFFF00' },
  { value: '∞', label: 'POSSIBILITIES', sub: 'INFINITE IDEAS', color: '#DFFF00' },
  { value: '1', label: 'EXPERIENCE', sub: 'OF A LIFETIME', color: '#DFFF00' },
];

function AnimatedNumber({ target, hasStarted, color }: { target: string; hasStarted: boolean; color: string }) {
  const [display, setDisplay] = useState('0');
  const isNumeric = !isNaN(Number(target));

  useEffect(() => {
    if (!hasStarted) return;
    if (!isNumeric) {
      setDisplay(target);
      return;
    }

    const num = parseInt(target);
    const duration = 1200;
    const steps = 30;
    const increment = num / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), num);
      setDisplay(String(current));
      if (step >= steps) {
        clearInterval(timer);
        setDisplay(target);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, hasStarted, isNumeric]);

  return (
    <span style={{ color, textShadow: `0 0 20px ${color}40, 0 0 50px ${color}15` }}>
      {hasStarted ? display : (isNumeric ? '0' : target)}
    </span>
  );
}

export default function Stats() {
  const { ref, hasIntersected } = useIntersectionObserver();

  return (
    <section className="relative py-10 md:py-14 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #020806, #07130F 50%, #020806)'
      }} />

      {/* Decorative palm tree — LEFT */}
      <div className="absolute left-0 bottom-0 z-[1] pointer-events-none hidden lg:block">
        <img
          src={ASSETS.palmTree}
          alt=""
          className="h-[280px] xl:h-[320px] object-contain object-bottom opacity-20"
          style={{ transform: 'scaleX(-1)', filter: 'brightness(0.6)' }}
          loading="lazy"
        />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#020806] to-transparent" />
      </div>

      {/* Decorative palm tree — RIGHT */}
      <div className="absolute right-0 bottom-0 z-[1] pointer-events-none hidden lg:block">
        <img
          src={ASSETS.palmTree}
          alt=""
          className="h-[260px] xl:h-[300px] object-contain object-bottom opacity-15"
          style={{ filter: 'brightness(0.6)' }}
          loading="lazy"
        />
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#020806] to-transparent" />
      </div>

      <div className="section-container relative z-10" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-hh-card-border bg-hh-card/70 backdrop-blur-sm p-5 md:p-6 text-center transition-all"
              style={{
                boxShadow: '0 4px 24px rgba(0,0,0,0.4), 0 0 1px #14382A',
              }}
            >
              <div className="font-display text-4xl md:text-5xl mb-1.5">
                <AnimatedNumber target={stat.value} hasStarted={hasIntersected} color={stat.color} />
              </div>
              <div className="font-display text-xs tracking-[0.15em] text-[#F7F7F0] mb-1">{stat.label}</div>
              <div className="text-[9px] font-mono text-hh-muted tracking-wider">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
