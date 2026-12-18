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
        isScrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            isScrolled
              ? 'border border-zinc-200 bg-white/92 shadow-[0_10px_30px_rgba(9,9,11,0.07)] backdrop-blur-md'
              : 'border border-zinc-200/80 bg-white/80 backdrop-blur-sm'
          }`}
        >
          <Link to="/" className="group flex items-center gap-3">
            <ConvergeLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-[#09090b]">
                Converge
              </span>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-[#0052ff] sm:inline-block" />
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative py-1 text-sm font-medium text-zinc-600 transition-colors hover:text-[#09090b]"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#0052ff] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090b]"
            >
              Sign in
            </Link>
            <a
              href="#featured-events"
              onClick={(e) => handleNavClick(e, '#featured-events')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0052ff] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#0040cc]"
            >
              Explore Events
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-xl border border-zinc-200 p-2 text-[#09090b] md:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-[#09090b]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-zinc-200 pt-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-zinc-200 px-4 py-2.5 text-center text-sm font-medium text-[#09090b]"
                >
                  Sign in
                </Link>
                <a
                  href="#featured-events"
                  onClick={(e) => handleNavClick(e, '#featured-events')}
                  className="rounded-xl bg-[#0052ff] px-4 py-2.5 text-center text-sm font-semibold text-white"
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
