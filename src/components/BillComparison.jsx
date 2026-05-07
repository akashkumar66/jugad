import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, CheckCircle2, XCircle } from 'lucide-react';

const rows = [
  { item: 'Chemotherapy (6 cycles)', without: '₹3,60,000', with: '₹2,16,000', saved: '₹1,44,000' },
  { item: 'PET-CT Scan', without: '₹22,000', with: '₹13,200', saved: '₹8,800' },
  { item: 'Surgical Procedure', without: '₹85,000', with: '₹51,000', saved: '₹34,000' },
  { item: 'Radiation (20 sessions)', without: '₹1,10,000', with: '₹66,000', saved: '₹44,000' },
  { item: 'Oncology Medicines', without: '₹45,000', with: '₹27,000', saved: '₹18,000' },
  { item: 'Hospital Room (15 days)', without: '₹75,000', with: '₹45,000', saved: '₹30,000' },
];

const BillComparison = () => {
  const totalWithout = '₹6,97,000';
  const totalWith = '₹4,18,200';
  const totalSaved = '₹2,78,800';

  return (
    <section className="section-pad bg-tint">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>Real Numbers</div>
          <h2 className="section-title">See the <span className="gradient-text">Actual Difference</span></h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 520, margin: '0 auto' }}>
            This is what a typical Stage 2 breast cancer treatment looks like — with and without insider access.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          style={{ background: '#fff', borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}
        >
          {/* Table Header */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
            background: '#0f172a', padding: '1rem 1.5rem', gap: '1rem'
          }}>
            {['Treatment Item', 'Without CMB', 'With CMB', 'You Save'].map((h, i) => (
              <p key={i} style={{
                fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.82rem',
                color: i === 0 ? 'rgba(255,255,255,0.8)' : i === 1 ? '#f87171' : i === 2 ? '#4ade80' : '#fbbf24',
                letterSpacing: '0.05em'
              }}>
                {h}
              </p>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              viewport={{ once: true }}
              style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
                padding: '1rem 1.5rem', gap: '1rem',
                borderBottom: '1px solid #f3f4f6',
                background: i % 2 === 0 ? '#fff' : '#f9fafb',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <CheckCircle2 size={16} color="#22c55e" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.92rem', fontWeight: 500, color: '#374151' }}>{row.item}</span>
              </div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#ef4444', textDecoration: 'line-through', fontSize: '0.95rem' }}>
                {row.without}
              </span>
              <span style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#16a34a', fontSize: '0.95rem' }}>
                {row.with}
              </span>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                fontFamily: 'Poppins', fontWeight: 700, color: '#d97706', fontSize: '0.88rem',
                background: '#fef3c7', padding: '0.25rem 0.6rem', borderRadius: '999px'
              }}>
                <TrendingDown size={13} />
                {row.saved}
              </span>
            </motion.div>
          ))}

          {/* Total Row */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
            padding: '1.25rem 1.5rem', gap: '1rem',
            background: 'linear-gradient(135deg,#0f172a,#1e3a5f)',
            alignItems: 'center'
          }}>
            <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
              TOTAL (Complete Treatment)
            </p>
            <p style={{ fontFamily: 'Poppins', fontWeight: 800, color: '#f87171', textDecoration: 'line-through' }}>
              {totalWithout}
            </p>
            <p style={{ fontFamily: 'Poppins', fontWeight: 800, color: '#4ade80' }}>
              {totalWith}
            </p>
            <div style={{
              background: '#22c55e', borderRadius: '0.75rem', padding: '0.5rem 0.75rem',
              textAlign: 'center'
            }}>
              <p style={{ fontFamily: 'Poppins', fontWeight: 900, color: '#fff', fontSize: '1rem' }}>{totalSaved}</p>
              <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)' }}>Saved 🎉</p>
            </div>
          </div>
        </motion.div>

        {/* Note */}
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.78rem', color: '#9ca3af' }}>
          * Estimates based on average network hospital rates. Actual savings may vary by city and treatment centre.
        </p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}
            id="bill-cta"
          >
            I Want These Savings ›
          </button>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .container > div:nth-child(2) > div {
            grid-template-columns: 1.5fr 1fr 1fr !important;
          }
          .container > div:nth-child(2) > div > span:last-child,
          .container > div:nth-child(2) > div > p:last-child { display: none; }
        }
      `}</style>
    </section>
  );
};

export default BillComparison;
