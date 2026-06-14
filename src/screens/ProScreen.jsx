import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';

export default function ProScreen() {
  const { goBack } = useNav();
  const { state, upgradePro } = useApp();
  const { user } = state;
  const [purchased, setPurchased] = useState(null);
  const [open, setOpen] = useState(null);

  const handleBuy = (plan) => {
    upgradePro();
    setPurchased(plan);
  };

  if (purchased) {
    return (
      <div>
        <div className="header">
          <button className="back-btn" onClick={goBack}>←</button>
          <div className="header-title">FLIP Pro</div>
        </div>
        <div className="screen-scroll no-nav" style={{ textAlign: 'center', paddingTop: 48 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>⭐</div>
          <div style={{ fontWeight: 900, fontSize: 22, marginBottom: 8 }}>Welcome to FLIP Pro!</div>
          <div className="text-muted" style={{ marginBottom: 24 }}>
            You're now on the {purchased} plan. Enjoy 2× FC on all purchases!
          </div>
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '16px', margin: '0 16px 24px', textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10, color: 'var(--primary-dark)' }}>Your Pro benefits:</div>
            {[
              '2× FC on all gift card purchases',
              '2× FC on all affiliate/brand deals',
              purchased === 'Monthly' ? '300 FAB queries this month' : '3,000 FAB queries this year',
              'No auto-renewal — one-time purchase',
            ].map(b => (
              <div key={b} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: 'var(--success)', fontWeight: 700 }}>✓</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" style={{ margin: '0 16px' }} onClick={goBack}>
            Start Saving with Pro →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">FLIP Pro</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Status */}
        <div style={{ padding: '16px 16px 8px', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>Current Plan</div>
          <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{user.isPro ? '⭐ FLIP Pro' : 'Base (Free)'}</div>
        </div>

        {user.isPro ? (
          <div style={{ margin: '16px', background: 'var(--primary-light)', borderRadius: 14, padding: '16px', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--primary-dark)', marginBottom: 4 }}>You're on FLIP Pro! 🎉</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Enjoying 2× FC on all purchases</div>
          </div>
        ) : (
          <>
            {/* Plans */}
            <div style={{ padding: '8px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Monthly */}
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ background: 'var(--primary)', padding: '12px 16px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Pro Monthly</div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ textDecoration: 'line-through', opacity: 0.7, fontSize: 12 }}>₹199</div>
                    <div style={{ fontWeight: 900, fontSize: 20 }}>₹149<span style={{ fontSize: 13, fontWeight: 400 }}>/month</span></div>
                  </div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>One-time · No auto-renewal</div>
                  {[
                    '✓ 2× FC on all GC purchases',
                    '✓ 2× FC on all affiliate deals',
                    '✓ 300 FAB queries / month',
                  ].map(f => <div key={f} style={{ fontSize: 13, marginBottom: 5, color: 'var(--text-primary)' }}>{f}</div>)}
                  <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => handleBuy('Monthly')}>
                    Buy Monthly Plan
                  </button>
                </div>
              </div>

              {/* Yearly */}
              <div className="card" style={{ padding: 0, overflow: 'hidden', border: '2px solid var(--fc-gold)' }}>
                <div style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)', padding: '12px 16px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>Pro Yearly</div>
                    <div style={{ fontSize: 12, opacity: 0.9 }}>Best Value ⭐</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ textDecoration: 'line-through', opacity: 0.7, fontSize: 12 }}>₹1,999</div>
                    <div style={{ fontWeight: 900, fontSize: 20 }}>₹999<span style={{ fontSize: 13, fontWeight: 400 }}>/year</span></div>
                  </div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>One-time · No auto-renewal</div>
                  <div style={{ color: 'var(--success)', fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Save ₹789 vs monthly</div>
                  {[
                    '✓ Everything in Monthly',
                    '✓ 3,000 FAB queries / year',
                    '✓ Best per-query rate',
                  ].map(f => <div key={f} style={{ fontSize: 13, marginBottom: 5, color: 'var(--text-primary)' }}>{f}</div>)}
                  <button className="btn" style={{ background: '#F59E0B', color: '#fff', marginTop: 14 }} onClick={() => handleBuy('Yearly')}>
                    Buy Yearly Plan
                  </button>
                </div>
              </div>
            </div>

            {/* FC example */}
            <div style={{ padding: '0 16px', marginBottom: 24 }}>
              <div className="card card-pad">
                <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: 10, marginBottom: 10, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}
                  onClick={() => setOpen(o => o === 'example' ? null : 'example')}>
                  ▾ What does 2× FC mean? Example
                  <span>{open === 'example' ? '▲' : '▼'}</span>
                </div>
                {open === 'example' && (
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    Amazon GC ₹1,000 via UPI:<br />
                    <strong>Base</strong> → <span className="fc-gold">50 FC</span> (5%)<br />
                    <strong>Pro</strong> → <span className="fc-gold">100 FC</span> (+₹50 more)
                    <br /><br />
                    On ₹10,000/month in GC purchases:<br />
                    Base: 500 FC · Pro: 1,000 FC<br />
                    Extra ₹500/month with Pro → pays for itself.
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
