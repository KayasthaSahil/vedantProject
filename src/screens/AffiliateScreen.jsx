import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands } from '../data/mockData';

const CATEGORIES = ['All', 'Fashion', 'Electronics', 'Food', 'Travel', 'Beauty'];

export default function AffiliateScreen() {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const affiliateBrands = brands.filter(b => b.affiliate);
  const filtered = affiliateBrands
    .filter(b => activeCategory === 'All' || b.category === activeCategory)
    .filter(b => !search || b.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">Brand Deals</div>
      </div>

      {/* Search */}
      <div style={{ background: '#fff', padding: '10px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ background: 'var(--background)', borderRadius: 100, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'var(--text-muted)' }}>🔍</span>
          <input className="search-input" placeholder="Search brand deals..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ background: '#fff', borderBottom: '1px solid var(--border)', paddingTop: 10, paddingBottom: 10 }}>
        <div className="chip-row">
          {CATEGORIES.map(cat => (
            <button key={cat} className={`chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="screen-scroll no-nav">
        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(brand => (
            <div key={brand.id} className="card card-pad" style={{ cursor: 'pointer' }}
              onClick={() => navigate('AffiliateDetail', { brandId: brand.id })}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                <div className="logo-box">{brand.logo}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{brand.name}</div>
                  <div className="fc-gold" style={{ fontSize: 13 }}>
                    🪙 Earn up to {brand.affiliate.fcPer1k * 2} FC on ₹2,000
                  </div>
                </div>
                {brand.affiliate.expiry && (
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Exp: {brand.affiliate.expiry}</div>
                )}
              </div>
              {brand.affiliate.code && (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                  <div className="code-box" style={{ flex: 1, padding: '8px 12px' }}>
                    <span style={{ fontSize: 13 }}>{brand.affiliate.code}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Copy</span>
                  </div>
                </div>
              )}
              <button className="btn btn-primary btn-sm" style={{ fontSize: 13 }}
                onClick={e => { e.stopPropagation(); navigate('AffiliateDetail', { brandId: brand.id }); }}>
                Shop {brand.name} →
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">🏷️</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>No deals in this category</div>
              <button className="btn btn-outline" style={{ width: 'auto', margin: '0 auto' }} onClick={() => setActiveCategory('All')}>Show All</button>
            </div>
          )}
        </div>

        {/* Pro upsell */}
        {!state.user.isPro && (
          <div style={{ margin: '0 16px 24px' }}>
            <div style={{ background: 'linear-gradient(135deg, #F59E0B15, #D9770615)', border: '1.5px solid #F59E0B', borderRadius: 14, padding: '14px' }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>⭐ Earn 2× FC on every deal with Pro</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>Base users earn half the FC. Upgrade now.</div>
              <button className="btn btn-sm" style={{ background: '#F59E0B', color: '#fff', width: 'auto' }}
                onClick={() => navigate('Pro')}>
                See Pro Plans
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
