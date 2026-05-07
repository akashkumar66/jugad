import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [];

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase().replace(/ /g, '-'))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
        padding: '0.875rem 1.5rem',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <img src="/oxxy_logo.png" alt="Oxxy Logo" style={{ height: '32px', width: 'auto' }} />
        </div>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <button
              key={l}
              onClick={() => scrollTo(l)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'Inter', fontWeight: 600, color: '#374151',
                fontSize: '0.9rem', transition: 'color 0.2s'
              }}
              onMouseEnter={e => e.target.style.color = '#22c55e'}
              onMouseLeave={e => e.target.style.color = '#374151'}
            >
              {l}
            </button>
          ))}
          <button
            className="btn-primary"
            onClick={() => scrollTo('pricing')}
            style={{ fontSize: '0.875rem', padding: '0.6rem 1.4rem' }}
          >
            Unlock Savings
          </button>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
          className="mobile-menu-btn"
          id="mobile-menu-btn"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: '#fff', borderTop: '1px solid #f0fdf4',
              padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem'
            }}
          >
            {links.map(l => (
              <button key={l} onClick={() => scrollTo(l)}
                style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'Inter', fontWeight: 600, color: '#374151', fontSize: '1rem' }}>
                {l}
              </button>
            ))}
            <button className="btn-primary" onClick={() => scrollTo('pricing')}>Unlock Savings</button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          #mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
