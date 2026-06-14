import React from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';

export default function CoinsScreen() {
  const { navigate } = useNav();
  const { state } = useApp();
  const { user, activity } = state;

  const statusColor = { usable: 'var(--success)', pending: 'var(--warning)', used: 'var(--text-muted)' };
  const statusEmoji = { usable: '🟢', pending: '🟡', used: '🔴' };
  const statusLabel = { usable: 'Usable', pending: 'Pending', used: 'Used' };

  return (
    <div>
      {/* Header */}
      <div className="header">
        <div className="header-title">🪙 My Flip Coins</div>
      </div>

      <div className="screen-scroll">
        {/* Balance card */}
        <div style={{ margin: '16px' }}>
          <div style={{ background: 'linear-gradient(135deg, #0D9488, #0F766E)', borderRadius: 16, padding: '24px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#FEF3C7' }}>🪙 {user.fcBalance}</div>
              <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 4 }}>
                Usable Balance (worth ₹{user.fcBalance})
              </div>
            </div>
            {user.fcPending > 0 && (
              <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 14px', marginBottom: 0 }}>
                <div style={{ color: '#FEF3C7', fontSize: 13, fontWeight: 700 }}>
                  ⏳ {user.fcPending} FC pending — awaiting brand approval
                </div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }}>
                  FC from affiliate deals takes 3–30 days to approve
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA buttons */}
        <div style={{ padding: '0 16px', display: 'flex', gap: 10, marginBottom: 20 }}>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate('GiftCards')}>
            Use FC on Gift Cards
          </button>
          <button className="btn btn-ghost" style={{ flex: 1 }}>
            View Activity
          </button>
        </div>

        {/* How FC works */}
        <div style={{ padding: '0 16px', marginBottom: 20 }}>
          <div className="card card-pad">
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>How FC works</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { emoji: '🎁', title: 'Buy Gift Cards', desc: 'Earn FC on every GC purchase via UPI or Credit Card' },
                { emoji: '🏷️', title: 'Shop via Brand Deals', desc: 'Earn FC on affiliate purchases — credited after brand confirms' },
                { emoji: '💳', title: 'Redeem on GC', desc: 'Use up to 75% of purchase value as FC. 1 FC = ₹1' },
              ].map(item => (
                <div key={item.title} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{item.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity log */}
        <div style={{ padding: '0 16px' }}>
          <div className="section-title" style={{ marginBottom: 14 }}>Coins Activity</div>
          <div className="card" style={{ overflow: 'hidden' }}>
            {activity.map((item, i) => (
              <div key={item.id} style={{
                padding: '14px 16px',
                borderBottom: i < activity.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{ fontSize: 18 }}>{statusEmoji[item.status]}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-primary)' }}>{item.description}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{item.date}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontWeight: 900, fontSize: 15,
                    color: item.type === 'redeem' ? 'var(--error)' : 'var(--success)',
                  }}>
                    {item.type === 'redeem' ? '−' : '+'}{item.amount} FC
                  </div>
                  <div style={{ fontSize: 11, color: statusColor[item.status], fontWeight: 700, marginTop: 2 }}>
                    {statusLabel[item.status]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pro upsell */}
        {!user.isPro && (
          <div style={{ margin: '16px 16px 24px' }}>
            <div style={{ background: 'linear-gradient(135deg, #F59E0B15, #D9770615)', border: '1.5px solid #F59E0B', borderRadius: 14, padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>⭐ Double your FC earnings</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
                Pro members earn 2× FC on all gift card purchases and brand deals.
              </div>
              <button className="btn btn-sm" style={{ background: '#F59E0B', color: '#fff', width: 'auto' }}
                onClick={() => navigate('Pro')}>
                See Pro Plans →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
