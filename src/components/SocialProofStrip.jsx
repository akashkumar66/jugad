import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  { text: 'Times of India', emoji: '📰' },
  { text: 'Economic Times', emoji: '📊' },
  { text: 'Firstpost', emoji: '🗞️' },
  { text: 'Mint', emoji: '💹' },
  { text: 'Telecompaper', emoji: '📡' },
  { text: 'One India', emoji: '🇮🇳' },
  { text: '2Cr+ Families', emoji: '👨‍👩‍👧‍👦' },
  { text: '1500+ Cities', emoji: '🏙️' },
  { text: '40% Avg Savings', emoji: '💰' },
];

const SocialProofStrip = () => {
  const doubled = [...logos, ...logos];

  return (
    <section style={{ background: '#0f172a', padding: '1.5rem 0', overflow: 'hidden' }}>
      <div style={{ position: 'relative' }}>
        {/* Fades */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(to right, #0f172a, transparent)', zIndex: 2
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 120,
          background: 'linear-gradient(to left, #0f172a, transparent)', zIndex: 2
        }} />

        <div
          className="animate-ticker"
          style={{ display: 'flex', gap: '3rem', width: 'max-content' }}
        >
          {doubled.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: '1.2rem' }}>{item.emoji}</span>
              <span style={{
                fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.75)', letterSpacing: '0.05em'
              }}>
                {item.text}
              </span>
              <span style={{ color: '#22c55e', fontSize: '1rem', marginLeft: '1rem' }}>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="container" style={{ marginTop: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', textAlign: 'center' }}>
          {[
            { value: '₹2.3L+', label: 'Avg Bill Saved' },
            { value: '2Cr+', label: 'Families Served' },
            { value: '1500+', label: 'Cities Covered' },
            { value: '40%', label: 'Average Discount' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <p style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: '2rem', color: '#22c55e' }}>{s.value}</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .container > div { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
};

export default SocialProofStrip;
