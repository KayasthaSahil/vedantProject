import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { brands, cardCatalog } from '../data/mockData';

export default function CardOffersScreen({ params }) {
  const { navigate, goBack } = useNav();
  const card = cardCatalog.find(c => c.id === params.cardId);
  if (!card) return null;

  const [search, setSearch] = useState('');

  const cardBrands = brands.filter(b => b.ccOffer?.cardId === params.cardId || b.gc);
  const filtered = search
    ? cardBrands.filter(b => b.name.toLowerCase().includes(search.toLowerCase()))
    : cardBrands;

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">{card.name} — Offers</div>
      </div>

      {/* Search */}
      <div style={{ background: '#fff', padding: '10px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ background: 'var(--background)', borderRadius: 100, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: 'var(--text-muted)' }}>🔍</span>
          <input className="search-input" placeholder="Filter by brand..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="screen-scroll no-nav">
        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(brand => {
            const hasOffer = brand.ccOffer?.cardId === params.cardId;
            const hasGC = !!brand.gc;
            const hasAffiliate = !!brand.affiliate;

            return (
              <div key={brand.id} className="card card-pad">
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                  <div className="logo-box">{brand.logo}</div>
                  <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: 0.5 }}>{brand.name.toUpperCase()}</div>
                </div>

                {/* CC Offer */}
                {hasOffer ? (
                  <div style={{ background: 'var(--primary-light)', borderRadius: 8, padding: '10px 12px', marginBottom: 8 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-dark)', marginBottom: 2 }}>
                      💳 {brand.ccOffer.description}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span>Valid: {brand.ccOffer.validTill}</span>
                      {brand.ccOffer.confidence === 'high'
                        ? <span className="badge badge-success">✅ High</span>
                        : <span className="badge badge-warning">⚠️ Medium</span>}
                    </div>
                  </div>
                ) : (
                  <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 8 }}>
                    💳 No current CC offer on {card.bank}
                  </div>
                )}

                {/* GC option */}
                {hasGC && (
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, marginBottom: 8 }}>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      🎁 {brand.name} GC available — earn <span className="fc-gold">🪙 {brand.gc.rates.upi * 10} FC/₹1k</span>
                    </div>
                  </div>
                )}

                {/* Affiliate option */}
                {hasAffiliate && (
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: 8, marginBottom: 8 }}>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                      🏷️ Affiliate deal: {brand.affiliate.discount} (code: {brand.affiliate.code})
                    </div>
                  </div>
                )}

                {/* Mutual exclusivity warning */}
                {hasOffer && hasGC && (
                  <div style={{ background: '#FEF9C3', borderRadius: 8, padding: '8px 10px', marginBottom: 10, fontSize: 12, color: '#854D0E' }}>
                    ⚠️ Paying with GC at {brand.name} means this CC offer won't apply. Choose one path.
                  </div>
                )}

                {/* CTAs */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {hasOffer && (
                    <button className="btn btn-sm btn-outline" style={{ width: 'auto', flex: 1 }}
                      onClick={() => navigate('BrandDetail', { brandId: brand.id })}>
                      Pay Direct at {brand.name}
                    </button>
                  )}
                  {hasGC && (
                    <button className="btn btn-sm btn-primary" style={{ width: 'auto', flex: 1 }}
                      onClick={() => navigate('GCDetail', { brandId: brand.id })}>
                      Buy {brand.name} GC
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
