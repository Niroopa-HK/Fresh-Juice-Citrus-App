import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

export default function CartDrawer({ onProceedToCheckout }) {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    orderType,
    setOrderType,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(3px)',
        zIndex: 999,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={() => setIsDrawerOpen(false)}
    >
      <div
        className="animate-slide-in"
        style={{
          width: '100%',
          maxWidth: '440px',
          height: '100%',
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ShoppingBag size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-title)' }}>
                Your Fresh Cart
              </h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {items.length} {items.length === 1 ? 'item' : 'items'} selected
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                style={{
                  fontSize: '0.8rem',
                  color: '#ef4444',
                  fontWeight: 600,
                  padding: '0.3rem 0.6rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsDrawerOpen(false)}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-body)',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Order Type Toggle */}
        <div style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.5rem',
            background: '#ffffff',
            padding: '4px',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)'
          }}>
            <button
              type="button"
              onClick={() => setOrderType('DELIVERY')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.45rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.825rem',
                fontWeight: 700,
                backgroundColor: orderType === 'DELIVERY' ? 'var(--primary)' : 'transparent',
                color: orderType === 'DELIVERY' ? '#ffffff' : 'var(--text-muted)',
              }}
            >
              <Truck size={15} /> Delivery
            </button>
            <button
              type="button"
              onClick={() => setOrderType('STORE_PICKUP')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                padding: '0.45rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.825rem',
                fontWeight: 700,
                backgroundColor: orderType === 'STORE_PICKUP' ? 'var(--primary)' : 'transparent',
                color: orderType === 'STORE_PICKUP' ? '#ffffff' : 'var(--text-muted)',
              }}
            >
              <Store size={15} /> Store Pickup
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {items.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              color: 'var(--text-muted)',
              padding: '2rem 1rem',
            }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                color: 'var(--text-muted)',
              }}>
                <ShoppingBag size={34} strokeWidth={1.5} />
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-title)', marginBottom: '0.4rem' }}>
                Your cart is empty
              </h4>
              <p style={{ fontSize: '0.875rem', maxWidth: '240px', marginBottom: '1.5rem' }}>
                Explore our fresh squeezed juices and handcrafted cafe specials!
              </p>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="btn-primary"
                style={{ fontSize: '0.875rem' }}
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {items.map((item) => (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: '#ffffff',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <img
                    src={item.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600'}
                    alt={item.name}
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: 'var(--radius-md)',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h5 style={{
                        fontSize: '0.925rem',
                        fontWeight: 700,
                        color: 'var(--text-title)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '180px',
                      }}>
                        {item.name}
                      </h5>
                      <button
                        onClick={() => removeFromCart(item.key)}
                        style={{ color: 'var(--text-subtle)', padding: '2px' }}
                        title="Remove Item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {/* Customization Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '4px 0 8px' }}>
                      <span className="badge badge-gray" style={{ fontSize: '0.68rem' }}>
                        Size: {item.size}
                      </span>
                      {item.isCustomizable && (
                        <>
                          <span className="badge badge-gray" style={{ fontSize: '0.68rem' }}>
                            Sugar: {item.sugar}
                          </span>
                          <span className="badge badge-gray" style={{ fontSize: '0.68rem' }}>
                            Ice: {item.ice}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Quantity & Item Subtotal */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-full)',
                        padding: '2px 6px',
                      }}>
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            backgroundColor: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, minWidth: '16px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '50%',
                            backgroundColor: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-title)' }}>
                        {formatCurrency(item.subtotal)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer / Bill Summary */}
        {items.length > 0 && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid var(--border-color)',
            backgroundColor: '#ffffff',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 600, color: 'var(--text-title)' }}>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Delivery Fee</span>
                <span style={{ fontWeight: 600, color: deliveryFee === 0 ? 'var(--primary)' : 'var(--text-title)' }}>
                  {orderType === 'STORE_PICKUP' ? 'Free (Pickup)' : deliveryFee === 0 ? `Free (over ${formatCurrency(250)})` : formatCurrency(deliveryFee)}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '0.5rem',
                borderTop: '1px dashed var(--border-color)',
                fontSize: '1.1rem',
                fontWeight: 800,
                color: 'var(--text-title)',
              }}>
                <span>Total Amount</span>
                <span style={{ color: 'var(--primary)' }}>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsDrawerOpen(false);
                onProceedToCheckout();
              }}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '0.9rem',
                fontSize: '1rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
