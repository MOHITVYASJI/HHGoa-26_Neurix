import { useParams, Link } from 'react-router-dom';
import { Download, ArrowLeft } from 'lucide-react';
import { shareToX } from '../../lib/sharing/shareToX';
import { EVENT } from '../../lib/constants';

export default function Share() {
  const { id } = useParams<{ id: string }>();

  // In a real deployment with Supabase, we would fetch the card data here.
  // For now, show a placeholder share page.

  return (
    <div className="min-h-screen bg-hh-black flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-baseline justify-center gap-1 mb-2">
            <span className="font-display text-2xl text-white tracking-wider">HACKER HOUSE</span>
            <span className="text-2xl font-bold italic text-hh-pink" style={{ fontFamily: 'Georgia, serif' }}>Goa</span>
          </div>
          <div className="font-display text-lg text-hh-yellow">{EVENT.year}</div>
        </div>

        {/* Card placeholder */}
        <div className="card-glow p-8 text-center">
          <div className="text-4xl mb-4">🎫</div>
          <h2 className="font-display text-xl text-white tracking-wider mb-2">BUILDER ID</h2>
          <p className="text-xs font-mono text-hh-muted mb-4">
            {id ? `ID: ${id}` : 'No ID specified'}
          </p>
          <p className="text-sm text-hh-muted-light font-body">
            This Builder ID was created with the Hacker House Goa 2026 Builder ID Generator.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-hh-card-border text-hh-muted-light text-xs font-display tracking-wider hover:border-hh-yellow/30 hover:text-white transition-all"
          >
            <ArrowLeft size={14} />
            CREATE YOURS
          </Link>
          <button
            onClick={() => shareToX()}
            className="flex-1 btn-pink text-xs py-3"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            SHARE TO X
          </button>
        </div>

        {/* Download */}
        <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-hh-card-border text-hh-muted-light text-xs font-display tracking-wider hover:border-hh-yellow/30 hover:text-white transition-all">
          <Download size={14} />
          DOWNLOAD PNG
        </button>

        <p className="text-[10px] font-mono text-hh-muted">
          {EVENT.location.toUpperCase()} • {EVENT.dates} • <span className="text-hh-yellow">{EVENT.hashtag}</span>
        </p>
      </div>
    </div>
  );
}
