import { motion } from 'framer-motion';
import type { BuilderData } from '../../types';
import { ASSETS } from '../../lib/assets';

interface BuilderCardPreviewProps {
  data: BuilderData;
  generatedImageUrl?: string | null;
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export default function BuilderCardPreview({ data, generatedImageUrl }: BuilderCardPreviewProps) {
  // If we have a generated image, show it directly
  if (generatedImageUrl) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative"
      >
        <img
          src={generatedImageUrl}
          alt={`${data.fullName || 'Builder'} ID Card`}
          className="w-full rounded-xl shadow-2xl"
        />
      </motion.div>
    );
  }

  const builderId = `HHG26-${String(hashCode(data.fullName || 'BUILDER') % 10000).padStart(4, '0')}`;

  // Live preview — uses the template image as background, overlays user data
  return (
    <div className="relative">
      <div
        className="relative overflow-hidden rounded-xl shadow-2xl"
        style={{ aspectRatio: '1/1' }}
      >
        {/* Template image as full background */}
        <img
          src={ASSETS.cardTemplate}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Content overlay — positioned to match template layout */}
        <div className="relative z-10 h-full flex flex-col">

          {/* Photo circle — positioned at ~37% from top, centered */}
          <div
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
            style={{ top: '20%', width: '46%', height: '0', paddingBottom: '46%' }}
          >
            <div className="absolute inset-0 rounded-full overflow-hidden">
              {data.photo ? (
                <img src={data.photo} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  {/* transparent so template circle shows */}
                </div>
              )}
            </div>
          </div>

          {/* Name — positioned at ~59% from top */}
          <div
            className="absolute inset-x-0 text-center"
            style={{ top: '59%' }}
          >
            <h3
              className="font-display text-[clamp(1rem,4vw,1.6rem)] text-[#F7F7F0] tracking-wider leading-none italic"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}
            >
              {(data.fullName || 'YOUR NAME').toUpperCase()}
            </h3>
          </div>

          {/* Stack / Role / Team pill — positioned at ~67% */}
          <div
            className="absolute inset-x-0 flex justify-center"
            style={{ top: '66%' }}
          >
            <div className="inline-flex px-3 py-1 rounded border border-hh-yellow">
              <span className="text-[clamp(0.4rem,1.5vw,0.6rem)] font-display text-hh-yellow tracking-wider">
                {[data.stackRole, data.teamCompany].filter(Boolean).join(' • ').toUpperCase() || 'YOUR STACK • YOUR ROLE • YOUR TEAM'}
              </span>
            </div>
          </div>

          {/* Builder Class — positioned at ~75% */}
          <div
            className="absolute inset-x-0 text-center"
            style={{ top: '73%' }}
          >
            <div className="text-[clamp(0.35rem,1vw,0.45rem)] font-mono text-hh-muted tracking-[0.2em] mb-0.5">
              BUILDER CLASS
            </div>
            <div
              className="font-display text-[clamp(0.7rem,2.8vw,1.2rem)] text-hh-yellow italic tracking-wider"
              style={{ textShadow: '0 0 10px #DFFF0030' }}
            >
              ⚡ {(data.builderClass || 'AUTONOMOUS ARCHITECT').toUpperCase()} ⚡
            </div>
          </div>

          {/* Builder ID — footer area at ~93% */}
          <div
            className="absolute inset-x-0 text-center"
            style={{ top: '92.5%' }}
          >
            <span className="text-[clamp(0.3rem,0.9vw,0.45rem)] font-mono text-hh-muted">
              BUILDER ID • {builderId}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
