import React from 'react';
import { Citrus, Sparkles, ArrowRight, Clock, ShieldCheck, Heart, Coffee } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

export default function Hero({ onOrderNow, onExploreMenu }) {
  return (
    <section style={{
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '3.5rem',
      paddingBottom: '4.5rem',
      background: 'radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.12) 0%, rgba(249, 115, 22, 0.08) 35%, transparent 70%), #ffffff',
      borderBottom: '1px solid var(--border-color)',
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        alignItems: 'center',
        gap: '3rem',
      }}>
        {/* Left column: Text & CTA */}
        <div>
          <div className="section-badge" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={14} /> 100% Fresh &amp; Cold-Pressed
          </div>

          <h1 className="display-title" style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            lineHeight: 1.15,
            marginBottom: '1.25rem',
          }}>
            Pure Squeezed Joy, <br />
            <span style={{
              background: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #f97316 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Freshly Brewed Days.
            </span>
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '2rem',
            maxWidth: '520px',
          }}>
            Step into our artisan fresh juice bar and cozy cafe. Savor cold-pressed orchard juices, healthy detox bowls, thick milkshakes, and specialty roasted espresso. Made on-demand with zero preservatives.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <button
              onClick={onOrderNow}
              className="btn-primary"
              style={{ padding: '0.85rem 1.8rem', fontSize: '1.05rem' }}
            >
              <span>Order Now</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={onExploreMenu}
              className="btn-secondary"
              style={{ padding: '0.85rem 1.6rem', fontSize: '1.05rem' }}
            >
              Explore Full Menu
            </button>
          </div>

          {/* Feature Highlights Pills */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-color)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Citrus size={18} />
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-title)' }}>
                No Added Syrups
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'var(--accent-light)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Clock size={18} />
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-title)' }}>
                25 Min Fast Delivery
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#fef3c7',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Coffee size={18} />
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-title)' }}>
                Specialty Brews
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Image showcase with floating elements */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '480px',
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-xl)',
            border: '8px solid #ffffff',
          }}>
            <img
              src="https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800&auto=format&fit=crop&q=80"
              alt="Fresh Valencia Orange Juice"
              style={{
                width: '100%',
                height: '420px',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            {/* Floating Banner Bottom Left */}
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(8px)',
              padding: '0.75rem 1.1rem',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Sparkles size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-title)' }}>
                  Fresh Valencia Orange
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>
                  Cold-Pressed Daily • {formatCurrency(120)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
