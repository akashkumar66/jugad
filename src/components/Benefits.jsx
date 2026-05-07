import React from 'react';
import { motion } from 'framer-motion';
import {
  Hospital, Pill, Microscope, Ambulance, Home, HeartPulse,
  Headphones, Car, CloudUpload, BadgePercent
} from 'lucide-react';

const benefits = [
  { icon: <Hospital size={28} />, title: 'Hospital Discounts', desc: 'Up to 40% off at 10,000+ network hospitals across India', color: '#22c55e' },
  { icon: <Microscope size={28} />, title: 'Diagnostics & Scans', desc: 'PET scans, MRI, CT, biopsy — all at pre-negotiated rates', color: '#2563eb' },
  { icon: <Pill size={28} />, title: 'Cancer Medicines', desc: 'Free home delivery of chemo & specialized oncology drugs', color: '#22c55e' },
  { icon: <HeartPulse size={28} />, title: 'Works Any Stage', desc: 'Stage 1 to Stage 4 — no exclusions, no waiting period', color: '#2563eb' },
  { icon: <Ambulance size={28} />, title: 'Emergency Support', desc: '24/7 emergency assistance and priority hospital admission', color: '#22c55e' },
  { icon: <Home size={28} />, title: 'Care at Home', desc: 'Nursing, physiotherapy and post-treatment care at home', color: '#2563eb' },
  { icon: <BadgePercent size={28} />, title: 'Unlimited Usage', desc: 'Use as many times as needed — no annual cap on savings', color: '#22c55e' },
  { icon: <Car size={28} />, title: 'Free Medical Pickup', desc: 'Free cab rides to hospitals in partner cities', color: '#2563eb' },
  { icon: <CloudUpload size={28} />, title: 'Health Records Cloud', desc: 'Secure storage for all your reports and medical history', color: '#22c55e' },
  { icon: <Headphones size={28} />, title: 'Free Counsellor', desc: 'Dedicated cancer support counsellor available 24/7', color: '#2563eb' },
];

const Benefits = () => {
  return (
    <section id="benefits" className="section-pad bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>Everything Included</div>
          <h2 className="section-title">What You Get With <span className="gradient-text">Insider Access</span></h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 520, margin: '0 auto', fontSize: '1rem' }}>
            One plan. Unlimited benefits. All the things the 1% quietly enjoy — now yours.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '1.25rem' }}>
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              viewport={{ once: true }}
              style={{
                background: '#fff', borderRadius: '1.25rem', padding: '1.5rem',
                border: '1.5px solid #f3f4f6',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease', cursor: 'default',
                display: 'flex', flexDirection: 'column', gap: '0.75rem'
              }}
              whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(0,0,0,0.1)', borderColor: b.color }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: '0.875rem',
                background: b.color === '#22c55e' ? '#f0fdf4' : '#eff6ff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: b.color
              }}>
                {b.icon}
              </div>
              <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.92rem', color: '#111827' }}>
                {b.title}
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#6b7280', lineHeight: 1.5 }}>
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .container > div:last-child { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 640px) {
          .container > div:last-child { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
};

export default Benefits;
