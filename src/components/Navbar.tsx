import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { siteConfig } from '../data/site';

interface NavbarProps {
  hasDarkHero?: boolean;
}

export function Navbar({ hasDarkHero = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLightText = hasDarkHero && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          scrolled || !hasDarkHero || mobileOpen
            ? 'border-b border-espresso/10 bg-ivory/95 py-3.5 backdrop-blur-md'
            : 'border-b border-ivory/15 bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          <BrandLogo variant={isLightText ? 'light' : 'dark'} size="sm" />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 font-sans text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isLightText
                      ? isActive
                        ? 'text-ivory'
                        : 'text-cream/80 hover:text-ivory'
                      : isActive
                      ? 'text-espresso font-medium'
                      : 'text-espresso-muted hover:text-espresso'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px transition-transform duration-300 origin-left ${
                        isLightText ? 'bg-gold' : 'bg-espresso'
                      } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button
              to="/booking"
              variant={isLightText ? 'ivory-outline' : 'primary'}
              size="sm"
            >
              Book Now
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[2px] border transition-colors lg:hidden ${
              isLightText
                ? 'border-ivory/35 text-ivory hover:bg-ivory/10'
                : 'border-espresso/20 text-espresso hover:bg-cream'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ivory px-6 pb-10 pt-28 sm:px-10 lg:hidden"
          >
            <nav className="flex flex-col border-t border-espresso/10">
              {[...siteConfig.navLinks, { label: 'FAQ', to: '/faq' }].map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.4 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-espresso/10 py-4 font-serif text-3xl font-light transition-colors ${
                      location.pathname === item.to ? 'text-gold' : 'text-espresso hover:text-gold'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-espresso-muted">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-6">
              <Button to="/booking" variant="primary" size="lg" withArrow className="w-full">
                Book Your Session
              </Button>
              <div className="flex flex-col gap-1 border-t border-espresso/10 pt-5 text-xs text-espresso-muted">
                <p className="uppercase tracking-[0.22em] text-espresso">Daily Sanctuary Hours</p>
                <p>{siteConfig.hours[0].days}: {siteConfig.hours[0].time}</p>
                <p>{siteConfig.hours[1].days}: {siteConfig.hours[1].time}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
