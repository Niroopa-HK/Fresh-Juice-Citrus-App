import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Shield, Calendar, ShoppingBag, Lock, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function ProfilePage({ setActivePage }) {
  const { customer, isAuthenticated, refreshProfile, updateProfile, logout } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: customer?.name || '',
    phone: customer?.phone || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [profileStatus, setProfileStatus] = useState({ type: '', message: '' });
  const [passwordStatus, setPasswordStatus] = useState({ type: '', message: '' });
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      refreshProfile()
        .then((p) => {
          if (p) {
            setProfileForm({ name: p.name || '', phone: p.phone || '' });
          }
        })
        .catch(() => {});
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: '4.5rem 1rem', textAlign: 'center', maxWidth: '500px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
          Sign In to View Your Profile
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Access your account information, saved mobile number, and order history.
        </p>
        <button onClick={() => setActivePage('login')} className="btn-primary">
          Sign In
        </button>
      </div>
    );
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setProfileStatus({ type: '', message: '' });
    if (!profileForm.name.trim() || profileForm.name.trim().length < 2) {
      setProfileStatus({ type: 'error', message: 'Full name must be at least 2 characters.' });
      return;
    }
    if (!/^[0-9+\-\s]{7,20}$/.test(profileForm.phone.trim())) {
      setProfileStatus({ type: 'error', message: 'Please enter a valid mobile number (7-20 digits).' });
      return;
    }

    setIsSavingProfile(true);
    try {
      await updateProfile({ name: profileForm.name.trim(), phone: profileForm.phone.trim() });
      setProfileStatus({ type: 'success', message: 'Profile updated successfully.' });
    } catch (err) {
      setProfileStatus({ type: 'error', message: err.message || 'Could not update profile.' });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordStatus({ type: '', message: '' });

    if (!passwordForm.currentPassword) {
      setPasswordStatus({ type: 'error', message: 'Current password is required.' });
      return;
    }
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
      setPasswordStatus({ type: 'error', message: 'New password must be at least 6 characters.' });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setIsSavingPassword(true);
    try {
      await api.changeMyPassword(passwordForm);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPasswordStatus({ type: 'success', message: 'Password updated successfully.' });
    } catch (err) {
      setPasswordStatus({ type: 'error', message: err.message || 'Failed to update password.' });
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4.5rem', maxWidth: '920px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <span className="section-badge">Customer Account</span>
          <h1 className="section-title" style={{ marginTop: '0.4rem' }}>
            My Profile
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={() => setActivePage('my-orders')} className="btn-secondary">
            <ShoppingBag size={16} /> My Orders ({customer?.totalOrders ?? 0})
          </button>
          <button
            onClick={() => {
              logout();
              setActivePage('home');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.7rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              fontWeight: 700,
              fontSize: '0.9rem',
            }}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>

      {/* Summary Banner */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          padding: '1.75rem',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 800,
            }}
          >
            {customer?.name ? customer.name.charAt(0).toUpperCase() : 'C'}
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-title)' }}>{customer?.name}</h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{customer?.email}</div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem', flexWrap: 'wrap' }}>
              <span className="badge badge-green">
                <Shield size={12} /> Verified Customer
              </span>
              {customer?.createdAt && (
                <span className="badge badge-gray">
                  <Calendar size={12} /> Joined {new Date(customer.createdAt).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Orders Placed</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
            {customer?.totalOrders ?? 0}
          </div>
        </div>
      </div>

      {/* Forms Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem',
          alignItems: 'start',
        }}
      >
        {/* Personal Info Form */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-color)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '1.25rem' }}>
            Personal Details
          </h3>

          {profileStatus.message && (
            <div
              style={{
                backgroundColor: profileStatus.type === 'success' ? 'var(--primary-light)' : '#fef2f2',
                border: `1px solid ${profileStatus.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
                color: profileStatus.type === 'success' ? '#065f46' : '#b91c1c',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {profileStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{profileStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile}>
            <div className="form-group">
              <label className="form-label">
                <User size={13} style={{ display: 'inline', marginRight: '6px' }} />
                Full Name
              </label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Mail size={13} style={{ display: 'inline', marginRight: '6px' }} />
                Email Address
              </label>
              <input
                type="email"
                value={customer?.email || ''}
                disabled
                className="form-input"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Phone size={13} style={{ display: 'inline', marginRight: '6px' }} />
                Mobile Number
              </label>
              <input
                type="tel"
                required
                value={profileForm.phone}
                onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                className="form-input"
              />
            </div>

            <button type="submit" disabled={isSavingProfile} className="btn-primary" style={{ width: '100%' }}>
              {isSavingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Security / Change Password Form */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-color)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-title)', marginBottom: '1.25rem' }}>
            Change Password
          </h3>

          {passwordStatus.message && (
            <div
              style={{
                backgroundColor: passwordStatus.type === 'success' ? 'var(--primary-light)' : '#fef2f2',
                border: `1px solid ${passwordStatus.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
                color: passwordStatus.type === 'success' ? '#065f46' : '#b91c1c',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {passwordStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{passwordStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword}>
            <div className="form-group">
              <label className="form-label">
                <Lock size={13} style={{ display: 'inline', marginRight: '6px' }} />
                Current Password
              </label>
              <input
                type="password"
                required
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
                className="form-input"
                autoComplete="current-password"
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                required
                placeholder="Minimum 6 characters"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
                className="form-input"
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                required
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                className="form-input"
                autoComplete="new-password"
              />
            </div>

            <button type="submit" disabled={isSavingPassword} className="btn-secondary" style={{ width: '100%' }}>
              {isSavingPassword ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
