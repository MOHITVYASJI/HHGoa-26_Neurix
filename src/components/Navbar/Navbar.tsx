import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../lib/constants';
import { shareToX } from '../../lib/sharing/shareToX';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#020806]/90 backdrop-blur-md border-b border-hh-card-border'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 md:h-18">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="flex flex-col leading-none">
            <span className="text-[10px] font-mono text-hh-yellow tracking-wider font-bold">2:47PM</span>
            <span className="text-[7px] font-mono text-hh-muted tracking-[0.2em]">STUDIO</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-display text-xl md:text-2xl text-[#F7F7F0] tracking-wider">HACKER HOUSE</span>
            <span className="text-xl md:text-2xl font-bold italic text-hh-pink" style={{ fontFamily: 'Georgia, serif', textShadow: '0 0 10px #FF167825' }}>Goa</span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="px-3 py-2 text-xs font-mono tracking-wider text-hh-muted-light hover:text-hh-yellow transition-colors duration-200"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Share to X button (desktop) */}
        <button
          onClick={() => shareToX()}
          className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg border border-hh-pink text-hh-pink text-xs font-display tracking-wider hover:bg-hh-pink/10 transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
          SHARE TO X
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-hh-yellow"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 top-16 bg-hh-black/98 backdrop-blur-xl lg:hidden z-40"
          >
            <div className="flex flex-col items-center justify-center h-full gap-6 pb-20">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-display tracking-[0.15em] text-white hover:text-hh-yellow transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => { setIsOpen(false); shareToX(); }}
                className="mt-4 flex items-center gap-3 px-8 py-3 rounded-lg border border-hh-pink text-hh-pink font-display tracking-wider text-lg hover:bg-hh-pink/10 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                SHARE TO X
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
