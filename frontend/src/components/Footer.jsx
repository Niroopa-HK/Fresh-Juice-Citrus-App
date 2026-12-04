import React from 'react';
import { Citrus, MapPin, Phone, Clock, Mail, Heart } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer style={{
      backgroundColor: '#18181b',
      color: '#d4d4d8',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
      marginTop: 'auto',
      borderTop: '1px solid #27272a'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Shop Bio */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}>
                <Citrus size={22} />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
                Citrus &amp; Bean
              </span>
            </div>
            <p style={{ fontSize: '0.925rem', lineHeight: 1.6, color: '#a1a1aa', marginBottom: '1.25rem' }}>
              Handcrafted cold-pressed juices, creamy milkshakes, healthy smoothies, and artisan espresso. Always freshly squeezed upon order.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge" style={{ background: '#27272a', color: '#34d399' }}>✓ 100% Real Fruit</span>
              <span className="badge" style={{ background: '#27272a', color: '#fb923c' }}>✓ No Added Colors</span>
              <span className="badge" style={{ background: '#27272a', color: '#60a5fa' }}>✓ Fresh Daily</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.925rem' }}>
              <li>
                <button 
                  onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ color: '#a1a1aa', textAlign: 'left', cursor: 'pointer' }}
                >
                  Home &amp; Highlights
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('menu'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ color: '#a1a1aa', textAlign: 'left', cursor: 'pointer' }}
                >
                  Full Juice &amp; Cafe Menu
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('track'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ color: '#a1a1aa', textAlign: 'left', cursor: 'pointer' }}
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('login'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ color: '#a1a1aa', textAlign: 'left', cursor: 'pointer' }}
                >
                  Customer Sign In / Register
                </button>
              </li>
            </ul>
          </div>

          {/* Store Hours */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Opening Hours</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.925rem', color: '#a1a1aa' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={16} color="#34d399" />
                <span>Monday – Friday: <strong>8:00 AM – 10:30 PM</strong></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={16} color="#fb923c" />
                <span>Saturday – Sunday: <strong>7:30 AM – 11:00 PM</strong></span>
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#71717a' }}>
                * Online ordering and doorstep delivery available all day.
              </p>
            </div>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>Visit &amp; Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.925rem', color: '#a1a1aa' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={18} color="#34d399" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>104 Orchard Green Lane, Near Central Park West, Metro City</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="#34d399" />
                <span>+91 98765 43210 / +91 91234 56789</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="#34d399" />
                <span>orders@freshjuicecafe.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid #27272a',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.85rem',
          color: '#71717a'
        }}>
          <div>
            © {new Date().getFullYear()} Citrus &amp; Bean Fresh Juice &amp; Cafe Shop. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            Handcrafted with <Heart size={14} color="#f43f5e" fill="#f43f5e" /> for juice lovers everywhere.
          </div>
        </div>
      </div>
    </footer>
  );
}
