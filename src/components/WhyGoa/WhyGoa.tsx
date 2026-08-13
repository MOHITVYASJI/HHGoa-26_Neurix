import { motion } from 'framer-motion';
import { Zap, BookOpen, Users, Rocket } from 'lucide-react';
import { ASSETS } from '../../lib/assets';

const features = [
  { icon: Zap, title: 'BUILD', desc: 'Ship real projects' },
  { icon: BookOpen, title: 'LEARN', desc: 'From top mentors' },
  { icon: Users, title: 'CONNECT', desc: 'With amazing builders' },
  { icon: Rocket, title: 'LAUNCH', desc: 'On the world stage' },
];

export default function WhyGoa() {
  return (
    <section id="why-goa" className="relative py-16 md:py-24 overflow-hidden">
      {/* Base background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #020806, #07130F 40%, #020806)'
      }} />

      {/* Campfire artwork as full background — right side, soft blurry edges */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-0 right-0 bottom-0 w-full lg:w-[70%] xl:w-[65%]">
          <img
            src={ASSETS.goa1}
            alt=""
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          {/* Left fade — strong for text readability */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, #020806 0%, #020806ee 18%, #020806bb 32%, #02080660 48%, transparent 68%)'
          }} />
          {/* Top fade */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, #020806cc 0%, #02080650 10%, transparent 28%)'
          }} />
          {/* Bottom fade */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, #020806 0%, #020806cc 10%, #02080660 20%, transparent 38%)'
          }} />
          {/* Right fade */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to left, #020806aa 0%, #02080640 6%, transparent 18%)'
          }} />
        </div>
      </div>

      {/* Decorative palm tree — RIGHT (subtle) */}
      <div className="absolute right-0 top-0 bottom-0 z-[2] pointer-events-none hidden xl:block">
        <img
          src={ASSETS.palmTree}
          alt=""
          className="h-full object-contain object-bottom opacity-8"
          style={{ filter: 'brightness(0.4)' }}
          loading="lazy"
        />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg"
        >
          <h2 className="font-display text-section mb-2" style={{ textShadow: '0 2px 20px #020806' }}>
            WHY <span className="text-hh-yellow text-glow-yellow">HACKER HOUSE GOA</span>?
          </h2>
          <p className="text-hh-muted-light font-body text-sm md:text-base mb-8 leading-relaxed" style={{ textShadow: '0 1px 10px #020806' }}>
            Four days. One rhythm.
            <br />
            Everything intentional.
          </p>

          {/* Feature grid — horizontal row */}
          <div className="grid grid-cols-4 gap-3 md:gap-5">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="w-11 h-11 rounded-xl border border-hh-yellow/20 bg-hh-card/60 backdrop-blur-sm flex items-center justify-center mx-auto mb-2">
                  <feat.icon size={20} className="text-hh-yellow" />
                </div>
                <h4 className="font-display text-xs tracking-[0.1em] text-[#F7F7F0] mb-0.5" style={{ textShadow: '0 1px 8px #020806' }}>{feat.title}</h4>
                <p className="text-[9px] text-hh-muted font-body leading-tight">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
