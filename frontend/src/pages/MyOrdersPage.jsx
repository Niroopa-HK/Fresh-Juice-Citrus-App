import React, { useState, useEffect } from 'react';
import { ShoppingBag, RefreshCw, ArrowRight, Truck, Store, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { formatCurrency } from '../utils/currency';

export default function MyOrdersPage({ setActivePage, onTrackOrder }) {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const loadOrders = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const data = await api.getMyOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMessage(err.message || 'Could not load your orders.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadOrders();
    } else {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '4.5rem 1rem', textAlign: 'center', maxWidth: '500px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
          Sign In to View Your Orders
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Your order history is private and securely linked to your customer account.
        </p>
        <button onClick={() => setActivePage('login')} className="btn-primary">
          Sign In
        </button>
      </div>
    );
  }

  const getBadgeClass = (status) => {
    if (status === 'DELIVERED') return 'badge-green';
    if (status === 'CANCELLED') return 'badge-gray';
    return 'badge-orange';
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4.5rem', maxWidth: '920px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <span className="section-badge">Order History</span>
          <h1 className="section-title" style={{ marginTop: '0.4rem' }}>
            My Orders ({orders.length})
          </h1>
        </div>
        <button onClick={loadOrders} className="btn-secondary" style={{ padding: '0.6rem 1.1rem', fontSize: '0.88rem' }}>
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {errorMessage && (
        <div
          style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#b91c1c',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
          Loading your orders...
        </div>
      ) : orders.length === 0 ? (
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-color)',
            padding: '3.5rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              color: 'var(--text-muted)',
            }}
          >
            <ShoppingBag size={30} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.4rem' }}>
            No Orders Yet
          </h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Ready for something fresh? Browse our juices, smoothies, and cafe bites!
          </p>
          <button onClick={() => setActivePage('menu')} className="btn-primary">
            Explore Menu
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {orders.map((ord) => (
            <div
              key={ord.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-color)',
                padding: '1.5rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)' }}>
                      {ord.orderNumber}
                    </span>
                    <span className="badge badge-gray" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      {ord.orderType === 'STORE_PICKUP' ? <Store size={12} /> : <Truck size={12} />}
                      {ord.orderType === 'STORE_PICKUP' ? 'Store Pickup' : 'Delivery'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} />
                    <span>{ord.createdAt ? new Date(ord.createdAt).toLocaleString() : 'Recent'}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className={`badge ${getBadgeClass(ord.status)}`} style={{ textTransform: 'uppercase', padding: '0.35rem 0.75rem' }}>
                    {ord.status}
                  </span>
                  <button
                    onClick={() => onTrackOrder(ord.orderNumber)}
                    className="btn-secondary"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
                  >
                    <span>Track Status</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1rem' }}>
                {ord.items &&
                  ord.items.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.88rem',
                        color: 'var(--text-title)',
                        padding: '0.25rem 0',
                      }}
                    >
                      <div>
                        <strong>{item.quantity}x</strong> {item.productName}{' '}
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                          ({item.size}, {item.sugar}, {item.ice})
                        </span>
                      </div>
                      <span style={{ fontWeight: 700 }}>{formatCurrency(item.subtotal)}</span>
                    </div>
                  ))}
              </div>

              {/* Footer */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px dashed var(--border-color)',
                  fontSize: '0.88rem',
                }}
              >
                <div style={{ color: 'var(--text-muted)' }}>
                  {ord.orderType === 'DELIVERY' ? `Deliver to: ${ord.deliveryAddressText}` : 'Pickup at Citrus & Bean Store'}
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-title)' }}>
                  Total: <span style={{ color: 'var(--primary)' }}>{formatCurrency(ord.totalAmount)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
