import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brandDeals, homeOffers, gcCategories } from '../data/mockData';

export default function HomeScreen() {
  const { navigate, switchTab } = useNav();
  const { state } = useApp();
  const { user } = state;
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      {/* Sticky header */}
      <div style={{
        background: '#fff', padding: '14px 16px 12px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            background: 'var(--primary)', color: '#fff', fontWeight: 900,
            fontSize: 20, padding: '4px 10px', borderRadius: 8, letterSpacing: -0.5,
          }}>FLIP</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', position: 'relative' }}>
            🔔
            <span style={{
              position: 'absolute', top: 2, right: 2, width: 8, height: 8,
              background: 'var(--error)', borderRadius: '50%', display: 'block',
            }} />
          </button>
          <button className="fc-pill" onClick={() => switchTab('Coins')}>
            🪙 {user.fcBalance} FC
          </button>
        </div>
      </div>

      <div className="screen-scroll">
        {/* Hero */}
        {!user.hasCard ? (
          <div style={{ margin: '16px', background: 'linear-gradient(135deg, #0D9488, #0F766E)', borderRadius: 16, padding: '20px 16px' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>💳</div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 17, marginBottom: 4 }}>
              Add your cards, save more on every purchase
            </div>
            <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, marginBottom: 4 }}>
              Get personalized savings at 100+ brands
            </div>
            <div style={{ color: '#FEF3C7', fontSize: 13, fontWeight: 700, marginBottom: 16 }}>
              🪙 Earn 50 FC when you add your first card
            </div>
            <button className="btn" style={{ background: '#fff', color: 'var(--primary)', width: 'auto', padding: '10px 20px', fontSize: 14 }}
              onClick={() => navigate('CardAdd')}>
              Add Card →
            </button>
          </div>
        ) : (
          <div style={{ margin: '16px', background: 'linear-gradient(135deg, #0D9488, #0F766E)', borderRadius: 16, padding: '20px 16px' }}>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 2 }}>👋 Hi, {user.name}</div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Here's what you can save today:</div>
            {homeOffers.map((o, i) => (
              <div key={i} style={{ color: '#fff', fontSize: 13, marginBottom: 6, display: 'flex', gap: 8 }}>
                <span>{o.emoji}</span><span>{o.text}</span>
              </div>
            ))}
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 11, marginTop: 12 }}>Based on your added cards</div>
          </div>
        )}

        {/* Quick Intent Chips */}
        <div className="chip-row" style={{ marginBottom: 20 }}>
          <button className="chip" onClick={() => navigate('GiftCards')}>🎁 Gift Cards</button>
          <button className="chip" onClick={() => navigate('Cards')}>💳 Best Card For…</button>
          <button className="chip" onClick={() => navigate('Affiliate')}>🏷️ Brand Deals</button>
          <button className="chip" onClick={() => navigate('FAB')}>🤖 Ask FAB</button>
        </div>

        {/* GC Category Scroll */}
        <div style={{ paddingLeft: 16, marginBottom: 8 }}>
          <div className="section-title" style={{ marginBottom: 12 }}>Gift Cards</div>
        </div>
        <div className="chip-row" style={{ marginBottom: 16 }}>
          {gcCategories.map(cat => (
            <button key={cat} className={`chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => { setActiveCategory(cat); navigate('GiftCards', { category: cat }); }}>
              {cat}
            </button>
          ))}
        </div>

        {/* GC Grid Preview */}
        <div style={{ padding: '0 16px', marginBottom: 20 }}>
          <div className="grid-2">
            {[
              { name: 'Amazon', logo: '🛒', fc: 100, proFc: 200, brandId: 'amazon' },
              { name: 'Swiggy', logo: '🛵', fc: 50, proFc: 100, brandId: 'swiggy' },
              { name: 'Myntra', logo: '👗', fc: 60, proFc: 120, brandId: 'myntra' },
              { name: 'MakeMyTrip', logo: '✈️', fc: 80, proFc: 160, brandId: 'makemytrip' },
            ].map(b => (
              <div key={b.brandId} className="card card-pad" style={{ cursor: 'pointer' }}
                onClick={() => navigate('GCDetail', { brandId: b.brandId })}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{b.logo}</div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{b.name}</div>
                <div className="fc-gold" style={{ fontSize: 12 }}>🪙 {b.fc} FC/₹1k</div>
                {!user.isPro && (
                  <div style={{ fontSize: 11, color: 'var(--warning)', marginTop: 2 }}>
                    ⭐ Pro: {b.proFc} FC
                  </div>
                )}
              </div>
            ))}
          </div>
          <button className="btn btn-outline" style={{ marginTop: 12 }}
            onClick={() => navigate('GiftCards')}>
            View All Gift Cards
          </button>
        </div>

        {/* Brand Deals Row */}
        <div style={{ padding: '0 16px', marginBottom: 8 }}>
          <div className="row-between" style={{ marginBottom: 12 }}>
            <div className="section-title">Today's Brand Deals</div>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
              onClick={() => navigate('Affiliate')}>See all →</button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 16px', scrollbarWidth: 'none' }}>
          {brandDeals.map(d => (
            <div key={d.brandId} className="card" style={{ padding: '12px 14px', flexShrink: 0, minWidth: 130, cursor: 'pointer' }}
              onClick={() => navigate('AffiliateDetail', { brandId: d.brandId })}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{d.logo}</div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{d.name}</div>
              <div className="fc-gold" style={{ fontSize: 12 }}>earn {d.fcRate}</div>
            </div>
          ))}
        </div>

        {/* Pro Upsell */}
        {!user.isPro && (
          <div style={{ margin: '0 16px 24px' }}>
            <div style={{ background: 'linear-gradient(135deg, #F59E0B15, #D9770615)', border: '1.5px solid #F59E0B', borderRadius: 14, padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>⭐ Earn 2× FC on every gift card & deal</div>
              <div style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>
                Pro — ₹149/month · ₹999/year
              </div>
              <button className="btn btn-sm" style={{ background: '#F59E0B', color: '#fff', width: 'auto' }}
                onClick={() => navigate('Pro')}>
                Upgrade Now →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FAB Button */}
      <button className="fab-btn" onClick={() => navigate('FAB')}>🤖</button>
    </div>
  );
}
