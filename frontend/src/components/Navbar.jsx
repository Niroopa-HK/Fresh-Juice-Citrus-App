import React, { useState } from 'react';
import { ShoppingBag, Citrus, Menu as MenuIcon, X, User, LogOut, LogIn, UserPlus, ClipboardList } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ activePage, setActivePage }) {
  const { cartCount, setIsDrawerOpen } = useCart();
  const { customer, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Juice & Cafe Menu' },
    { id: 'track', label: 'Track Orders' },
    ...(isAuthenticated ? [{ id: 'my-orders', label: 'My Orders' }] : []),
  ];

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    if (activePage === 'profile' || activePage === 'my-orders' || activePage === 'checkout') {
      setActivePage('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const firstName = customer?.name ? customer.name.split(' ')[0] : 'Account';

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px',
        gap: '0.75rem',
      }}>
        {/* Logo */}
        <div
          onClick={() => handleNavClick('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', flexShrink: 0 }}
        >
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #f97316 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 4px 10px rgba(5, 150, 105, 0.25)',
          }}>
            <Citrus size={26} strokeWidth={2.2} />
          </div>
          <div>
            <div style={{
              fontWeight: 800,
              fontSize: '1.25rem',
              color: 'var(--text-title)',
              letterSpacing: '-0.02em',
              lineHeight: 1.15
            }}>
              Citrus <span style={{ color: 'var(--primary)' }}>&</span> Bean
            </div>
            <div style={{
              fontSize: '0.75rem',
              color: 'var(--accent)',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}>
              Fresh Juice &amp; Artisan Cafe
            </div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: '1.5rem',
        }} className="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                fontSize: '0.95rem',
                fontWeight: activePage === link.id ? 700 : 500,
                color: activePage === link.id ? 'var(--primary)' : 'var(--text-body)',
                position: 'relative',
                padding: '0.5rem 0',
                whiteSpace: 'nowrap',
              }}
            >
              {link.label}
              {activePage === link.id && (
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  backgroundColor: 'var(--primary)',
                  borderRadius: '2px',
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {/* Customer Auth Controls (Desktop) */}
          <div className="desktop-auth" style={{ display: 'none', alignItems: 'center', gap: '0.5rem' }}>
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => handleNavClick('profile')}
                  style={{
                    padding: '0.45rem 0.9rem',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: activePage === 'profile' ? 'var(--primary)' : 'var(--primary-light)',
                    color: activePage === 'profile' ? '#ffffff' : 'var(--primary)',
                  }}
                  title="Customer Profile"
                >
                  <User size={15} />
                  <span>{firstName}</span>
                </button>
                <button
                  onClick={handleLogout}
                  style={{
                    padding: '0.45rem 0.75rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border-color)',
                    color: '#b91c1c',
                    backgroundColor: '#fff',
                  }}
                  title="Sign Out"
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavClick('login')}
                  className="btn-secondary"
                  style={{
                    padding: '0.45rem 0.9rem',
                    fontSize: '0.85rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </button>
                <button
                  onClick={() => handleNavClick('register')}
                  className="btn-primary"
                  style={{
                    padding: '0.45rem 0.95rem',
                    fontSize: '0.85rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  <UserPlus size={15} />
                  <span>Register</span>
                </button>
              </>
            )}
          </div>

          {/* Cart Trigger */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
            title="Open Cart"
          >
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--accent)',
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: 700,
                minWidth: '22px',
                height: '22px',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
                boxShadow: '0 2px 6px rgba(249, 115, 22, 0.4)',
                border: '2px solid #fff'
              }}>
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
            className="mobile-hamburger"
          >
            {mobileMenuOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#fff',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem 1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
        }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                textAlign: 'left',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: activePage === link.id ? 'var(--primary-light)' : 'transparent',
                color: activePage === link.id ? 'var(--primary)' : 'var(--text-title)',
                fontWeight: activePage === link.id ? 700 : 500,
                fontSize: '1rem',
              }}
            >
              {link.label}
            </button>
          ))}

          <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.25rem 0' }} />

          {isAuthenticated ? (
            <>
              <button
                onClick={() => handleNavClick('profile')}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: activePage === 'profile' ? 'var(--primary-light)' : 'var(--bg-subtle)',
                  color: 'var(--text-title)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <User size={18} color="var(--primary)" />
                <span>My Profile ({customer?.name})</span>
              </button>
              <button
                onClick={() => handleNavClick('my-orders')}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-title)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <ClipboardList size={18} color="var(--primary)" />
                <span>My Orders</span>
              </button>
              <button
                onClick={handleLogout}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#fef2f2',
                  color: '#b91c1c',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button onClick={() => handleNavClick('login')} className="btn-secondary" style={{ width: '100%' }}>
                <LogIn size={16} /> Sign In
              </button>
              <button onClick={() => handleNavClick('register')} className="btn-primary" style={{ width: '100%' }}>
                <UserPlus size={16} /> Register
              </button>
            </div>
          )}
        </div>
      )}

      {/* Responsive media styling */}
      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .desktop-auth { display: flex !important; }
          .mobile-hamburger { display: none !important; }
        }
        @media (max-width: 480px) {
          .hide-on-mobile { display: none; }
        }
      `}</style>
    </header>
  );
}
