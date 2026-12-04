import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  CheckCircle,
  AlertTriangle,
  FolderTree,
  Bell,
  ChefHat,
  CheckCircle2,
  XCircle,
  TrendingUp,
  ArrowRight,
  RefreshCw,
  ShoppingBag,
  ExternalLink,
  Users
} from 'lucide-react';
import { adminApi } from '../services/api';
import { formatCurrency } from '../utils/currency';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = async () => {
    try {
      const [statsRes, prodRes, catRes, ordRes, popRes] = await Promise.all([
        adminApi.getDashboardStats().catch(() => null),
        adminApi.getAllProducts().catch(() => []),
        adminApi.getAllCategories().catch(() => []),
        adminApi.getAllOrders().catch(() => []),
        adminApi.getPopularProducts().catch(() => []),
      ]);

      setStats(statsRes);
      setProducts(Array.isArray(prodRes) ? prodRes : []);
      setCategories(Array.isArray(catRes) ? catRes : []);
      setOrders(Array.isArray(ordRes) ? ordRes : []);
      setPopularProducts(Array.isArray(popRes) ? popRes : []);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  // Computations
  const totalCustomers = stats?.totalCustomers ?? 0;
  const totalProducts = stats?.totalProducts ?? products.length;
  const availableProducts = stats?.availableProducts ?? products.filter((p) => p.isAvailable).length;
  const soldOutProducts = stats?.soldOutProducts ?? products.filter((p) => !p.isAvailable).length;
  const totalCategories = stats?.totalCategories ?? categories.length;

  const newOrders = stats?.newOrders ?? orders.filter((o) => o.status === 'NEW' || o.status === 'PENDING').length;
  const ordersPreparing = stats?.preparingOrders ?? orders.filter((o) => o.status === 'PREPARING' || o.status === 'CONFIRMED').length;
  const completedOrders = stats?.completedOrders ?? orders.filter((o) => o.status === 'DELIVERED').length;
  const cancelledOrders = stats?.cancelledOrders ?? orders.filter((o) => o.status === 'CANCELLED').length;

  const totalRevenue = stats?.totalRevenue !== undefined
    ? Number(stats.totalRevenue)
    : orders
        .filter((o) => o.status !== 'CANCELLED')
        .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 6);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW':
        return <span className="badge badge-warning">New</span>;
      case 'CONFIRMED':
        return <span className="badge badge-info">Confirmed</span>;
      case 'PREPARING':
        return <span className="badge badge-info" style={{ backgroundColor: '#fef3c7', color: '#b45309' }}>Preparing</span>;
      case 'READY':
        return <span className="badge badge-info" style={{ backgroundColor: '#e0e7ff', color: '#4338ca' }}>Ready</span>;
      case 'OUT_FOR_DELIVERY':
        return <span className="badge badge-info">Out For Delivery</span>;
      case 'DELIVERED':
        return <span className="badge badge-success">Delivered</span>;
      case 'CANCELLED':
        return <span className="badge badge-danger">Cancelled</span>;
      default:
        return <span className="badge badge-neutral">{status}</span>;
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <RefreshCw size={28} className="animate-spin" style={{ margin: '0 auto 1rem', display: 'block' }} />
        <span>Loading Store Operations Overview...</span>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Top Banner Action */}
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
            Store Performance &amp; Operations
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Real-time statistics across menu items, kitchen backlog, and live customer orders.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={handleRefresh}
            className="btn btn-secondary"
            title="Refresh Live Data"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <Link to="/admin/products" className="btn btn-primary">
            <Package size={16} />
            <span>Manage Products</span>
          </Link>
        </div>
      </div>

      {/* 8 Required Dashboard Metrics Grid */}
      <div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
          Key Shop Statistics
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          {/* Registered Customers */}
          <Link to="/admin/customers" className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Registered Customers</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669' }}>{totalCustomers}</div>
            </div>
          </Link>

          {/* 1. Total Products */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Products</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{totalProducts}</div>
            </div>
          </div>

          {/* 2. Available Products */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Available Products</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#059669' }}>{availableProducts}</div>
            </div>
          </div>

          {/* 3. Sold Out Products */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fff1f2', color: '#e11d48', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sold Out Products</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#e11d48' }}>{soldOutProducts}</div>
            </div>
          </div>

          {/* 4. Total Categories */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FolderTree size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Categories</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)' }}>{totalCategories}</div>
            </div>
          </div>

          {/* 5. New Orders */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fffbeb', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>New Orders</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#d97706' }}>{newOrders}</div>
            </div>
          </div>

          {/* 6. Orders Preparing */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f0fdf4', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChefHat size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Orders Preparing</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#16a34a' }}>{ordersPreparing}</div>
            </div>
          </div>

          {/* 7. Completed Orders */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f0fdfa', color: '#0d9488', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Completed Orders</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0d9488' }}>{completedOrders}</div>
            </div>
          </div>

          {/* 8. Cancelled Orders */}
          <div className="admin-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f8fafc', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <XCircle size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Cancelled Orders</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#64748b' }}>{cancelledOrders}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue & Quick Overview Bar */}
      <div
        className="admin-card"
        style={{
          background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem',
          padding: '1.5rem 2rem',
        }}
      >
        <div>
          <div style={{ fontSize: '0.85rem', color: '#a7f3d0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Total Store Sales Volume
          </div>
          <div style={{ fontSize: '2.25rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '0.25rem' }}>
            {formatCurrency(totalRevenue)}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#d1fae5', marginTop: '0.25rem' }}>
            Calculated across {orders.length} lifetime customer transactions
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link
            to="/admin/orders"
            style={{
              backgroundColor: '#ffffff',
              color: '#065f46',
              fontWeight: 700,
              padding: '0.65rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            <ShoppingBag size={17} />
            View Live Orders
          </Link>
        </div>
      </div>

      {/* Recent Orders & Popular Products 2-Column Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* Recent Orders Section */}
        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--admin-border)',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Recent Orders</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Latest incoming customer tickets</p>
            </div>
            <Link
              to="/admin/orders"
              style={{
                fontSize: '0.8rem',
                color: 'var(--primary)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              See All <ArrowRight size={14} />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No orders placed yet.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((ord) => (
                    <tr key={ord.id}>
                      <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>
                        {ord.orderNumber}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{ord.customerName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ord.customerPhone}</div>
                      </td>
                      <td style={{ fontWeight: 700 }}>
                        {formatCurrency(ord.totalAmount)}
                      </td>
                      <td>{getStatusBadge(ord.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Popular Products Showcase */}
        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--admin-border)',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Popular Items</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Featured drinks and cafe favorites</p>
            </div>
            <Link
              to="/admin/products"
              style={{
                fontSize: '0.8rem',
                color: 'var(--primary)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              Inventory <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {popularProducts.slice(0, 5).map((prod) => (
              <div
                key={prod.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.65rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #f1f5f9',
                }}
              >
                <img
                  src={prod.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=120'}
                  alt={prod.name}
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {prod.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {prod.category?.name || 'Drink'} • {formatCurrency(prod.price)}
                  </div>
                </div>
                <div>
                  {prod.isAvailable ? (
                    <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>In Stock</span>
                  ) : (
                    <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>Sold Out</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
