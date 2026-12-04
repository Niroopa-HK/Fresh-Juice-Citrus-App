import React from 'react';
import { Plus, Sliders, Star, Flame, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

export default function ProductCard({ product, onCustomize }) {
  const { addToCart } = useCart();

  const handleAction = () => {
    if (!product.isAvailable) return;
    if (product.isCustomizable) {
      onCustomize(product);
    } else {
      addToCart(product, {
        size: 'Medium',
        sugar: 'Normal',
        ice: 'Normal',
        quantity: 1,
      });
    }
  };

  const isAvail = product.isAvailable !== false;

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-color)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: 'var(--shadow-sm)',
      transition: 'all 0.25s ease',
      position: 'relative',
      opacity: isAvail ? 1 : 0.75,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      e.currentTarget.style.borderColor = '#cbd5e1';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      e.currentTarget.style.borderColor = 'var(--border-color)';
    }}
    >
      {/* Product Image & Badges */}
      <div style={{ position: 'relative', height: '210px', overflow: 'hidden', backgroundColor: '#f4f4f5' }}>
        <img
          src={product.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600'}
          alt={product.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
          onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.target.style.transform = 'scale(1.0)')}
        />

        {/* Top Badges */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}>
          {product.isBestSeller && (
            <span className="badge badge-orange" style={{ boxShadow: '0 2px 6px rgba(249, 115, 22, 0.3)' }}>
              <Flame size={12} /> Best Seller
            </span>
          )}
          {product.isPopular && !product.isBestSeller && (
            <span className="badge badge-green" style={{ boxShadow: '0 2px 6px rgba(5, 150, 105, 0.3)' }}>
              <Star size={12} /> Popular
            </span>
          )}
        </div>

        {/* Category Pill on Image Bottom */}
        {product.category && (
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(4px)',
            color: 'var(--text-title)',
            fontSize: '0.72rem',
            fontWeight: 700,
            padding: '0.2rem 0.65rem',
            borderRadius: 'var(--radius-full)',
          }}>
            {product.category.name}
          </div>
        )}

        {/* Unavailable overlay if sold out */}
        {!isAvail && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(24, 24, 27, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 700,
            fontSize: '1rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            Currently Sold Out
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        justifyContent: 'space-between',
      }}>
        <div>
          <h4 style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: 'var(--text-title)',
            marginBottom: '0.4rem',
            lineHeight: 1.3,
          }}>
            {product.name}
          </h4>
          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            lineHeight: 1.5,
            marginBottom: '1rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {product.description}
          </p>
        </div>

        {/* Bottom row: Price & CTA */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--border-color)',
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Price</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)' }}>
              {formatCurrency(product.price)}
            </span>
          </div>

          <button
            onClick={handleAction}
            disabled={!isAvail}
            className={product.isCustomizable ? 'btn-primary' : 'btn-accent'}
            style={{
              padding: '0.55rem 0.95rem',
              fontSize: '0.85rem',
              borderRadius: 'var(--radius-full)',
              opacity: isAvail ? 1 : 0.5,
              cursor: isAvail ? 'pointer' : 'not-allowed',
            }}
          >
            {product.isCustomizable ? (
              <>
                <Sliders size={14} /> Customize
              </>
            ) : (
              <>
                <Plus size={14} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
