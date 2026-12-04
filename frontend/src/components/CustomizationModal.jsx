import React, { useState, useEffect } from 'react';
import { X, Check, Plus, Minus, Sparkles, Citrus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

export default function CustomizationModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState('Medium');
  const [selectedSugar, setSelectedSugar] = useState('Normal');
  const [selectedIce, setSelectedIce] = useState('Normal');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize('Medium');
      setSelectedSugar('Normal');
      setSelectedIce('Normal');
      setQuantity(1);
      setIsAdded(false);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const basePrice = Number(product.price);
  let unitPrice = basePrice;
  if (selectedSize === 'Large') unitPrice += 20;
  else if (selectedSize === 'Small' && unitPrice > 30) unitPrice -= 10;

  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    addToCart(product, {
      size: selectedSize,
      sugar: selectedSugar,
      ice: selectedIce,
      quantity,
    });
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 450);
  };

  const sizes = [
    { id: 'Small', label: 'Small (250ml)', diff: `-${formatCurrency(10)}` },
    { id: 'Medium', label: 'Medium (350ml)', diff: 'Regular' },
    { id: 'Large', label: 'Large (500ml)', diff: `+${formatCurrency(20)}` },
  ];

  const sugarLevels = ['No Sugar', 'Less', 'Normal'];
  const iceLevels = ['No Ice', 'Less', 'Normal'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header with image */}
        <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
          <img
            src={product.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600'}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)'
          }} />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#18181b',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <X size={18} />
          </button>
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: '16px',
            right: '16px',
            color: '#fff'
          }}>
            <span className="badge badge-green" style={{ marginBottom: '4px' }}>
              {product.category ? product.category.name : 'Fresh Item'}
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
              {product.name}
            </h3>
          </div>
        </div>

        {/* Customization Options Body */}
        <div style={{ padding: '1.5rem' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            {product.description}
          </p>

          {/* Size Choice */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-title)' }}>
                Choose Size
              </label>
              <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>Required</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSize(s.id)}
                  style={{
                    padding: '0.65rem 0.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: `2px solid ${selectedSize === s.id ? 'var(--primary)' : 'var(--border-color)'}`,
                    backgroundColor: selectedSize === s.id ? 'var(--primary-light)' : '#ffffff',
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: selectedSize === s.id ? 'var(--primary)' : 'var(--text-title)' }}>
                    {s.id}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {s.diff}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Sugar Level */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-title)' }}>
                Sugar Preference
              </label>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>Fresh Squeezed</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {sugarLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedSugar(lvl)}
                  style={{
                    padding: '0.6rem 0.4rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${selectedSugar === lvl ? 'var(--accent)' : 'var(--border-color)'}`,
                    backgroundColor: selectedSugar === lvl ? 'var(--accent-light)' : '#ffffff',
                    color: selectedSugar === lvl ? 'var(--accent)' : 'var(--text-body)',
                    fontSize: '0.85rem',
                    fontWeight: selectedSugar === lvl ? 700 : 500,
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Ice Level */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-title)' }}>
                Ice Level
              </label>
              <span style={{ fontSize: '0.75rem', color: '#0ea5e9', fontWeight: 600 }}>Chilled</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {iceLevels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedIce(lvl)}
                  style={{
                    padding: '0.6rem 0.4rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${selectedIce === lvl ? '#0ea5e9' : 'var(--border-color)'}`,
                    backgroundColor: selectedIce === lvl ? '#f0f9ff' : '#ffffff',
                    color: selectedIce === lvl ? '#0284c7' : 'var(--text-body)',
                    fontSize: '0.85rem',
                    fontWeight: selectedIce === lvl ? 700 : 500,
                    textAlign: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add to Cart action */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-color)',
          }}>
            {/* Quantity controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'var(--bg-subtle)',
              padding: '0.35rem 0.6rem',
              borderRadius: 'var(--radius-full)',
            }}>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Minus size={14} />
              </button>
              <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center', fontSize: '0.95rem' }}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Add to Cart button with price */}
            <button
              type="button"
              onClick={handleAdd}
              disabled={isAdded}
              className="btn-primary"
              style={{
                flex: 1,
                padding: '0.8rem 1.25rem',
                justifyContent: 'space-between',
              }}
            >
              <span>{isAdded ? 'Added to Cart!' : 'Add to Cart'}</span>
              <span style={{ fontWeight: 800 }}>{formatCurrency(totalPrice)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
