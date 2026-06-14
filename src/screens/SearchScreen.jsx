import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands, trendingBrands, recentSearches, categories } from '../data/mockData';

export default function SearchScreen() {
  const { navigate } = useNav();
  const { state } = useApp();
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? brands.filter(b => b.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const cardAdded = state.user.hasCard;
  const userCard = state.cards[0];

  return (
    <div style={{ background: 'var(--background)', minHeight: '100%' }}>
      {/* Search bar */}
      <div style={{ background: '#fff', padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'var(--background)', borderRadius: 100, padding: '0 14px', gap: 8 }}>
          <span style={{ fontSize: 16, color: 'var(--text-muted)' }}>🔍</span>
          <input
            className="search-input"
            placeholder="Search brands, products, or categories..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}>✕</button>
          )}
        </div>
      </div>

      <div className="screen-scroll no-nav" style={{ paddingBottom: 80 }}>
        {!query ? (
          <>
            {/* Recent */}
            <div style={{ padding: '16px 16px 8px' }}>
              <div className="label" style={{ marginBottom: 10 }}>Recent</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {recentSearches.map(b => (
                  <button key={b.brandId} className="chip" onClick={() => navigate('BrandDetail', { brandId: b.brandId })}>
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div style={{ padding: '8px 16px' }}>
              <div className="label" style={{ marginBottom: 10 }}>Trending</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {trendingBrands.map(b => (
                  <button key={b.brandId} className="chip" onClick={() => navigate('BrandDetail', { brandId: b.brandId })}>
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div style={{ padding: '8px 16px' }}>
              <div className="label" style={{ marginBottom: 10 }}>Categories</div>
              <div className="grid-2">
                {categories.map(c => (
                  <button key={c.name}
                    style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: '12px', display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer', fontFamily: 'Lato', fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}
                    onClick={() => { setQuery(c.name); }}>
                    <span style={{ fontSize: 22 }}>{c.emoji}</span> {c.name}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)', marginBottom: 8 }}>
              No results for "{query}"
            </div>
            <div className="text-muted">Try searching for a brand name like "Swiggy"<br />or a category like "food"</div>
            <div style={{ marginTop: 16 }}>
              <div className="label" style={{ marginBottom: 8 }}>Trending</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                {trendingBrands.map(b => (
                  <button key={b.brandId} className="chip" onClick={() => navigate('BrandDetail', { brandId: b.brandId })}>{b.name}</button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(brand => (
              <SearchResultCard key={brand.id} brand={brand} cardAdded={cardAdded} userCard={userCard}
                onTap={() => navigate('BrandDetail', { brandId: brand.id })}
                onGC={() => navigate('GCDetail', { brandId: brand.id })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SearchResultCard({ brand, cardAdded, userCard, onTap, onGC }) {
  const rowCount = [brand.gc, brand.ccOffer, brand.affiliate].filter(Boolean).length;
  const showBestSaving = rowCount >= 2;

  return (
    <div className="card card-pad" style={{ cursor: 'pointer' }} onClick={onTap}>
      <div className="row-between" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div className="logo-box">{brand.logo}</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: 0.5 }}>{brand.name.toUpperCase()}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{brand.category}</div>
          </div>
        </div>
      </div>

      {brand.gc && (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
          <span>🎁</span>
          <span style={{ color: 'var(--text-muted)', flex: 1 }}>Gift Card</span>
          <span className="fc-gold">Earn up to 🪙 {brand.gc.rates.upi * 10} FC/₹1k</span>
        </div>
      )}

      {brand.ccOffer ? (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
          <span>💳</span>
          {cardAdded ? (
            <span style={{ flex: 1, color: 'var(--text-primary)' }}>
              {brand.ccOffer.description}
              {brand.ccOffer.confidence === 'high'
                ? <span className="badge badge-success" style={{ marginLeft: 6 }}>✅ High</span>
                : <span className="badge badge-warning" style={{ marginLeft: 6 }}>⚠️ Medium</span>
              }
            </span>
          ) : (
            <span style={{ flex: 1, color: 'var(--text-muted)', fontStyle: 'italic' }}>Add your card to see CC offers</span>
          )}
        </div>
      ) : null}

      {brand.affiliate && (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, fontSize: 13 }}>
          <span>🏷️</span>
          <span style={{ color: 'var(--text-primary)', flex: 1 }}>{brand.affiliate.discount}</span>
          {brand.affiliate.expiry && <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>Exp: {brand.affiliate.expiry}</span>}
        </div>
      )}

      {showBestSaving && brand.pathData && (
        <>
          <div className="divider" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>
              💡 Best saving: ₹{brand.pathData.pathA || brand.pathData.pathB} on ₹{brand.pathData.onAmount}
            </div>
            <button className="btn btn-sm btn-outline" style={{ width: 'auto', padding: '6px 12px', fontSize: 12 }}
              onClick={e => { e.stopPropagation(); onTap(); }}>
              See How
            </button>
          </div>
        </>
      )}
    </div>
  );
}
