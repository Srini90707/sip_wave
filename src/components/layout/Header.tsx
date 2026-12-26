import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { NAV_LINKS } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import sipWaveLogo from '@/assets/sip-wave-logo.webp';

const MOBILE_MENU_ID = 'mobile-navigation';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu on any navigation (incl. browser back/forward).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full glass-strong">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.HOME} className="flex items-center group" aria-label="SIP WAVE home">
          <img
            src={sipWaveLogo}
            alt="SIP WAVE - Nature's Freshness in Every Sip"
            width={600}
            height={136}
            fetchPriority="high"
            className="h-14 sm:h-16 lg:h-14 xl:h-16 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-2" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === ROUTES.HOME}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-[#00B4D8]/15 text-[#0077B6] font-semibold shadow-sm'
                    : 'text-[#03045E]/80 hover:text-[#0077B6] hover:bg-[#00B4D8]/10'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to={ROUTES.CONTACT}
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full bg-aqua-gradient px-5 text-sm font-semibold text-white shadow-md shadow-[#0077B6]/25 hover:opacity-95 transition"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Contact us</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#00B4D8]/15 text-[#03045E]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            id={MOBILE_MENU_ID}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-white/20 bg-white/95 backdrop-blur-xl"
          >
            <nav className="flex flex-col gap-1.5 p-4" aria-label="Mobile navigation">
              <Link
                to={ROUTES.CONTACT}
                onClick={() => setMobileMenuOpen(false)}
                className="mb-2 flex items-center justify-center gap-2 rounded-full bg-aqua-gradient px-5 py-3 text-sm font-semibold text-white shadow-md"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Contact us</span>
              </Link>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === ROUTES.HOME}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-sm font-medium transition',
                      isActive
                        ? 'bg-[#00B4D8]/15 text-[#0077B6] font-semibold'
                        : 'text-[#03045E] hover:bg-[#00B4D8]/10'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
