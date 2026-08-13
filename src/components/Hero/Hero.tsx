import { motion } from 'framer-motion';
import { Zap, Camera, Frame, CheckCircle } from 'lucide-react';
import { ASSETS } from '../../lib/assets';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* LAYER 1: Deep atmospheric background */}
      <div className="absolute inset-0 z-0" style={{
        background: 'linear-gradient(180deg, #020806 0%, #07130F 50%, #0B1F17 80%, #040a07 100%)'
      }} />

      {/* LAYER 2: GOA ARTWORK as full background — large, bleeds to edges, soft fade */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {/* Position artwork to the right half, covering more area */}
        <div className="absolute top-0 right-0 bottom-0 w-full lg:w-[75%] xl:w-[70%]">
          <img
            src={ASSETS.hhGoaHero}
            alt=""
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          {/* Heavy soft fading edges — seamless blend into dark bg */}
          {/* Left fade — strong, so text is readable */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, #020806 0%, #020806ee 15%, #020806aa 30%, #02080650 45%, transparent 65%)'
          }} />
          {/* Top fade */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, #020806cc 0%, #02080640 12%, transparent 30%)'
          }} />
          {/* Bottom fade */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, #020806 0%, #020806cc 8%, #02080660 18%, transparent 35%)'
          }} />
          {/* Right fade (subtle) */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to left, #020806aa 0%, #02080640 5%, transparent 15%)'
          }} />
        </div>
      </div>

      {/* LAYER 3: Decorative palm tree — LEFT side */}
      <div className="absolute left-0 bottom-0 z-[2] pointer-events-none hidden lg:block">
        <img
          src={ASSETS.palmTree}
          alt=""
          className="h-[70vh] object-contain object-bottom opacity-20"
          style={{ transform: 'scaleX(-1)', filter: 'brightness(0.6)' }}
          loading="eager"
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020806] to-transparent" />
      </div>

      {/* Content */}
      <div className="section-container relative z-10 py-10 md:py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center min-h-[calc(100vh-4rem)]">
          {/* ===== LEFT: Text Content ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-5 md:space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-hh-card-border-bright bg-hh-card/60 backdrop-blur-sm text-[10px] font-mono text-hh-muted-light tracking-[0.15em]">
                <span className="w-1.5 h-1.5 rounded-full bg-hh-green mr-2 animate-pulse" />
                OFFICIAL SHORTLISTING TOOL • TASK #1
              </span>
            </motion.div>

            {/* Main heading */}
            <h1 className="font-display text-hero">
              <span className="block text-[#F7F7F0]" style={{ textShadow: '0 2px 30px #02080680' }}>BUILD YOUR</span>
              <span className="block text-hh-yellow text-glow-yellow">HH GOA 2026</span>
              <span className="block text-[#F7F7F0]" style={{ textShadow: '0 2px 30px #02080680' }}>BUILDER ID</span>
            </h1>

            {/* Body text */}
            <p className="text-hh-muted-light text-sm md:text-base max-w-md leading-relaxed font-body" style={{ textShadow: '0 1px 10px #020806' }}>
              Upload a photo. Get a branded graphic in seconds.
              <br />
              Post it with <span className="text-hh-yellow font-semibold">#FrameInGoa</span> and get featured!
            </p>

            {/* Feature indicators — horizontal row with icons */}
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {[
                { icon: Camera, bold: 'ONE PHOTO', sub: 'Any device' },
                { icon: Zap, bold: 'ONE FRAME', sub: 'Instant generate' },
                { icon: Frame, bold: 'EVERYTHING', sub: 'In place' },
                { icon: CheckCircle, bold: 'ONE PASS', sub: 'Done!' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 rounded-md border border-hh-yellow/30 bg-hh-yellow/5 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <item.icon size={13} className="text-hh-yellow" />
                  </div>
                  <div className="text-xs font-mono leading-tight">
                    <span className="text-[#F7F7F0] font-bold block" style={{ textShadow: '0 1px 8px #020806' }}>{item.bold}</span>
                    <span className="text-hh-muted text-[10px]">{item.sub}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <button onClick={() => scrollTo('#generator')} className="btn-primary">
                GET STARTED <Zap size={16} />
              </button>
              <button onClick={() => scrollTo('#examples')} className="btn-secondary">
                VIEW EXAMPLES
              </button>
            </motion.div>
          </motion.div>

          {/* ===== RIGHT: Empty — artwork is now the background ===== */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
