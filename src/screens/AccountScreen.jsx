import React from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';

export default function AccountScreen() {
  const { navigate } = useNav();
  const { state } = useApp();
  const { user } = state;

  const menuItems = [
    { icon: '💳', label: 'My Cards', desc: `${state.cards.length} card${state.cards.length !== 1 ? 's' : ''} added`, screen: 'Cards' },
    { icon: '🪙', label: 'Flip Coins', desc: `${user.fcBalance} FC usable`, screen: 'Coins' },
    { icon: '⭐', label: 'FLIP Pro', desc: user.isPro ? 'Active plan' : 'Upgrade for 2× FC', screen: 'Pro' },
    { icon: '👥', label: 'Refer & Earn', desc: `${user.referralCount} friends · ${user.referralFCEarned} FC earned`, screen: 'Refer' },
    { icon: '🏷️', label: 'Brand Deals', desc: 'Earn FC on every purchase', screen: 'Affiliate' },
    { icon: '🎁', label: 'Gift Cards', desc: 'Browse all brands', screen: 'GiftCards' },
  ];

  return (
    <div>
      <div className="header">
        <div className="header-title">Account</div>
      </div>

      <div className="screen-scroll">
        {/* Profile section */}
        <div style={{ background: '#fff', padding: '20px 16px', marginBottom: 8, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 22 }}>
            {user.name[0]}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17 }}>{user.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>patilvedant1610@gmail.com</div>
            {user.isPro && (
              <div className="pro-badge" style={{ marginTop: 4, display: 'inline-flex' }}>⭐ FLIP Pro</div>
            )}
            {user.proTrial && !user.isPro && (
              <div style={{ marginTop: 4, fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
                ⭐ FLIP Pro (Trial — {user.proTrialDaysLeft} days left)
              </div>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ background: '#fff', padding: '14px 16px', marginBottom: 8 }}>
          <div style={{ display: 'flex', gap: 0 }}>
            {[
              { value: user.fcBalance, label: 'FC Balance', suffix: 'FC' },
              { value: state.cards.length, label: 'Cards Added', suffix: '' },
              { value: user.referralCount, label: 'Friends Referred', suffix: '' },
            ].map((stat, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? '1px solid var(--border)' : 'none', padding: '0 8px' }}>
                <div style={{ fontWeight: 900, fontSize: 20, color: i === 0 ? 'var(--fc-gold)' : 'var(--primary)' }}>
                  {stat.value}{stat.suffix}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div style={{ background: '#fff', marginBottom: 8 }}>
          {menuItems.map((item, i) => (
            <button key={item.screen} onClick={() => navigate(item.screen)}
              style={{
                width: '100%', background: 'none', border: 'none', padding: '14px 16px',
                display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                borderBottom: i < menuItems.length - 1 ? '1px solid var(--border)' : 'none',
                fontFamily: 'Lato', textAlign: 'left',
              }}>
              <span style={{ fontSize: 22, width: 28 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{item.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{item.desc}</div>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>›</span>
            </button>
          ))}
        </div>

        {/* Pro upsell */}
        {!user.isPro && (
          <div style={{ margin: '0 16px 24px' }}>
            <div style={{ background: 'linear-gradient(135deg, #F59E0B15, #D9770615)', border: '1.5px solid #F59E0B', borderRadius: 14, padding: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>⭐ Upgrade to FLIP Pro</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
                2× FC · 300 FAB queries/month · Priority support
              </div>
              <button className="btn btn-sm" style={{ background: '#F59E0B', color: '#fff', width: 'auto' }}
                onClick={() => navigate('Pro')}>
                See Plans →
              </button>
            </div>
          </div>
        )}

        <div style={{ padding: '0 16px 32px' }}>
          <button className="btn btn-ghost" style={{ color: 'var(--error)', borderColor: '#FEE2E2' }}>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
