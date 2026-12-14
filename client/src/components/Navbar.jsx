import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us/' },
  { label: 'Insights', to: '/insights/' },
  { label: 'Internship', to: '/internship/' },
  { label: 'Contact Us', to: '/contact-us/' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isHeroOverlay = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        data-cursor-theme={isHeroOverlay ? 'dark' : 'light'}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHeroOverlay
            ? 'bg-[#0B1F42]/75 backdrop-blur-md text-white border-b border-white/15'
            : 'bg-white/95 backdrop-blur-md text-[#0B1F42] border-b border-[#0B1F42]/12 shadow-[0_4px_24px_-8px_rgba(11,31,66,0.12)]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-10">
          {/* Firm Brand + Uploaded Arastu Logo */}
          <Link to="/" className="group flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white p-0.5 ring-1 ring-[#0B1F42]/20 shadow-sm overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/images/arastu-circle-mark.png"
                alt="Ravindra Vikram Law Associates Emblem"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-tight leading-tight truncate">
                Ravindra Vikram Law Associates
              </span>
              <span
                className={`mt-0.5 text-[10px] sm:text-[11px] font-medium tracking-[0.04em] transition-colors truncate ${
                  isHeroOverlay ? 'text-[#F2B029]' : 'text-[#0369A1]'
                }`}
              >
                A Delhi based full service Law Firm
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] rounded-sm transition-all duration-200 ${
                    isActive
                      ? isHeroOverlay
                        ? 'text-[#F2B029] bg-white/10'
                        : 'text-[#0B1F42] bg-[#EEF2F7]'
                      : isHeroOverlay
                      ? 'text-white/90 hover:text-[#F2B029] hover:bg-white/5'
                      : 'text-[#334155] hover:text-[#0B1F42] hover:bg-[#EEF2F7]/70'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span
                        className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] ${
                          isHeroOverlay ? 'bg-[#F2B029]' : 'bg-[#0284C7]'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions: Consultation CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact-us/"
              data-cursor="magnetic"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-sm transition-all duration-300 ${
                isHeroOverlay
                  ? 'bg-[#F2B029] text-[#0B1F42] hover:bg-white'
                  : 'bg-[#0B1F42] text-white hover:bg-[#0284C7]'
              }`}
            >
              Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 border border-current/25 rounded-sm"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Animated Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            data-cursor-theme="dark"
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B1F42] text-white px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {navLinks.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.3 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 border-b border-white/15 pb-3 font-serif text-2xl sm:text-3xl ${
                        isActive ? 'text-[#F2B029]' : 'text-white'
                      }`
                    }
                  >
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#F2B029]">
                      0{idx + 1}
                    </span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 border-t border-white/15 pt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2B029]">
                New Delhi Chambers
              </p>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001
              </p>
              <Link
                to="/contact-us/"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#F2B029] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] rounded-sm"
              >
                Request Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
