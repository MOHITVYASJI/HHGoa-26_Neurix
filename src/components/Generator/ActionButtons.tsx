import { Download, MoreHorizontal } from 'lucide-react';

interface ActionButtonsProps {
  hasGenerated: boolean;
  onDownload: () => void;
  onShare: () => void;
}

export default function ActionButtons({ hasGenerated, onDownload, onShare }: ActionButtonsProps) {
  if (!hasGenerated) return null;

  return (
    <div className="space-y-3 mt-5">
      <div className="flex gap-2">
        <button
          onClick={onDownload}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-hh-card-border bg-hh-card text-[#F7F7F0] text-xs font-display tracking-wider hover:border-hh-yellow/40 hover:bg-hh-yellow/5 transition-all active:scale-[0.98]"
        >
          <Download size={14} />
          DOWNLOAD PNG
        </button>
        <button
          onClick={onShare}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-hh-pink text-white text-xs font-display tracking-wider shadow-neon-pink hover:shadow-[0_0_30px_#FF167850] transition-all active:scale-[0.98]"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          SHARE TO X
        </button>
        <button
          className="p-3 rounded-xl border border-hh-card-border bg-hh-card text-hh-muted hover:text-[#F7F7F0] hover:border-hh-card-border-bright transition-all"
          aria-label="More options"
        >
          <MoreHorizontal size={14} />
        </button>
      </div>
      <p className="text-center text-[9px] font-mono text-hh-muted">
        Share opens a pre-filled tweet with <span className="text-hh-yellow">#FrameInGoa</span>
      </p>
    </div>
  );
}
