import React from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { cardCatalog } from '../data/mockData';

export default function CardsScreen() {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const { user, cards } = state;

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">My Cards</div>
      </div>

      <div className="screen-scroll no-nav">
        {cards.length === 0 ? (
          <div className="empty-state" style={{ paddingTop: 64 }}>
            <div className="empty-state-icon">💳</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)', marginBottom: 8 }}>
              Add your credit cards
            </div>
            <div className="text-muted" style={{ marginBottom: 6 }}>
              Get personalized savings on every brand
            </div>
            <div className="fc-gold" style={{ marginBottom: 24 }}>
              🪙 Earn 50 FC on your first card add
            </div>
            <button className="btn btn-primary" style={{ width: 'auto', padding: '12px 32px' }}
              onClick={() => navigate('CardAdd')}>
              Add Card
            </button>
          </div>
        ) : (
          <div>
            {/* Added cards */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cards.map(c => {
                const cardInfo = cardCatalog.find(k => k.id === c.id);
                if (!cardInfo) return null;
                return (
                  <div key={c.id} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}
                    onClick={() => navigate('CardDetail', { cardId: c.id })}>
                    {/* Card visual header */}
                    <div style={{ background: cardInfo.color, padding: '16px', color: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.9 }}>{cardInfo.bank}</div>
                        <span className="badge badge-success">✓ Verified</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 16 }}>{cardInfo.name}</div>
                    </div>
                    <div style={{ padding: '12px 16px' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
                        Best for: {cardInfo.bestFor.join(' · ')}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
                        {cardInfo.rewardStructure[0]?.rate} — {cardInfo.tagline}
                      </div>
                      <button className="btn btn-sm btn-outline" style={{ width: 'auto' }}
                        onClick={e => { e.stopPropagation(); navigate('CardOffers', { cardId: c.id }); }}>
                        See Offers
                      </button>
                    </div>
                  </div>
                );
              })}

              <button className="btn btn-outline" onClick={() => navigate('CardAdd')}>
                + Add Another Card
              </button>
            </div>

            {/* 50 FC earned banner */}
            {cards.length >= 1 && (
              <div style={{ margin: '0 16px 24px' }}>
                <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 20 }}>🪙</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-dark)' }}>50 FC earned for adding your card!</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Use it on your next gift card purchase.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
