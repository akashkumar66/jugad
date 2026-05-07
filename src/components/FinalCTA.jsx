import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, AlertTriangle } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section className="section-pad bg-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative orbs */}
      <div style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: 320, height: 320,
        background: 'radial-gradient(circle,rgba(34,197,94,0.2),transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '-80px',
        width: 280, height: 280,
        background: 'radial-gradient(circle,rgba(37,99,235,0.15),transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Warning badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
            color: '#f87171', padding: '0.5rem 1.1rem', borderRadius: '999px',
            fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.82rem',
            marginBottom: '2rem', letterSpacing: '0.05em'
          }}>
            <AlertTriangle size={14} />
            Don't Wait for a Medical Emergency
          </div>

          <h2 style={{
            fontFamily: 'Poppins', fontWeight: 900,
            fontSize: 'clamp(1.8rem,5vw,3.25rem)',
            color: '#fff', lineHeight: 1.2, marginBottom: '1.25rem'
          }}>
            Don't Wait for a Medical Emergency
            <br />
            <span style={{
              background: 'linear-gradient(135deg,#22c55e,#86efac)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
            }}>
              to Realise This.
            </span>
          </h2>

          <p style={{
            color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem',
            maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.7
          }}>
            Every day you delay is a day without insider access. Cancer doesn't wait.
            Your savings shouldn't either.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <a href="https://www.oxxy.in/cancer/healthplan.php?plan_name=cancer_care" target="_blank" rel="noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                id="final-cta-main"
                style={{
                  background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                  color: '#fff', fontFamily: 'Poppins', fontWeight: 800,
                  fontSize: '1.1rem', padding: '1.1rem 2.5rem',
                  borderRadius: '999px', border: 'none', cursor: 'pointer',
                  boxShadow: '0 8px 32px rgba(34,197,94,0.4)',
                  display: 'flex', alignItems: 'center', gap: '0.6rem'
                }}
              >
                Get Insider Access Now <ArrowRight size={20} />
              </motion.button>
            </a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              id="final-cta-secondary"
              style={{
                background: 'rgba(255,255,255,0.08)',
                color: '#fff', fontFamily: 'Poppins', fontWeight: 700,
                fontSize: '1rem', padding: '1.1rem 2rem',
                borderRadius: '999px', border: '2px solid rgba(255,255,255,0.2)',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              See How It Works
            </motion.button>
          </div>

          {/* Reassurance Row */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              '✅ No Medical Test',
              '✅ Works from Day 1',
              '✅ 1500+ Cities',
              '✅ Cancel Anytime',
            ].map((t, i) => (
              <span key={i} style={{
                fontSize: '0.82rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)'
              }}>
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
