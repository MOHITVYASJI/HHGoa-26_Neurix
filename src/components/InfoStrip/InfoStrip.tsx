import { EVENT } from '../../lib/constants';

const items = [
  `🌴 ${EVENT.location.toUpperCase()}`,
  `📅 ${EVENT.dates}`,
  `👥 ${EVENT.builderCount} BUILDERS`,
  `🔥 ${EVENT.hashtag}`,
  `✨ ${EVENT.studio.toUpperCase()}`,
  `⚡ LESS NOISE. MORE SIGNAL.`,
  `🏄 BUILD. SHIP. LAUNCH.`,
  `🤖 AI × CRYPTO × BUILDERS`,
];

function MarqueeTrack() {
  return (
    <div className="flex items-center gap-8 shrink-0">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-8 shrink-0">
          <span className="text-[11px] font-mono tracking-wider text-hh-muted-light whitespace-nowrap">{item}</span>
          <span className="text-hh-yellow/20 text-[8px]">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function InfoStrip() {
  return (
    <div className="relative overflow-hidden border-y border-hh-card-border py-3" style={{
      background: 'linear-gradient(90deg, #07130F, #0B1F17, #07130F)'
    }}>
      <div className="animate-marquee flex items-center gap-8" style={{ width: 'max-content' }}>
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}
