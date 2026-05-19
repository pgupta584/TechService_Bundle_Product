import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, Phone, Mail, ChevronRight, MapPin } from 'lucide-react';
import { FaFacebook, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { NAV_LINKS, COMPANY } from '../../lib/constants';
import { cn } from '../../lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHover, setActiveHover] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, [location]);

  const toggleMenu = () => {
    setIsOpen((v) => {
      document.body.style.overflow = !v ? 'hidden' : '';
      return !v;
    });
  };

  return (
    <>
      {/* ── Top Info Bar ── */}
      <div className="hidden md:block bg-primary text-white text-xs">
        <div className="container-max px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
          <div className="flex items-center gap-5 text-white/65">
            <span className="flex items-center gap-1.5">
              <MapPin size={11} className="text-accent shrink-0" />
              {COMPANY.address}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-green-400" />
              </span>
              {COMPANY.businessHours}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 text-white/65 hover:text-accent transition-colors duration-200">
              <Phone size={11} /> {COMPANY.phone}
            </a>
            <span className="text-white/15">|</span>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 text-white/65 hover:text-accent transition-colors duration-200">
              <Mail size={11} /> {COMPANY.email}
            </a>
            <span className="text-white/15">|</span>
            <div className="flex items-center gap-2.5">
              {[FaFacebook, FaLinkedin, FaInstagram, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-accent transition-colors duration-200">
                  <Icon size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Header ── */}
      <header
        className={cn(
          'sticky top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/96 backdrop-blur-2xl shadow-[0_2px_40px_rgba(15,42,74,0.10)]'
            : 'bg-white shadow-sm'
        )}
      >
        {/* Animated gradient top line */}
        <div className="h-[3px] w-full bg-gradient-to-r from-primary via-secondary to-accent relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
          />
        </div>

        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px] md:h-[78px]">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-3 group select-none">
              {/* Icon box */}
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary via-primary-600 to-secondary flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-secondary/30 group-hover:scale-105 transition-all duration-300">
                  <Zap className="w-6 h-6 text-accent fill-accent drop-shadow-sm" />
                </div>
                {/* Live dot */}
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-white flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-white rounded-full" />
                </span>
              </div>
              {/* Text */}
              <div className="flex flex-col gap-0">
                <span className="font-heading font-extrabold text-[17px] leading-[1.2] text-primary tracking-tight group-hover:text-secondary transition-colors duration-300">
                  MM Voltech
                </span>
                <span className="text-[9px] font-bold tracking-[0.22em] text-secondary/80 uppercase leading-tight">
                  Pvt. Ltd.
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onMouseEnter={() => setActiveHover(link.path)}
                    onMouseLeave={() => setActiveHover(null)}
                    className={cn(
                      'relative px-4 py-2.5 text-[13.5px] font-semibold rounded-xl transition-all duration-200',
                      isActive
                        ? 'text-secondary bg-secondary/8'
                        : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                    )}
                  >
                    {link.label}
                    {/* Active/hover pill underline */}
                    <AnimatePresence>
                      {(isActive || activeHover === link.path) && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute bottom-1.5 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-secondary to-accent"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          exit={{ scaleX: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </AnimatePresence>
                  </Link>
                );
              })}
            </nav>

            {/* ── Right: Phone pill + CTA + Hamburger ── */}
            <div className="flex items-center gap-3">
              {/* Phone pill — visible on large screens */}
              <a
                href={`tel:${COMPANY.phone}`}
                className="hidden lg:flex items-center gap-2 bg-secondary/8 hover:bg-secondary/15 text-secondary text-[13px] font-semibold px-4 py-2 rounded-xl transition-all duration-200 border border-secondary/15 hover:border-secondary/30"
              >
                <Phone size={14} />
                {COMPANY.phone}
              </a>

              {/* Get Quote CTA */}
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-1.5 text-[13.5px] font-bold px-5 py-2.5 rounded-xl text-white
                  bg-gradient-to-br from-accent via-accent to-accent-600
                  shadow-md shadow-accent/25 hover:shadow-lg hover:shadow-accent/35
                  hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Get Quote <ChevronRight size={15} strokeWidth={2.5} />
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={toggleMenu}
                aria-label="Toggle menu"
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-surface text-primary hover:bg-secondary hover:text-white hover:border-secondary transition-all duration-200"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isOpen ? 'x' : 'menu'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              className="fixed inset-0 z-40 bg-primary/60 backdrop-blur-md md:hidden"
            />

            <motion.aside
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[82vw] max-w-[320px] bg-white flex flex-col shadow-2xl md:hidden"
            >
              {/* Top stripe */}
              <div className="h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                    <Zap className="w-5 h-5 text-accent fill-accent" />
                  </div>
                  <div>
                    <p className="font-heading font-extrabold text-primary text-[15px] leading-tight">MM Voltech</p>
                    <p className="text-[9px] font-bold tracking-[0.2em] text-secondary/70 uppercase">Pvt. Ltd.</p>
                  </div>
                </div>
                <button onClick={toggleMenu} className="w-8 h-8 rounded-xl bg-surface flex items-center justify-center text-gray-400 hover:text-primary border border-border">
                  <X size={17} />
                </button>
              </div>

              {/* Nav */}
              <nav className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
                {NAV_LINKS.map((link, i) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, type: 'spring', stiffness: 300 }}
                    >
                      <Link
                        to={link.path}
                        className={cn(
                          'flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all',
                          isActive
                            ? 'bg-gradient-to-r from-secondary/10 to-accent/5 text-secondary border border-secondary/15'
                            : 'text-gray-700 hover:bg-surface hover:text-primary'
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronRight size={16} className={cn(isActive ? 'text-secondary' : 'text-gray-300')} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="px-4 pb-8 pt-4 border-t border-border/60 space-y-3">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-accent-600 text-white text-sm font-bold py-3 rounded-xl shadow-lg shadow-accent/25"
                >
                  Get a Free Quote <ChevronRight size={16} />
                </Link>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center justify-center gap-2 border border-border text-gray-600 text-sm font-medium py-2.5 rounded-xl hover:border-secondary hover:text-secondary transition-colors"
                >
                  <Phone size={14} /> {COMPANY.phone}
                </a>
                <div className="flex items-center justify-center gap-3 pt-1">
                  {[FaFacebook, FaLinkedin, FaInstagram, FaYoutube].map((Icon, i) => (
                    <a key={i} href="#" className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-gray-400 hover:text-secondary hover:bg-secondary/10 transition-colors border border-border">
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

