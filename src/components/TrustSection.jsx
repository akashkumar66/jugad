import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Building2, MapPin, Clock, Award, Users } from 'lucide-react';

const trustItems = [
  { icon: <Building2 size={32} color="#22c55e" />, value: '10,000+', label: 'Network Hospitals' },
  { icon: <MapPin size={32} color="#2563eb" />, value: '1,500+', label: 'Cities Covered' },
  { icon: <Users size={32} color="#22c55e" />, value: '2 Crore+', label: 'Families Served' },
  { icon: <Clock size={32} color="#2563eb" />, value: '24/7', label: 'Support Available' },
  { icon: <Award size={32} color="#22c55e" />, value: '40%', label: 'Average Savings' },
  { icon: <ShieldCheck size={32} color="#2563eb" />, value: '100%', label: 'Legitimate & Legal' },
];

const certBadges = [
  { emoji: '🏥', text: 'ICICI Lombard Tie-up' },
  { emoji: '🤝', text: 'OnePlus Partner' },
  { emoji: '🚖', text: 'Uber Medical Rides' },
  { emoji: '📰', text: 'Featured in TOI, ET, Mint' },
  { emoji: '🏆', text: 'ISO Certified Network' },
];

const TrustSection = () => {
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
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <ShieldCheck size={14} />
            Verified & Trusted
          </div>
          <h2 className="section-title">Why India <span className="gradient-text">Trusts Us</span></h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 520, margin: '0 auto' }}>
            We've been building India's most robust healthcare savings network since 2016.
          </p>
        </motion.div>

        {/* Trust Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '1.25rem', marginBottom: '3rem' }}>
          {trustItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              style={{
                background: '#f9fafb', borderRadius: '1.25rem',
                padding: '1.5rem 1rem', textAlign: 'center',
                border: '1.5px solid #f3f4f6',
                transition: 'all 0.3s'
              }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: '1rem',
                background: i % 2 === 0 ? '#f0fdf4' : '#eff6ff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 0.875rem'
              }}>
                {item.icon}
              </div>
              <p style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: '1.5rem', color: '#111827', lineHeight: 1 }}>
                {item.value}
              </p>
              <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.25rem', fontWeight: 600 }}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Media / Cert Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(135deg,#f0fdf4,#eff6ff)',
            borderRadius: '1.5rem', padding: '1.75rem 2rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-around',
            flexWrap: 'wrap', gap: '1.25rem',
            border: '1.5px solid #bbf7d0'
          }}
        >
          <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#374151', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
            AS SEEN IN & PARTNERED WITH:
          </p>
          {certBadges.map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: '#fff', padding: '0.5rem 1rem', borderRadius: '999px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}>
              <span style={{ fontSize: '1.1rem' }}>{b.emoji}</span>
              <span style={{ fontWeight: 600, fontSize: '0.82rem', color: '#374151' }}>{b.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .container > div:nth-child(2) { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 640px) {
          .container > div:nth-child(2) { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
};

export default TrustSection;
