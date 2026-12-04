import React from 'react';
import { Settings, Store, Clock, Phone, MapPin, ShieldCheck, Database, Server, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { currentUser } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px' }}>
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
          Store Configuration &amp; Administration
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Cafe operating parameters, owner credentials, and backend architecture details.
        </p>
      </div>

      {/* Store Profile Card */}
      <div className="admin-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--admin-border)' }}>
          <Store size={20} color="var(--primary)" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Store Profile</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
          <div>
            <label className="form-label">Shop Name</label>
            <input type="text" className="form-control" defaultValue="Fresh Juice & Cafe" disabled />
          </div>

          <div>
            <label className="form-label">Customer Hotline</label>
            <input type="text" className="form-control" defaultValue="+1 (555) 438-5842" disabled />
          </div>

          <div>
            <label className="form-label">Operating Hours</label>
            <input type="text" className="form-control" defaultValue="Mon - Sun: 7:00 AM - 10:00 PM" disabled />
          </div>

          <div>
            <label className="form-label">Default Currency</label>
            <input type="text" className="form-control" defaultValue="INR (₹)" disabled />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label className="form-label">Shop Location / Kitchen Address</label>
            <input type="text" className="form-control" defaultValue="742 Citrus Boulevard, Suite 100, Sunshine District" disabled />
          </div>
        </div>
      </div>

      {/* Admin Account Card */}
      <div className="admin-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--admin-border)' }}>
          <ShieldCheck size={20} color="#2563eb" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>Administrator Session</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
          <div>
            <label className="form-label">Account Name</label>
            <input type="text" className="form-control" value={currentUser?.name || 'Shop Admin'} disabled />
          </div>

          <div>
            <label className="form-label">Admin Email</label>
            <input type="text" className="form-control" value={currentUser?.email || 'admin@freshjuice.com'} disabled />
          </div>

          <div>
            <label className="form-label">Authorization Role</label>
            <input type="text" className="form-control" value={currentUser?.role || 'ROLE_ADMIN'} disabled />
          </div>

          <div>
            <label className="form-label">Security Protocol</label>
            <input type="text" className="form-control" value="Bearer Token Authorization" disabled />
          </div>
        </div>
      </div>

      {/* System Architecture Architecture */}
      <div className="admin-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--admin-border)' }}>
          <Server size={20} color="#7c3aed" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>System &amp; Network Nodes</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>ADMIN FRONTEND</div>
            <div style={{ fontWeight: 700, color: '#0f172a', marginTop: '0.25rem' }}>http://localhost:5174</div>
            <div style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.2rem' }}>● Active (This App)</div>
          </div>

          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>CUSTOMER FRONTEND</div>
            <div style={{ fontWeight: 700, color: '#0f172a', marginTop: '0.25rem' }}>http://localhost:5173</div>
            <div style={{ fontSize: '0.75rem', color: '#2563eb', marginTop: '0.2rem' }}>● Dedicated Customer Store</div>
          </div>

          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>SPRING BOOT BACKEND</div>
            <div style={{ fontWeight: 700, color: '#0f172a', marginTop: '0.25rem' }}>http://localhost:8080/api</div>
            <div style={{ fontSize: '0.75rem', color: '#7c3aed', marginTop: '0.2rem' }}>● Shared REST Endpoints</div>
          </div>

          <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid #f1f5f9' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>PERSISTENCE LAYER</div>
            <div style={{ fontWeight: 700, color: '#0f172a', marginTop: '0.25rem' }}>fresh_juice_db</div>
            <div style={{ fontSize: '0.75rem', color: '#d97706', marginTop: '0.2rem' }}>● MySQL 8.0 / JPA</div>
          </div>
        </div>
      </div>
    </div>
  );
}
