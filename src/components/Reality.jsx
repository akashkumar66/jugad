import React from 'react';
import { motion } from 'framer-motion';
import { UserX, UserCheck, ArrowRight } from 'lucide-react';

const Reality = () => {
  return (
    <section className="section-pad bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>The Harsh Reality</div>
          <h2 className="section-title">India Has <span className="gradient-text">2 Types</span> of Patients</h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 560, margin: '0 auto', fontSize: '1.05rem' }}>
            The difference isn't money. It's <strong>who you know.</strong> Until now.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '2rem', alignItems: 'center' }}>
          {/* Without */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{
              background: 'linear-gradient(135deg,#fff5f5,#fee2e2)',
              border: '2px solid #fecaca', borderRadius: '1.5rem', padding: '2rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ background: '#fee2e2', borderRadius: '50%', padding: '0.75rem' }}>
                <UserX size={28} color="#ef4444" />
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#ef4444', fontSize: '1.2rem' }}>
                Without Connections
              </h3>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {[
                'Pays full ₹5 lakh+ hospital bill',
                'No discounts on chemo or radiology',
                'Sells assets to afford treatment',
                'Insurance rejects cancer claims',
                'Waits months for appointments',
                'Financial ruin on top of health crisis',
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.92rem', color: '#7f1d1d' }}>
                  <span style={{ color: '#ef4444', flexShrink: 0, marginTop: 2 }}>✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* VS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
            }}
          >
            <div style={{
              width: 56, height: 56, background: '#111827', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
            }}>
              <ArrowRight size={24} color="#22c55e" />
            </div>
            <p style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: '0.75rem', color: '#9ca3af', letterSpacing: '0.12em' }}>VS</p>
          </motion.div>

          {/* With */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{
              background: 'linear-gradient(135deg,#f0fdf4,#dcfce7)',
              border: '2px solid #86efac', borderRadius: '1.5rem', padding: '2rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ background: '#dcfce7', borderRadius: '50%', padding: '0.75rem' }}>
                <UserCheck size={28} color="#22c55e" />
              </div>
              <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#16a34a', fontSize: '1.2rem' }}>
                With Oxxy
              </h3>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {[
                'Pays just ₹2.1 lakh — 58% less',
                'Up to 40% off chemo & radiology',
                'No medical test to join',
                'Works from Day 1, all cancers',
                'Priority appointments at top hospitals',
                'Focus on recovery, not bills',
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.92rem', color: '#14532d' }}>
                  <span style={{ color: '#22c55e', flexShrink: 0, marginTop: 2 }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom hook */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          style={{
            marginTop: '3rem', textAlign: 'center',
            background: 'linear-gradient(135deg,#0f172a,#1e3a5f)',
            borderRadius: '1.5rem', padding: '2rem'
          }}
        >
          <p style={{
            fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.3rem',
            color: '#fff', marginBottom: '0.5rem'
          }}>
            "Jugaad for everyone — powered by real healthcare savings."
          </p>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem' }}>
            This isn't a hack. This is what insiders have always had. Now it's yours.
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
          .container > div:nth-child(2) > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Reality;
