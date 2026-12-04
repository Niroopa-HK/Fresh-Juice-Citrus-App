import React, { useState, useEffect } from 'react';
import { Search, CheckCircle2, RefreshCw, AlertCircle, ShoppingBag, Lock } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/currency';

const statusSteps = [
  { key: 'NEW', label: 'Order Placed' },
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'PREPARING', label: 'Preparing Fresh' },
  { key: 'READY', label: 'Ready for Dispatch' },
  { key: 'OUT_FOR_DELIVERY', label: 'Out for Delivery' },
  { key: 'DELIVERED', label: 'Delivered' },
];

export default function OrderTrackingPage({ initialOrderNumber, setActivePage }) {
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState(initialOrderNumber || '');
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const loadMyOrders = async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    setErrorMessage('');
    try {
      const list = await api.getMyOrders();
      setOrders(Array.isArray(list) ? list : []);
    } catch (err) {
      setErrorMessage(err.message || 'Could not load your orders.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    if (initialOrderNumber) {
      handleSearch(initialOrderNumber);
    } else {
      loadMyOrders();
    }
  }, [initialOrderNumber, isAuthenticated]);

  const handleSearch = async (termToSearch) => {
    const term = (termToSearch !== undefined ? termToSearch : searchTerm).trim();
    if (!term) {
      setHasSearched(false);
      loadMyOrders();
      return;
    }

    setIsLoading(true);
    setErrorMessage('');
    setHasSearched(true);

    try {
      if (term.toUpperCase().startsWith('FJ-') || term.toUpperCase().startsWith('ORD-')) {
        const singleOrder = await api.getOrderByNumber(term);
        setOrders(singleOrder ? [singleOrder] : []);
      } else {
        const list = await api.getOrdersByPhone(term);
        setOrders(list || []);
      }
    } catch (err) {
      console.error('Failed to search order:', err);
      setOrders([]);
      setErrorMessage(err.message || 'No matching orders found in your account. Please check and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStepIndex = (status) => {
    if (!status) return 0;
    const st = status.toUpperCase();
    if (st === 'CANCELLED') return -1;
    if (st === 'PENDING' || st === 'NEW') return 0;
    return statusSteps.findIndex((s) => s.key === st);
  };

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '4.5rem 1rem', maxWidth: '520px', textAlign: 'center' }}>
        <div style={{
          width: '68px',
          height: '68px',
          borderRadius: '50%',
          backgroundColor: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem',
        }}>
          <Lock size={30} color="var(--primary)" />
        </div>
        <span className="section-badge">Private Order Tracking</span>
        <h1 className="section-title" style={{ marginTop: '0.5rem', fontSize: '1.85rem' }}>
          Sign In to Track Your Orders
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '1.75rem' }}>
          For your privacy and security, order tracking is restricted to your signed-in customer account.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => setActivePage('login')} className="btn-primary">
            Sign In
          </button>
          <button onClick={() => setActivePage('register')} className="btn-secondary">
            Create Account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem', maxWidth: '860px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <span className="section-badge">Live Tracking</span>
        <h1 className="section-title" style={{ marginTop: '0.4rem' }}>
          Track Your Orders
        </h1>
        <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>
          View your active orders or search by Order Number (e.g. <code>FJ-1001-20</code>) to see real-time preparation status.
        </p>
      </div>

      {/* Search Input Box */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-color)',
        padding: '1.25rem',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: '2.5rem',
      }}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
        >
          <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-subtle)',
              }}
            />
            <input
              type="text"
              placeholder="Filter by Order ID (e.g. FJ-5301-538) or leave blank for all your orders"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            style={{ padding: '0.75rem 1.75rem' }}
          >
            {isLoading ? 'Loading...' : searchTerm.trim() ? 'Search Order' : 'Show All My Orders'}
          </button>
        </form>
      </div>

      {/* Orders Result List */}
      {errorMessage && (
        <div style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          color: '#b91c1c',
          padding: '1.25rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
        }}>
          <AlertCircle size={20} />
          <span>{errorMessage}</span>
        </div>
      )}

      {orders.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {orders.map((ord) => {
            const currentStepIdx = getStepIndex(ord.status);
            const isCancelled = ord.status === 'CANCELLED';

            return (
              <div
                key={ord.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--border-color)',
                  padding: '2rem',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                {/* Header: Order ID, Refresh, Status Tag */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '1.5rem',
                }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order ID</span>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)' }}>
                      {ord.orderNumber}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button
                      onClick={() => handleSearch(ord.orderNumber)}
                      className="btn-secondary"
                      style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                      title="Refresh Status"
                    >
                      <RefreshCw size={14} /> Refresh
                    </button>
                    <span
                      className={`badge ${
                        isCancelled ? 'badge-gray' : ord.status === 'DELIVERED' ? 'badge-green' : 'badge-orange'
                      }`}
                      style={{ fontSize: '0.85rem', padding: '0.4rem 0.85rem', textTransform: 'uppercase' }}
                    >
                      {ord.status}
                    </span>
                  </div>
                </div>

                {/* Status Pipeline / Stepper */}
                {!isCancelled ? (
                  <div style={{ marginBottom: '2rem' }}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: `repeat(${statusSteps.length}, 1fr)`,
                      gap: '0.5rem',
                      position: 'relative',
                      textAlign: 'center',
                    }}>
                      {statusSteps.map((step, idx) => {
                        const isDone = idx <= currentStepIdx;
                        const isCurrent = idx === currentStepIdx;

                        return (
                          <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              backgroundColor: isDone ? 'var(--primary)' : 'var(--bg-subtle)',
                              color: isDone ? '#ffffff' : 'var(--text-muted)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 700,
                              fontSize: '0.8rem',
                              border: isCurrent ? '3px solid var(--primary-light)' : 'none',
                              boxShadow: isCurrent ? '0 0 0 3px var(--primary)' : 'none',
                              marginBottom: '0.4rem',
                              transition: 'all 0.3s ease',
                            }}>
                              {isDone ? <CheckCircle2 size={16} /> : idx + 1}
                            </div>
                            <span style={{
                              fontSize: '0.72rem',
                              fontWeight: isCurrent ? 800 : isDone ? 600 : 500,
                              color: isCurrent ? 'var(--primary)' : isDone ? 'var(--text-title)' : 'var(--text-muted)',
                              lineHeight: 1.2,
                            }}>
                              {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div style={{
                    padding: '1rem',
                    backgroundColor: '#fee2e2',
                    borderRadius: 'var(--radius-md)',
                    color: '#991b1b',
                    fontSize: '0.9rem',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                  }}>
                    This order was cancelled.
                  </div>
                )}

                {/* Details grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1.25rem',
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  marginBottom: '1.5rem',
                  fontSize: '0.875rem',
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>Customer</span>
                    <strong style={{ color: 'var(--text-title)' }}>{ord.customerName}</strong>
                    <div style={{ color: 'var(--text-muted)' }}>{ord.customerPhone}</div>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                      {ord.orderType === 'DELIVERY' ? 'Delivery Address' : 'Pickup Location'}
                    </span>
                    <strong style={{ color: 'var(--text-title)' }}>
                      {ord.orderType === 'DELIVERY' ? ord.deliveryAddressText : 'Citrus & Bean Store Counter'}
                    </strong>
                  </div>

                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>Amount</span>
                    <strong style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>
                      {formatCurrency(ord.totalAmount)}
                    </strong>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                      {ord.paymentMethod || 'Cash On Delivery'}
                    </div>
                  </div>
                </div>

                {/* Items List */}
                <div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.6rem' }}>Items:</h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {ord.items && ord.items.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.85rem',
                          color: 'var(--text-title)',
                          padding: '0.35rem 0',
                          borderBottom: '1px solid #f4f4f5',
                        }}
                      >
                        <div>
                          <span><strong>{item.quantity}x</strong> {item.productName}</span>
                          <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem', fontSize: '0.75rem' }}>
                            ({item.size}, {item.sugar}, {item.ice})
                          </span>
                        </div>
                        <span style={{ fontWeight: 600 }}>{formatCurrency(item.subtotal)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {orders.length === 0 && !isLoading && !errorMessage && (
        <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <ShoppingBag size={42} color="var(--text-subtle)" style={{ marginBottom: '1rem' }} />
          <h3>{hasSearched ? 'No Matching Orders Found' : 'No Orders Yet'}</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            {hasSearched ? 'Check the order ID and try again.' : 'Place your first order from our menu to track it here.'}
          </p>
        </div>
      )}
    </div>
  );
}
