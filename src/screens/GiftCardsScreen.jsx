import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands, gcCategories } from '../data/mockData';

export default function GiftCardsScreen({ params }) {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const [activeCategory, setActiveCategory] = useState(params?.category || 'All');

  const gcBrands = brands.filter(b => b.gc);
  const filtered = activeCategory === 'All'
    ? gcBrands
    : gcBrands.filter(b => b.category === activeCategory);

  const categoryEmojis = { Food: '🍕', Shopping: '🛍️', Travel: '✈️', Electronics: '📱', Beauty: '💄', Entertainment: '🎬', Fuel: '⛽', Grocery: '🥬' };

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">Gift Cards</div>
      </div>

      {/* Category hero */}
      {activeCategory !== 'All' && (
        <div style={{ background: 'linear-gradient(135deg, #0D9488, #0F766E)', padding: '20px 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 6 }}>{categoryEmojis[activeCategory] || '🎁'}</div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>{activeCategory} Gift Cards</div>
        </div>
      )}

      {/* Category tabs */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--border)', paddingTop: 12, paddingBottom: 12 }}>
        <div className="chip-row">
          {gcCategories.map(cat => (
            <button key={cat} className={`chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll no-nav">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎁</div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 8 }}>No gift cards in this category yet</div>
            <button className="btn btn-outline" style={{ width: 'auto', margin: '0 auto' }} onClick={() => setActiveCategory('All')}>Show All</button>
          </div>
        ) : (
          <div style={{ padding: '16px' }}>
            <div className="grid-2">
              {filtered.map(brand => (
                <div key={brand.id} className="card card-pad" style={{ cursor: 'pointer' }}
                  onClick={() => navigate('GCDetail', { brandId: brand.id })}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>{brand.logo}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: 'var(--text-primary)' }}>{brand.name}</div>
                  <div className="fc-gold" style={{ fontSize: 13 }}>🪙 {brand.gc.rates.upi * 10} FC/₹1k</div>
                  {!state.user.isPro && (
                    <div style={{ fontSize: 11, color: 'var(--warning)', marginTop: 3 }}>
                      ⭐ Pro: {brand.gc.rates.upi * 20} FC
                    </div>
                  )}
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
                    via UPI
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
