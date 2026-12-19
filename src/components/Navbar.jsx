import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { APP_CONFIG, NAV_LINKS } from '../config.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      >
        <div className="container nav__inner">
          <motion.a
            href="#top"
            aria-label="FareTurn home"
            onClick={() => setMenuOpen(false)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <Logo size={34} />
          </motion.a>

          <nav
            className="nav__links"
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                download={item.download}
                className="nav__link"
                onMouseEnter={() => setHoveredHref(item.href)}
                style={{ position: 'relative' }}
              >
                {hoveredHref === item.href && (
                  <motion.span
                    layoutId="navHoverPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 999,
                      background: 'rgba(255, 255, 255, 0.08)',
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <motion.a
              href={APP_CONFIG.apkUrl}
              download={APP_CONFIG.apkFilename}
              className="btn btn-primary btn-sm"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={15} strokeWidth={2.4} />
              Download APK
            </motion.a>
          </div>

          <button
            type="button"
            className="nav__burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 49,
              background: 'rgba(7, 11, 20, 0.96)',
              backdropFilter: 'blur(20px)',
              paddingTop: 96,
              paddingInline: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                download={item.download}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setMenuOpen(false)}
                className="display-font"
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  padding: '14px 4px',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href={APP_CONFIG.apkUrl}
              download={APP_CONFIG.apkFilename}
              className="btn btn-primary btn-lg"
              style={{ marginTop: 24, width: '100%' }}
              onClick={() => setMenuOpen(false)}
            >
              <Download size={18} strokeWidth={2.4} />
              Download Android APK
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
