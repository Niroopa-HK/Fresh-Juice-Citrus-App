import React from 'react';
import { Citrus, GlassWater, Coffee, Sandwich, Sparkles, Flame, Apple, Layers } from 'lucide-react';

const categoryIcons = {
  'Fresh Juices': Citrus,
  'Milkshakes': GlassWater,
  'Smoothies': Apple,
  'Fruit Bowls': Sparkles,
  'Mocktails': Flame,
  'Coffee': Coffee,
  'Snacks': Sandwich,
};

export default function CategoryBar({ categories, selectedCategoryId, onSelectCategory }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem',
      overflowX: 'auto',
      paddingBottom: '0.5rem',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    }}>
      {/* "All Menu" Option */}
      <button
        type="button"
        onClick={() => onSelectCategory(null)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.6rem 1.15rem',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.9rem',
          fontWeight: 700,
          whiteSpace: 'nowrap',
          border: `1.5px solid ${selectedCategoryId === null ? 'var(--primary)' : 'var(--border-color)'}`,
          backgroundColor: selectedCategoryId === null ? 'var(--primary)' : '#ffffff',
          color: selectedCategoryId === null ? '#ffffff' : 'var(--text-title)',
          boxShadow: selectedCategoryId === null ? '0 4px 10px var(--primary-glow)' : 'var(--shadow-sm)',
          cursor: 'pointer',
        }}
      >
        <Layers size={16} />
        <span>All Items</span>
      </button>

      {/* Dynamic Categories */}
      {categories.map((cat) => {
        const IconComponent = categoryIcons[cat.name] || Citrus;
        const isSelected = selectedCategoryId === cat.id;

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1.15rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.9rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              border: `1.5px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
              backgroundColor: isSelected ? 'var(--primary)' : '#ffffff',
              color: isSelected ? '#ffffff' : 'var(--text-title)',
              boxShadow: isSelected ? '0 4px 10px var(--primary-glow)' : 'var(--shadow-sm)',
              cursor: 'pointer',
            }}
          >
            <IconComponent size={16} />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
