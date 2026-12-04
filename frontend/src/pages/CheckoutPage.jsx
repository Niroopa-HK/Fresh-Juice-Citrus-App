import React, { useState, useEffect } from 'react';
import { ArrowLeft, Truck, Store, ShieldCheck, CheckCircle2, AlertCircle, ShoppingBag, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { formatCurrency } from '../utils/currency';

export default function CheckoutPage({ setActivePage, onOrderPlaced, onRequireAuth }) {
  const {
    items,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    orderType,
    setOrderType,
    clearCart,
  } = useCart();

  const { customer, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    customerName: customer?.name || '',
    customerPhone: customer?.phone || '',
    streetAddress: '',
    city: 'Metro City',
    postalCode: '',
    addressNotes: '',
    paymentMethod: 'CASH_ON_DELIVERY',
    specialInstructions: '',
  });

  useEffect(() => {
    if (customer) {
      setFormData((prev) => ({
        ...prev,
        customerName: prev.customerName || customer.name || '',
        customerPhone: prev.customerPhone || customer.phone || '',
      }));
    }
  }, [customer]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center', maxWidth: '520px' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
        }}>
          <Lock size={32} color="var(--primary)" />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
          Sign In to Complete Checkout
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
          Please sign in or create an account to place your order. Your {items.length} cart {items.length === 1 ? 'item is' : 'items are'} safely saved.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => onRequireAuth ? onRequireAuth('login') : setActivePage('login')} className="btn-primary">
            Sign In to Continue
          </button>
          <button onClick={() => onRequireAuth ? onRequireAuth('register') : setActivePage('register')} className="btn-secondary">
            Create Account
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
      setErrorMessage('Your cart is empty. Please add items before placing an order.');
      return;
    }

    if (!formData.customerName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!formData.customerPhone.trim() || formData.customerPhone.trim().length < 7) {
      setErrorMessage('Please enter a valid mobile number for order updates.');
      return;
    }

    if (orderType === 'DELIVERY' && !formData.streetAddress.trim()) {
      setErrorMessage('Please enter your delivery street address.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Map items for API payload
      const orderPayload = {
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        orderType: orderType,
        streetAddress: orderType === 'DELIVERY' ? formData.streetAddress.trim() : 'Store Pickup',
        city: orderType === 'DELIVERY' ? formData.city.trim() : 'Metro City',
        postalCode: orderType === 'DELIVERY' ? formData.postalCode.trim() : '',
        addressNotes: formData.addressNotes.trim(),
        paymentMethod: formData.paymentMethod,
        specialInstructions: formData.specialInstructions.trim(),
        items: items.map((it) => ({
          productId: it.productId,
          productName: it.name,
          price: it.unitPrice,
          quantity: it.quantity,
          size: it.size,
          sugar: it.sugar,
          ice: it.ice,
          subtotal: it.subtotal,
        })),
      };

      const placedOrder = await api.createOrder(orderPayload);
      clearCart();
      onOrderPlaced(placedOrder);
    } catch (err) {
      console.error('Failed to place order:', err);
      setErrorMessage(err.message || 'Could not place order. Please check backend connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center', maxWidth: '520px' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
        }}>
          <Lock size={32} color="var(--primary)" />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
          Sign In to Complete Checkout
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
          Please sign in or create an account to place your order. Your {items.length} cart {items.length === 1 ? 'item is' : 'items are'} safely saved.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => onRequireAuth ? onRequireAuth('login') : setActivePage('login')} className="btn-primary">
            Sign In to Continue
          </button>
          <button onClick={() => onRequireAuth ? onRequireAuth('register') : setActivePage('register')} className="btn-secondary">
            Create Account
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          backgroundColor: 'var(--bg-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
        }}>
          <ShoppingBag size={34} color="var(--text-muted)" />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
          Your Cart is Empty
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Add your favorite juices, smoothies, or cafe items before checking out.
        </p>
        <button onClick={() => setActivePage('menu')} className="btn-primary">
          Explore Our Menu
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Back button */}
      <button
        type="button"
        onClick={() => setActivePage('menu')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          fontWeight: 600,
          marginBottom: '1.5rem',
        }}
      >
        <ArrowLeft size={16} /> Back to Menu
      </button>

      <div style={{ marginBottom: '2rem' }}>
        <span className="section-badge">Fast Checkout</span>
        <h1 className="section-title" style={{ marginTop: '0.4rem' }}>
          Complete Your Order
        </h1>
      </div>

      {errorMessage && (
        <div style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          color: '#b91c1c',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Left: Customer & Address Information */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-color)',
            padding: '2rem',
            boxShadow: 'var(--shadow-sm)',
          }}>
            {/* Step 1: Order Type */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" style={{ fontSize: '1rem' }}>
                1. Select Order Type
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
                marginTop: '0.5rem',
              }}>
                <button
                  type="button"
                  onClick={() => setOrderType('DELIVERY')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '1rem',
                    borderRadius: 'var(--radius-lg)',
                    border: `2px solid ${orderType === 'DELIVERY' ? 'var(--primary)' : 'var(--border-color)'}`,
                    backgroundColor: orderType === 'DELIVERY' ? 'var(--primary-light)' : '#ffffff',
                    color: orderType === 'DELIVERY' ? 'var(--primary)' : 'var(--text-title)',
                    fontWeight: 700,
                  }}
                >
                  <Truck size={24} />
                  <span>Doorstep Delivery</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    Delivered in 25–35 mins
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('STORE_PICKUP')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '1rem',
                    borderRadius: 'var(--radius-lg)',
                    border: `2px solid ${orderType === 'STORE_PICKUP' ? 'var(--primary)' : 'var(--border-color)'}`,
                    backgroundColor: orderType === 'STORE_PICKUP' ? 'var(--primary-light)' : '#ffffff',
                    color: orderType === 'STORE_PICKUP' ? 'var(--primary)' : 'var(--text-title)',
                    fontWeight: 700,
                  }}
                >
                  <Store size={24} />
                  <span>Store Pickup</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    Ready at counter in 15 mins
                  </span>
                </button>
              </div>
            </div>

            {/* Step 2: Contact Details */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                2. Contact Information
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    required
                    placeholder="e.g. Maya Patel"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Mobile Number *</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Delivery Address (if Delivery selected) */}
            {orderType === 'DELIVERY' ? (
              <div style={{ marginBottom: '1.75rem' }}>
                <label className="form-label" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                  3. Delivery Address
                </label>
                <div className="form-group">
                  <label className="form-label">Street / Apartment / House No. *</label>
                  <input
                    type="text"
                    name="streetAddress"
                    required
                    placeholder="e.g. Flat 402, Green Orchid Apartments, 5th Main"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pincode / Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="e.g. 560001"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Address Landmark / Instructions (Optional)</label>
                  <input
                    type="text"
                    name="addressNotes"
                    placeholder="e.g. Near Apollo Pharmacy, 2nd floor"
                    value={formData.addressNotes}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>
            ) : (
              <div style={{
                marginBottom: '1.75rem',
                padding: '1rem',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
              }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-title)', marginBottom: '0.25rem' }}>
                  Store Pickup Address:
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Citrus &amp; Bean Cafe, 104 Orchard Green Lane, Greenfield Market, Metro City.
                </div>
              </div>
            )}

            {/* Step 4: Special Instructions */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Special Preparation Notes (Optional)</label>
              <textarea
                name="specialInstructions"
                rows={2}
                placeholder="e.g. Please keep drinks cold, pack straw separately..."
                value={formData.specialInstructions}
                onChange={handleChange}
                className="form-textarea"
              />
            </div>
          </div>

          {/* Right: Order Review & Pricing */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-color)',
            padding: '2rem',
            boxShadow: 'var(--shadow-sm)',
            position: 'sticky',
            top: '96px',
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '1.25rem' }}>
              Order Summary ({items.length} items)
            </h3>

            {/* Items list */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              maxHeight: '260px',
              overflowY: 'auto',
              marginBottom: '1.25rem',
              paddingRight: '4px',
            }}>
              {items.map((it) => (
                <div
                  key={it.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    fontSize: '0.9rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid #f4f4f5',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-title)' }}>
                      {it.quantity}x {it.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      Size: {it.size} • Sugar: {it.sugar} • Ice: {it.ice}
                    </div>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--text-title)' }}>
                    {formatCurrency(it.subtotal)}
                  </span>
                </div>
              ))}
            </div>

            {/* Pricing Breakdown */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              fontSize: '0.9rem',
              paddingTop: '0.5rem',
              borderTop: '1px solid var(--border-color)',
              marginBottom: '1.5rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 600, color: 'var(--text-title)' }}>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Delivery Fee</span>
                <span style={{ fontWeight: 600, color: deliveryFee === 0 ? 'var(--primary)' : 'var(--text-title)' }}>
                  {orderType === 'STORE_PICKUP' ? 'Free (Pickup)' : deliveryFee === 0 ? `Free (orders > ${formatCurrency(250)})` : formatCurrency(deliveryFee)}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '0.75rem',
                borderTop: '1px dashed var(--border-color)',
                fontSize: '1.2rem',
                fontWeight: 800,
                color: 'var(--text-title)',
              }}>
                <span>Total Due</span>
                <span style={{ color: 'var(--primary)' }}>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            {/* Payment Mode Selection */}
            <div style={{
              backgroundColor: 'var(--bg-subtle)',
              padding: '0.85rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.5rem',
              fontSize: '0.85rem',
            }}>
              <div style={{ fontWeight: 700, color: 'var(--text-title)', marginBottom: '0.25rem' }}>
                Payment Method:
              </div>
              <div style={{ color: 'var(--text-body)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} color="var(--primary)" />
                {orderType === 'DELIVERY' ? 'Pay Cash / UPI upon Delivery' : 'Pay at Store Counter'}
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '0.95rem',
                fontSize: '1.05rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              {isSubmitting ? 'Placing Order...' : `Place Order • ${formatCurrency(cartTotal)}`}
            </button>

            <div style={{
              textAlign: 'center',
              marginTop: '0.85rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.35rem',
            }}>
              <ShieldCheck size={14} color="var(--primary)" /> 100% Guaranteed Fresh &amp; Hygienic
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
