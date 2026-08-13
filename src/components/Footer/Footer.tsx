import { EVENT } from '../../lib/constants';
import { ASSETS } from '../../lib/assets';

const socials = [
  {
    label: 'X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-none stroke-current" strokeWidth={1.8}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Discord',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const eventLinks = [
  { label: 'About Hacker House', href: '#why-goa' },
  { label: 'Timeline', href: '#' },
  { label: 'Partners', href: '#' },
  { label: 'Venue', href: '#' },
];

const resourceLinks = [
  { label: 'FAQs', href: '#faqs' },
  { label: 'Guidelines', href: '#' },
  { label: 'Code of Conduct', href: '#' },
  { label: 'Contact', href: '#' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href.startsWith('#') && href.length > 1) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="faqs" className="relative border-t border-hh-card-border">
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #07130F 0%, #020806 100%)'
      }} />

      <div className="section-container relative z-10 py-10 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Branding */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <div className="flex items-baseline gap-1.5 mb-0.5">
                <span className="font-display text-2xl text-[#F7F7F0] tracking-wider">HACKER HOUSE</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold italic text-hh-pink" style={{ fontFamily: 'Georgia, serif', textShadow: '0 0 12px #FF167830' }}>
                  Goa
                </span>
                <span className="font-display text-lg text-hh-yellow">{EVENT.year}</span>
              </div>
            </div>
            <p className="text-xs text-hh-muted font-body leading-relaxed max-w-xs mb-1">
              {EVENT.builderCount} builders. Four days in Goa.
            </p>
            <p className="text-xs text-hh-muted font-body leading-relaxed max-w-xs mb-1">
              Build, ship, and launch.
            </p>
            <p className="text-xs text-hh-yellow font-display tracking-wider mt-2">
              LESS NOISE. MORE SIGNAL.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg border border-hh-card-border bg-hh-card flex items-center justify-center text-hh-muted hover:text-hh-yellow hover:border-hh-yellow/30 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Event links */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.2em] text-hh-muted mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-hh-card-border" />
              EVENT
            </h4>
            <ul className="space-y-2.5">
              {eventLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm font-body text-hh-muted-light hover:text-hh-yellow transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resource links */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.2em] text-hh-muted mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-hh-card-border" />
              RESOURCES
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm font-body text-hh-muted-light hover:text-hh-yellow transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social column */}
          <div>
            <h4 className="font-display text-[10px] tracking-[0.2em] text-hh-muted mb-4 flex items-center gap-2">
              <span className="w-4 h-px bg-hh-card-border" />
              CONNECT
            </h4>
            <ul className="space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="flex items-center gap-2.5 text-sm font-body text-hh-muted-light hover:text-hh-yellow transition-colors"
                  >
                    <span className="w-5 h-5 flex items-center justify-center opacity-60">{s.icon}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-5 border-t border-hh-card-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] font-mono text-hh-muted">
            © {EVENT.year} {EVENT.studio}. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-hh-muted">
            {EVENT.location.toUpperCase()} • {EVENT.dates} • <span className="text-hh-yellow">{EVENT.hashtag}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
