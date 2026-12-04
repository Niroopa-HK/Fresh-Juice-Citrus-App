import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Phone,
  MapPin,
  RefreshCw,
  Eye,
  X,
  AlertCircle,
  Truck,
  Store
} from 'lucide-react';
import { adminApi } from '../services/api';
import { formatCurrency } from '../utils/currency';

const ALL_STATUSES = [
  'NEW',
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'READY',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED',
];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAllOrders();
      setOrders(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error('Failed to load orders:', err);
      showToast('Error loading orders: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const updated = await adminApi.updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(updated);
      }
      showToast(`Order status updated to "${newStatus}"`);
    } catch (err) {
      alert('Failed to update order status: ' + err.message);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesTab = activeTab === 'ALL' || o.status === activeTab;
    const matchesSearch =
      searchTerm.trim() === '' ||
      o.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerPhone?.includes(searchTerm.trim());

    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW':
        return <span className="badge badge-warning">New Order</span>;
      case 'CONFIRMED':
        return <span className="badge badge-info">Confirmed</span>;
      case 'PREPARING':
        return <span className="badge badge-info" style={{ backgroundColor: '#fef3c7', color: '#b45309' }}>Preparing Fresh</span>;
      case 'READY':
        return <span className="badge badge-info" style={{ backgroundColor: '#e0e7ff', color: '#4338ca' }}>Ready</span>;
      case 'OUT_FOR_DELIVERY':
        return <span className="badge badge-info" style={{ backgroundColor: '#ecfeff', color: '#0891b2' }}>Out for Delivery</span>;
      case 'DELIVERED':
        return <span className="badge badge-success">Delivered</span>;
      case 'CANCELLED':
        return <span className="badge badge-danger">Cancelled</span>;
      default:
        return <span className="badge badge-neutral">{status}</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Toast Alert */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            zIndex: 1100,
            fontSize: '0.875rem',
            border: '1px solid #334155',
          }}
        >
          <CheckCircle size={18} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
            Customer Orders Pipeline ({orders.length})
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Track live customer orders, manage kitchen status, and update dispatch stages.
          </p>
        </div>

        <button onClick={loadOrders} className="btn btn-secondary">
          <RefreshCw size={16} />
          <span>Refresh Tickets</span>
        </button>
      </div>

      {/* Status Tabs Bar */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '0.25rem',
        }}
      >
        <button
          onClick={() => setActiveTab('ALL')}
          className={`btn ${activeTab === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
        >
          All ({orders.length})
        </button>
        {ALL_STATUSES.map((st) => {
          const count = orders.filter((o) => o.status === st).length;
          return (
            <button
              key={st}
              onClick={() => setActiveTab(st)}
              className={`btn ${activeTab === st ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
            >
              {st} ({count})
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="admin-card" style={{ padding: '0.85rem 1.25rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search by order ID (e.g. FJ-5301), customer name, or phone number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '38px' }}
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <RefreshCw size={24} className="animate-spin" style={{ margin: '0 auto 0.5rem', display: 'block' }} />
            <span>Loading orders...</span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No orders found under current filter.
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Order Type</th>
                <th>Items Summary</th>
                <th>Total</th>
                <th>Order Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((ord) => (
                <tr key={ord.id}>
                  {/* Order ID */}
                  <td>
                    <span style={{ fontWeight: 800, color: 'var(--primary)', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                      {ord.orderNumber}
                    </span>
                  </td>

                  {/* Customer */}
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{ord.customerName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Phone size={12} /> {ord.customerPhone}
                    </div>
                  </td>

                  {/* Order Type */}
                  <td>
                    <span className="badge badge-neutral" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      {ord.orderType === 'STORE_PICKUP' ? (
                        <>
                          <Store size={13} color="#059669" /> Pickup
                        </>
                      ) : (
                        <>
                          <Truck size={13} color="#2563eb" /> Delivery
                        </>
                      )}
                    </span>
                  </td>

                  {/* Items */}
                  <td>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', maxWidth: '240px' }}>
                      {ord.items && ord.items.length > 0 ? (
                        ord.items.map((it, idx) => (
                          <div key={idx} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {it.quantity}x {it.productName} ({it.size || 'M'})
                          </div>
                        ))
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>Items loaded</span>
                      )}
                    </div>
                  </td>

                  {/* Total */}
                  <td>
                    <span style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                      {formatCurrency(ord.totalAmount)}
                    </span>
                  </td>

                  {/* Order Date */}
                  <td>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {ord.createdAt ? new Date(ord.createdAt).toLocaleDateString() : 'Today'}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                      {ord.createdAt ? new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </div>
                  </td>

                  {/* Current Status Dropdown */}
                  <td>
                    <select
                      className="form-control"
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                      style={{
                        padding: '0.35rem 0.6rem',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor:
                          ord.status === 'DELIVERED'
                            ? '#ecfdf5'
                            : ord.status === 'CANCELLED'
                            ? '#fff1f2'
                            : ord.status === 'NEW'
                            ? '#fffbeb'
                            : '#eff6ff',
                        color:
                          ord.status === 'DELIVERED'
                            ? '#047857'
                            : ord.status === 'CANCELLED'
                            ? '#b91c1c'
                            : ord.status === 'NEW'
                            ? '#b45309'
                            : '#1d4ed8',
                        borderColor: 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* Actions */}
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => setSelectedOrder(ord)}
                      className="btn btn-secondary"
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
                      title="View Full Ticket"
                    >
                      <Eye size={14} />
                      <span>Details</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '640px' }}>
            <div
              style={{
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid var(--admin-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  Order #{selectedOrder.orderNumber}
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Placed {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : 'Recently'}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                style={{ color: '#94a3b8', padding: '0.25rem' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Customer and Delivery info */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  padding: '1rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--admin-border)',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>CUSTOMER</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                    {selectedOrder.customerName}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    📞 {selectedOrder.customerPhone}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>TYPE &amp; PAYMENT</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                    {selectedOrder.orderType}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {selectedOrder.paymentMethod || 'Cash On Delivery'}
                  </div>
                </div>

                {selectedOrder.deliveryAddressText && (
                  <div style={{ gridColumn: 'span 2' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>DELIVERY ADDRESS</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                      📍 {selectedOrder.deliveryAddressText}
                    </div>
                  </div>
                )}

                {selectedOrder.specialInstructions && (
                  <div style={{ gridColumn: 'span 2' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>SPECIAL INSTRUCTIONS</div>
                    <div style={{ fontSize: '0.85rem', color: '#b45309', marginTop: '0.2rem' }}>
                      💬 "{selectedOrder.specialInstructions}"
                    </div>
                  </div>
                )}
              </div>

              {/* Items Breakdown with Customizations */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem' }}>
                  Ordered Items &amp; Drink Customizations
                </h4>
                <div style={{ border: '1px solid var(--admin-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                  {selectedOrder.items && selectedOrder.items.length > 0 ? (
                    selectedOrder.items.map((it, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '0.75rem 1rem',
                          borderBottom: idx < selectedOrder.items.length - 1 ? '1px solid #f1f5f9' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>
                            {it.quantity}x {it.productName}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.15rem' }}>
                            Size: <strong>{it.size || 'Medium'}</strong> • Sugar: <strong>{it.sugar || 'Normal'}</strong> • Ice: <strong>{it.ice || 'Normal'}</strong>
                          </div>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                          {formatCurrency(it.subtotal != null ? it.subtotal : Number(it.price || 0) * Number(it.quantity || 0))}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No items attached.
                    </div>
                  )}
                </div>
              </div>

              {/* Total Summary */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--admin-border)',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Bill Amount</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
                    {formatCurrency(selectedOrder.totalAmount)}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Status:</label>
                  <select
                    className="form-control"
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value)}
                    style={{ fontWeight: 700, width: '180px' }}
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
