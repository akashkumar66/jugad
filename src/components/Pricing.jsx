import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react';

const features = [
  { text: 'Works on Cancer Patients at Any Stage', bold: true },
  { text: 'No Age Limit', bold: true },
  { text: 'No Medical Screening Needed', bold: true },
  { text: 'Discounts on Medicines, Chemotherapy, Radiology & Surgery', bold: false },
  { text: 'Up to 40% Off — No Upper Limit on Bill Value', bold: false },
  { text: 'Use Unlimited Number of Times', bold: false },
  { text: 'Valid on Cancer & Every Other Disease', bold: false },
  { text: 'Valid on All Pre-existing Diseases', bold: false },
  { text: 'Applicable on Entire Body', bold: false },
  { text: 'Works on OPD & IPD', bold: false },
  { text: 'Express Appointment Booking', bold: false },
  { text: 'Health Centres Across 1500+ Cities of India', bold: false },
];

const Pricing = () => {
  return (
    <section id="pricing" className="section-pad bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <Zap size={14} />
            Costs Less Than 1 Doctor Visit
          </div>
          <h2 className="section-title">Affordable <span className="gradient-text">for Every Family</span></h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 520, margin: '0 auto' }}>
            One plan. Everything included. No hidden charges.
          </p>
        </motion.div>

        {/* Pricing Card — centered */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{
              background: '#fff', borderRadius: '2rem', overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(34,197,94,0.15)',
              border: '2px solid #22c55e',
              width: '100%', maxWidth: 540
            }}
          >
            {/* Header */}
            <div style={{
              background: 'linear-gradient(135deg,#0f172a,#1e3a5f)',
              padding: '2rem', textAlign: 'center', position: 'relative', overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(34,197,94,0.15) 0%, transparent 50%)',
              }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 70, height: 70, background: '#fff', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1rem',
                  border: '3px solid #22c55e',
                  boxShadow: '0 4px 20px rgba(34,197,94,0.3)'
                }}>
                  <Zap size={28} color="#22c55e" />
                </div>
                <p style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.4rem', color: '#fff', marginBottom: '0.5rem' }}>
                  Cancer Care — Insider Plan
                </p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
                  Everything. Unlimited. From Day 1.
                </p>
              </div>
            </div>

            {/* Price */}
            <div style={{ padding: '2rem 2.5rem', textAlign: 'center', borderBottom: '1px solid #f3f4f6' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.2rem', color: '#9ca3af' }}>Rs.</span>
                <span style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: '3rem', color: '#111827' }}>6,000</span>
                <span style={{ fontFamily: 'Poppins', fontWeight: 600, color: '#9ca3af' }}>/month</span>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                (₹54,000 Annually)
              </p>

              {/* Highlight tag */}
              <div style={{
                display: 'inline-block', marginTop: '0.75rem',
                background: '#f0fdf4', border: '1px solid #86efac',
                borderRadius: '999px', padding: '0.35rem 1rem',
                fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.8rem', color: '#16a34a'
              }}>
                💰 Guaranteed savings upto ₹1 lakh*
              </div>
            </div>

            {/* Features */}
            <div style={{ padding: '2rem 2.5rem' }}>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {features.map((f, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={18} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{
                      fontSize: '0.9rem', color: '#374151',
                      fontWeight: f.bold ? 700 : 400
                    }}>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              <a href="https://www.oxxy.in/cancer/healthplan.php?plan_name=cancer_care" target="_blank" rel="noreferrer">
                <button
                  id="pricing-cta"
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                    color: '#fff', fontFamily: 'Poppins', fontWeight: 800,
                    fontSize: '1.05rem', padding: '1rem',
                    borderRadius: '999px', border: 'none', cursor: 'pointer',
                    boxShadow: '0 8px 24px rgba(34,197,94,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '0.5rem', transition: 'transform 0.2s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  Get Insider Access Now <ArrowRight size={18} />
                </button>
              </a>

              <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.75rem' }}>
                No medical tests · Works from Day 1 · Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
