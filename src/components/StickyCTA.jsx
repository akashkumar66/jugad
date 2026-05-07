import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';

const StickyCTA = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 400 && !dismissed) setVisible(true);
      else if (window.scrollY <= 400) setVisible(false);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="sticky-cta"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
            <div style={{
              width: 40, height: 40, background: '#22c55e', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: 'pulse 2s ease-in-out infinite',
              flexShrink: 0
            }}>
              <span style={{ fontSize: '1.1rem' }}>💰</span>
            </div>
            <div>
              <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', fontSize: '0.95rem', lineHeight: 1.2 }}>
                Don't wait for a medical emergency to realise this.
              </p>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
                Save up to 40% on every cancer treatment bill
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <a
              href="https://www.oxxy.in/cancer/healthplan.php?plan_name=cancer_care"
              target="_blank"
              rel="noreferrer"
              id="sticky-cta-btn"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                style={{
                  background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                  color: '#fff', fontFamily: 'Poppins', fontWeight: 700,
                  fontSize: '0.9rem', padding: '0.7rem 1.4rem',
                  borderRadius: '999px', border: 'none', cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(34,197,94,0.35)',
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  whiteSpace: 'nowrap'
                }}
              >
                Get Insider Access <ArrowRight size={16} />
              </motion.button>
            </a>

            <button
              onClick={() => { setDismissed(true); setVisible(false); }}
              id="sticky-cta-close"
              style={{
                background: 'rgba(255,255,255,0.1)', border: 'none',
                width: 32, height: 32, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
                flexShrink: 0
              }}
            >
              <X size={16} />
            </button>
          </div>

          <style>{`
            @keyframes pulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.1); }
            }
            @media (max-width: 640px) {
              .sticky-cta { flex-direction: column; align-items: stretch; gap: 0.75rem; }
              .sticky-cta > div:last-child { justify-content: space-between; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyCTA;
