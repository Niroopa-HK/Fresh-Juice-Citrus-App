import React from 'react';
import { ArrowRight, Sparkles, Heart, ShieldCheck, Clock, MapPin, Phone, Star, Citrus, Flame } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

export default function Home({
  categories,
  products,
  popularProducts,
  bestSellers,
  onCustomize,
  setActivePage,
  setSelectedCategory,
}) {
  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setActivePage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderNow = () => {
    setActivePage('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '3rem' }}>
      {/* 1. Hero Section */}
      <Hero
        onOrderNow={handleOrderNow}
        onExploreMenu={() => {
          setSelectedCategory(null);
          setActivePage('menu');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 2. Browse Categories Section */}
      <section className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="section-badge">Explore Our Specialties</span>
          <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
            Freshness In Every Drop &amp; Sip
          </h2>
          <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>
            Choose from freshly squeezed juices, antioxidant fruit bowls, power smoothies, and cafe roasts.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '1rem',
        }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem 1rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
            >
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                overflow: 'hidden',
                backgroundColor: 'var(--primary-light)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}>
                <img
                  src={cat.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=200'}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-title)' }}>
                  {cat.name}
                </h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Popular Juices Section */}
      <section className="container">
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          <div>
            <span className="section-badge" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent)' }}>
              <Star size={14} /> Customer Favorites
            </span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
              Popular Juices &amp; Sips
            </h2>
          </div>
          <button
            onClick={() => { setSelectedCategory(null); setActivePage('menu'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--primary)',
              fontWeight: 700,
              fontSize: '0.95rem',
            }}
          >
            <span>View All ({products.length})</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {popularProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} onCustomize={onCustomize} />
          ))}
        </div>
      </section>

      {/* 4. Best Sellers Showcase */}
      <section style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        paddingTop: '3.5rem',
        paddingBottom: '3.5rem',
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2rem',
          }}>
            <div>
              <span className="section-badge" style={{ backgroundColor: '#fef3c7', color: '#b45309' }}>
                <Flame size={14} /> Top Rated
              </span>
              <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                Best Sellers of the Week
              </h2>
            </div>
            <button
              onClick={() => { setSelectedCategory(null); setActivePage('menu'); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--primary)',
                fontWeight: 700,
                fontSize: '0.95rem',
              }}
            >
              <span>See Full Menu</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            {bestSellers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} onCustomize={onCustomize} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Us / Our Philosophy */}
      <section className="container">
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          padding: 'clamp(2rem, 5vw, 3.5rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          boxShadow: 'var(--shadow-md)',
        }}>
          <div>
            <span className="section-badge">About Us</span>
            <h2 className="section-title" style={{ marginTop: '0.6rem', marginBottom: '1.25rem' }}>
              We Believe in Pure, Unaltered Nutrition.
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              At <strong>Citrus &amp; Bean</strong>, every beverage is made from whole fruits sourced directly from verified organic orchards. We never add artificial syrups, concentrates, or preservatives.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Whether you want an invigorating Valencia orange juice after your morning jog, an antioxidant-rich smoothie bowl, or a rich iced caramel macchiato to fuel your workday, we custom-blend each drink to your exact sugar and ice preferences.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-title)' }}>100% Hygenic</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sanitized prep counters</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--accent-light)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Heart size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-title)' }}>Cold-Pressed</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Retains living enzymes</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&auto=format&fit=crop&q=80"
              alt="Fresh fruit bowl presentation"
              style={{
                width: '100%',
                maxHeight: '380px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
              }}
            />
          </div>
        </div>
      </section>

      {/* 6. Contact / Location & Hours Banner */}
      <section className="container">
        <div style={{
          background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(2rem, 4vw, 3rem)',
          color: '#ffffff',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
          boxShadow: '0 10px 25px rgba(5, 150, 105, 0.3)',
        }}>
          <div>
            <span style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.25rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              Come Visit Us
            </span>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
              Freshness You Can Taste.
            </h3>
            <p style={{ opacity: 0.9, fontSize: '1rem', lineHeight: 1.6 }}>
              Drop by for a refreshing break or order straight to your doorstep in minutes.
            </p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(8px)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <MapPin size={20} color="#6ee7b7" />
              <span style={{ fontSize: '0.925rem' }}>104 Orchard Green Lane, Greenfield Market</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Clock size={20} color="#6ee7b7" />
              <span style={{ fontSize: '0.925rem' }}>Open Daily: 8:00 AM – 10:30 PM</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Phone size={20} color="#6ee7b7" />
              <span style={{ fontSize: '0.925rem' }}>Order Hotline: +91 98765 43210</span>
            </div>

            <button
              onClick={handleOrderNow}
              style={{
                marginTop: '0.5rem',
                backgroundColor: '#ffffff',
                color: 'var(--primary)',
                fontWeight: 700,
                padding: '0.75rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <span>Order Online Now</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
