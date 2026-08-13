import { motion } from 'framer-motion';
import type { BuilderData } from '../../types';

interface PfpFramePreviewProps {
  data: BuilderData;
  generatedImageUrl?: string | null;
}

export default function PfpFramePreview({ data, generatedImageUrl }: PfpFramePreviewProps) {
  if (generatedImageUrl) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative flex items-center justify-center"
      >
        <img
          src={generatedImageUrl}
          alt="PFP Frame"
          className="w-full max-w-[320px] rounded-2xl shadow-2xl border border-hh-card-border"
        />
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-hh-yellow/10 via-hh-pink/10 to-hh-cyan/10 blur-xl -z-10" />
      </motion.div>
    );
  }

  // Live preview
  return (
    <div className="relative flex items-center justify-center">
      <div
        className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-hh-card-border"
        style={{ background: 'radial-gradient(circle, #0d1a2e, #0a0e0a)' }}
      >
        {/* Center circle */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Outer glow ring */}
            <div
              className="absolute -inset-4 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #DFFF0020, #FF167820, #18E8FF20, #DFFF0020)',
              }}
            />
            <div
              className="absolute -inset-2 rounded-full border-2 border-hh-yellow"
              style={{ boxShadow: '0 0 20px #DFFF0040' }}
            />

            {/* Photo circle */}
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-hh-darker">
              {data.photo ? (
                <img src={data.photo} alt="PFP preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-3xl text-hh-muted/30">📷</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top text */}
        <div className="absolute top-4 inset-x-0 text-center">
          <div className="text-[8px] font-display tracking-[0.3em] text-white/60">HACKER HOUSE GOA</div>
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-4 inset-x-0 text-center">
          <div className="text-[8px] font-mono tracking-wider text-hh-yellow">2026 · #FRAMEINGOA</div>
        </div>

        {/* Corner emojis */}
        <div className="absolute top-3 left-3 text-sm opacity-40">🌴</div>
        <div className="absolute top-3 right-3 text-sm opacity-40">🌴</div>
        <div className="absolute bottom-3 left-3 text-sm opacity-40">⚡</div>
        <div className="absolute bottom-3 right-3 text-sm opacity-40">🌊</div>
      </div>

      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-hh-yellow/5 via-hh-pink/5 to-hh-cyan/5 blur-xl -z-10" />
    </div>
  );
}
