import React, { useState, useMemo } from 'react';
import { Search, X, SlidersHorizontal, Citrus, Sparkles, Filter } from 'lucide-react';
import CategoryBar from '../components/CategoryBar';
import ProductCard from '../components/ProductCard';

export default function MenuPage({
  categories,
  products,
  selectedCategory,
  setSelectedCategory,
  onCustomize,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'POPULAR' | 'BESTSELLER'

  // Filter products by selectedCategory, searchQuery, and filterType
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory && (!p.category || p.category.id !== selectedCategory)) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.description && p.description.toLowerCase().includes(q);
        const matchesCat = p.category && p.category.name.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      // Filter type
      if (filterType === 'POPULAR' && !p.isPopular) return false;
      if (filterType === 'BESTSELLER' && !p.isBestSeller) return false;

      return true;
    });
  }, [products, selectedCategory, searchQuery, filterType]);

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <span className="section-badge">Crafted Fresh Daily</span>
        <h1 className="section-title" style={{ marginTop: '0.4rem' }}>
          Juice &amp; Cafe Menu
        </h1>
        <p className="section-subtitle">
          Explore pure juices, smoothies, creamy milkshakes, artisan mocktails, coffee, and delicious snacks.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
      }}>
        {/* Search Input */}
        <div style={{
          position: 'relative',
          flex: '1 1 300px',
          maxWidth: '460px',
        }}>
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
            placeholder="Search orange, mango shake, mojito, latte..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{
              paddingLeft: '2.6rem',
              paddingRight: searchQuery ? '2.5rem' : '1rem',
              borderRadius: 'var(--radius-full)',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-subtle)',
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Tags: All, Popular, Bestsellers */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setFilterType('ALL')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: 600,
              backgroundColor: filterType === 'ALL' ? 'var(--text-title)' : '#ffffff',
              color: filterType === 'ALL' ? '#ffffff' : 'var(--text-body)',
              border: '1px solid var(--border-color)',
            }}
          >
            All Items
          </button>
          <button
            onClick={() => setFilterType('POPULAR')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: 600,
              backgroundColor: filterType === 'POPULAR' ? 'var(--primary)' : '#ffffff',
              color: filterType === 'POPULAR' ? '#ffffff' : 'var(--text-body)',
              border: `1px solid ${filterType === 'POPULAR' ? 'var(--primary)' : 'var(--border-color)'}`,
            }}
          >
            ★ Popular
          </button>
          <button
            onClick={() => setFilterType('BESTSELLER')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: 600,
              backgroundColor: filterType === 'BESTSELLER' ? 'var(--accent)' : '#ffffff',
              color: filterType === 'BESTSELLER' ? '#ffffff' : 'var(--text-body)',
              border: `1px solid ${filterType === 'BESTSELLER' ? 'var(--accent)' : 'var(--border-color)'}`,
            }}
          >
            🔥 Best Sellers
          </button>
        </div>
      </div>

      {/* Category Navigation Pills */}
      <div style={{ marginBottom: '2.5rem' }}>
        <CategoryBar
          categories={categories}
          selectedCategoryId={selectedCategory}
          onSelectCategory={(id) => setSelectedCategory(id)}
        />
      </div>

      {/* Results Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
      }}>
        <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Showing <span style={{ color: 'var(--text-title)', fontWeight: 800 }}>{filteredProducts.length}</span>{' '}
          {activeCategoryObj ? activeCategoryObj.name : 'items'}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>

        {(selectedCategory || searchQuery || filterType !== 'ALL') && (
          <button
            onClick={() => {
              setSelectedCategory(null);
              setSearchQuery('');
              setFilterType('ALL');
            }}
            style={{
              fontSize: '0.85rem',
              color: 'var(--primary)',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '4rem 1rem',
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
        }}>
          <Citrus size={48} color="var(--text-subtle)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-title)', marginBottom: '0.5rem' }}>
            No beverages or snacks found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Try searching for another flavor or reset your category filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory(null);
              setSearchQuery('');
              setFilterType('ALL');
            }}
            className="btn-primary"
          >
            Show All Menu Items
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}>
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onCustomize={onCustomize} />
          ))}
        </div>
      )}
    </div>
  );
}
