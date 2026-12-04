import React from 'react';
import { CheckCircle2, Clock, Truck, Store, ArrowRight, ShoppingBag, MapPin, Phone } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

export default function OrderConfirmationPage({ order, setActivePage, onTrackOrder }) {
  if (!order) {
    return (
      <div className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
        <h2>No order found</h2>
        <button onClick={() => setActivePage('menu')} className="btn-primary" style={{ marginTop: '1rem' }}>
          Back to Menu
        </button>
      </div>
    );
  }

  const isDelivery = order.orderType === 'DELIVERY';

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem', maxWidth: '780px' }}>
      {/* Success Hero Header */}
      <div style={{
        textAlign: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-color)',
        padding: '2.5rem 1.5rem',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: '2rem',
      }}>
        <div style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary-light)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem',
          boxShadow: '0 4px 12px var(--primary-glow)',
        }}>
          <CheckCircle2 size={46} strokeWidth={2.2} />
        </div>

        <span className="section-badge" style={{ marginBottom: '0.5rem' }}>
          Order Successfully Placed
        </span>
        <h1 className="display-title" style={{ fontSize: '2.2rem', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
          Thank You, {order.customerName}!
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto 1.5rem' }}>
          We have received your order and our cafe team is preparing your fresh drinks with love and care.
        </p>

        {/* Order Number Box */}
        <div style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          backgroundColor: 'var(--bg-subtle)',
          padding: '0.85rem 2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed var(--border-color)',
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Your Order Tracking ID
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.04em' }}>
            {order.orderNumber}
          </span>
        </div>
      </div>

      {/* Order Info & Delivery Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
      }}>
        {/* Delivery / Pickup Status */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          padding: '1.5rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            {isDelivery ? <Truck size={20} color="var(--primary)" /> : <Store size={20} color="var(--primary)" />}
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-title)' }}>
              {isDelivery ? 'Delivery Information' : 'Store Pickup Information'}
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-body)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={16} color="var(--accent)" />
              <span>Estimated Time: <strong>{isDelivery ? '25–35 minutes' : '15–20 minutes'}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <MapPin size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                {isDelivery ? order.deliveryAddressText : 'Citrus & Bean Cafe, 104 Orchard Green Lane'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={16} color="var(--text-muted)" />
              <span>Phone: {order.customerPhone}</span>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          padding: '1.5rem',
        }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-title)', marginBottom: '1rem' }}>
            Payment &amp; Status
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Status:</span>
              <span className="badge badge-green" style={{ textTransform: 'uppercase' }}>
                {order.status || 'NEW'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Payment Method:</span>
              <span style={{ fontWeight: 600 }}>{order.paymentMethod || 'Cash On Delivery'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px dashed var(--border-color)' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-title)' }}>Total Amount:</span>
              <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Ordered Items Breakdown */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        padding: '1.5rem',
        marginBottom: '2rem',
      }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-title)', marginBottom: '1rem' }}>
          Ordered Items ({order.items ? order.items.length : 0})
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {order.items && order.items.map((it, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '0.75rem',
                borderBottom: idx === order.items.length - 1 ? 'none' : '1px solid #f4f4f5',
                fontSize: '0.9rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text-title)' }}>
                  {it.quantity}x {it.productName}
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
      </div>

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
        <button
          onClick={() => onTrackOrder(order.orderNumber)}
          className="btn-primary"
          style={{ padding: '0.85rem 1.75rem' }}
        >
          <span>Track Live Order Status</span>
          <ArrowRight size={18} />
        </button>

        <button
          onClick={() => setActivePage('menu')}
          className="btn-secondary"
          style={{ padding: '0.85rem 1.5rem' }}
        >
          Order More Items
        </button>
      </div>
    </div>
  );
}
