import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const EmotionalStory = () => {
  return (
    <section className="section-pad bg-tint">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div style={{
              background: '#fff', borderRadius: '2rem', padding: '2.5rem',
              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
              borderLeft: '5px solid #22c55e', position: 'relative'
            }}>
              {/* Quote mark */}
              <div style={{
                position: 'absolute', top: '-1rem', left: '2rem',
                background: '#22c55e', color: '#fff',
                fontFamily: 'Poppins', fontWeight: 900,
                fontSize: '3rem', lineHeight: 1,
                width: 48, height: 48, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                "
              </div>

              <p style={{
                fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.15rem',
                color: '#111827', lineHeight: 1.8, marginTop: '1rem', marginBottom: '1.5rem'
              }}>
                When my father was admitted for Stage 3 cancer, the doctor said the treatment would cost
                <strong style={{ color: '#ef4444' }}> ₹6.5 lakhs.</strong> We had ₹2 lakhs in savings.
                We were about to sell our house.
              </p>

              <p style={{
                fontSize: '1rem', color: '#4b5563', lineHeight: 1.7, marginBottom: '1.5rem'
              }}>
                A friend told me about Oxxy. I thought it was too good to be true.
                But we enrolled the same day. The hospital honoured the discount.
                We paid <strong style={{ color: '#22c55e' }}>₹2.8 lakhs.</strong> My father is in remission today.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem'
                }}>
                  👨
                </div>
                <div>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#111827' }}>Rajiv Sharma</p>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>New Delhi — Son of a cancer survivor</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="badge" style={{ marginBottom: '1.25rem' }}>
              <Heart size={14} fill="#22c55e" stroke="none" />
              A Real Story
            </div>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              A Family That Nearly <br />
              <span className="gradient-text">Lost Everything</span>
            </h2>
            <div className="divider" style={{ margin: '0 0 1.5rem' }} />
            <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '1rem', marginBottom: '1.5rem' }}>
              Every day in India, thousands of families face the same impossible choice — sell their home, take loans,
              or compromise on cancer treatment.
            </p>
            <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '1rem', marginBottom: '2rem' }}>
              The rich have hospital connections. The middle class has Oxxy.
              <strong style={{ color: '#111827' }}> Same discounts. Same insider access.</strong>
            </p>

            {/* Impact Stats */}
            {[
              { stat: '₹3.7L', desc: 'Average saved per cancer family' },
              { stat: '24hrs', desc: 'To activate your insider access' },
              { stat: '0', desc: 'Medical tests needed to join' },
            ].map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                marginBottom: '1rem', padding: '0.875rem 1.25rem',
                background: '#f0fdf4', borderRadius: '0.875rem'
              }}>
                <p style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.4rem', color: '#16a34a', minWidth: 64 }}>{s.stat}</p>
                <p style={{ fontSize: '0.9rem', color: '#374151' }}>{s.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
};

export default EmotionalStory;
