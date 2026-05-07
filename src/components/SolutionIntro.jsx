import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Network } from 'lucide-react';

const SolutionIntro = () => {
  return (
    <section className="section-pad bg-dark">
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {/* Eyebrow */}
          <div className="badge badge-blue" style={{ background: 'rgba(37,99,235,0.2)', color: '#60a5fa', marginBottom: '1.5rem' }}>
            <Zap size={14} />
            The Solution
          </div>

          <h2 className="section-title" style={{ color: '#fff', marginBottom: '1rem', fontSize: 'clamp(1.8rem,5vw,3.25rem)' }}>
            Oxxy =
          </h2>
          <h2 style={{
            fontFamily: 'Poppins', fontWeight: 900,
            fontSize: 'clamp(1.6rem,4vw,2.75rem)',
            background: 'linear-gradient(135deg,#22c55e,#86efac)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', marginBottom: '1.5rem'
          }}>
            Your Healthcare Jugaad™
          </h2>

          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 580, margin: '0 auto 3rem', fontSize: '1.05rem', lineHeight: 1.7 }}>
            We give you what only insiders get — pre-negotiated rates at India's top hospitals,
            diagnostics, medicines, and surgeries. No insurance. No waiting. Just savings.
          </p>

          {/* 3 Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
            {[
              {
                icon: <Network size={32} color="#22c55e" />,
                title: 'Insider Network',
                desc: '10,000+ hospitals, labs & pharmacies with pre-negotiated rates'
              },
              {
                icon: <Shield size={32} color="#22c55e" />,
                title: 'Instant Activation',
                desc: 'Works from day 1. No medical tests. No waiting period. No exclusions.'
              },
              {
                icon: <Zap size={32} color="#22c55e" />,
                title: 'Real Savings',
                desc: 'Up to 40% on chemo, radiology, surgery, medicines & more.'
              },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card"
                style={{ padding: '2rem', textAlign: 'left' }}
              >
                <div style={{
                  width: 60, height: 60, background: 'rgba(34,197,94,0.15)',
                  borderRadius: '1rem', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', marginBottom: '1rem'
                }}>
                  {p.icon}
                </div>
                <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>{p.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.6 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default SolutionIntro;
