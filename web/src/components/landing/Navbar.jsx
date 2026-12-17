import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSmoothScroll } from '../../animations/SmoothScrollProvider';
import { ArrowRightIcon, CloseIcon, ConvergeLogo, MenuIcon } from '../Icons';

const NAV_LINKS = [
  { label: 'Events', href: '#featured-events' },
  { label: 'Categories', href: '#categories' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Organizers', href: '#organizers' },
];

export default function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileOpen(false);
      scrollTo(href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            isScrolled
              ? 'glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'border border-white/10 bg-[#0b0b12]/55 backdrop-blur-md'
          }`}
        >
          <Link to="/" className="flex items-center gap-3 group">
            <ConvergeLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-lg font-bold tracking-tight text-[#f5f3ee]">
              Converge
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium text-[#b8b7c2] transition-colors hover:text-[#f5f3ee]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-[#d6d4de] transition-colors hover:bg-white/5 hover:text-white"
            >
              Sign in
            </Link>
            <a
              href="#featured-events"
              onClick={(e) => handleNavClick(e, '#featured-events')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff5a36] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,90,54,0.3)] transition-all hover:bg-[#ff6d4d] hover:shadow-[0_10px_28px_rgba(255,90,54,0.45)]"
            >
              Explore Events
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 p-2 text-[#f5f3ee] md:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="glass-panel mt-2 rounded-2xl p-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#d6d4de] hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-center text-sm font-medium text-[#f5f3ee]"
                >
                  Sign in
                </Link>
                <a
                  href="#featured-events"
                  onClick={(e) => handleNavClick(e, '#featured-events')}
                  className="rounded-xl bg-[#ff5a36] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Explore Events
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
