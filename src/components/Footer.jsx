import React from 'react';
import { Zap, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: '#060d1a', color: 'rgba(255,255,255,0.65)', paddingBottom: '5rem' }}>
      <div className="container" style={{ padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '3rem', marginBottom: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <img src="/oxxy_logo.png" alt="Oxxy Logo" style={{ height: '32px', width: 'auto' }} />
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, maxWidth: 300, marginBottom: '1.25rem' }}>
              India's insider healthcare savings platform. Giving every Indian family access to what only
              connected insiders quietly enjoyed — until now.
            </p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
              Oxxy is Not an Insurance. Oxxy Sells Discounted Health Plans.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'How It Works', id: 'how-it-works' },
                { label: 'Benefits', id: 'benefits' },
                { label: 'Pricing', id: 'pricing' },
                { label: 'Reviews', id: 'reviews' },
                { label: 'FAQ', id: 'faq' },
              ].map(l => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', padding: 0,
                      transition: 'color 0.2s', fontFamily: 'Inter'
                    }}
                    onMouseEnter={e => e.target.style.color = '#22c55e'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>
              Support
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Patient Stories', 'Terms of Service', 'Privacy Policy', 'Refund Policy', 'Contact Us'].map(l => (
                <li key={l}>
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem' }}>{l}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.05em' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              {[
                { icon: <Phone size={15} />, text: '+91 88000 00000' },
                { icon: <Mail size={15} />, text: 'support@oxxy.in' },
                { icon: <MapPin size={15} />, text: 'New Delhi, India' },
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem' }}>
                  <span style={{ color: '#22c55e' }}>{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>

            {/* Media logos text */}
            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', marginBottom: '0.5rem', letterSpacing: '0.07em' }}>
                AS FEATURED IN
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['TOI', 'ET', 'Mint', 'Firstpost'].map(m => (
                  <span key={m} style={{
                    background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.72rem', fontWeight: 600, padding: '0.2rem 0.6rem',
                    borderRadius: '999px', border: '1px solid rgba(255,255,255,0.1)'
                  }}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '1.5rem', textAlign: 'center'
        }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 Oxxy Healthcare. All Rights Reserved. &nbsp;|&nbsp; Powered by{' '}
            <a href="#" style={{ color: '#22c55e', textDecoration: 'none' }}>FabulousMedia</a>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .container > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
