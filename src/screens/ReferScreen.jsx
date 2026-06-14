import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';

export default function ReferScreen() {
  const { goBack } = useNav();
  const { state } = useApp();
  const { user } = state;
  const [copied, setCopied] = useState(false);

  const refLink = `https://flip.in/ref/${user.referralCode}`;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">Refer & Earn</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, #0D9488, #0F766E)', padding: '28px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 10 }}>👥</div>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 20, marginBottom: 6 }}>Invite friends, earn FC</div>
          <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>
            Earn <span style={{ color: '#FEF3C7', fontWeight: 700 }}>50 FC</span> for each friend who verifies their card
          </div>
        </div>

        <div style={{ padding: '16px' }}>
          {/* Referral link */}
          <div style={{ marginBottom: 20 }}>
            <div className="label" style={{ marginBottom: 10 }}>Your Referral Link</div>
            <div className="card card-pad">
              <div style={{ background: 'var(--background)', borderRadius: 8, padding: '10px 12px', marginBottom: 10, fontSize: 13, color: 'var(--primary)', fontWeight: 700, wordBreak: 'break-all' }}>
                {refLink}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleCopy}>
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }}>
                  📤 Share
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ marginBottom: 20 }}>
            <div className="label" style={{ marginBottom: 10 }}>Your Referrals</div>
            <div className="grid-2" style={{ gap: 10 }}>
              {[
                { value: user.referralCount, label: 'Friends Joined', color: 'var(--primary)' },
                { value: user.referralVerified, label: 'Cards Verified', color: 'var(--success)' },
                { value: `${user.referralFCEarned} FC`, label: 'Total Earned', color: 'var(--fc-gold)' },
                { value: `${(user.referralCount - user.referralVerified)} pending`, label: 'Awaiting Verify', color: 'var(--warning)' },
              ].map(s => (
                <div key={s.label} className="card card-pad" style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 900, fontSize: 22, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div style={{ marginBottom: 20 }}>
            <div className="label" style={{ marginBottom: 10 }}>How it works</div>
            <div className="card card-pad">
              {[
                { step: '1', text: 'Friend installs FLIP via your link', color: 'var(--primary)' },
                { step: '2', text: 'Friend adds a credit card (penny drop verification)', color: 'var(--primary)' },
                { step: '3', text: 'Friend completes first qualifying purchase', color: 'var(--primary)' },
                { step: '→', text: 'You earn 50 FC · Friend gets 7-day Pro (silent)', color: 'var(--success)', bold: true },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 3 ? 12 : 0 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 14, background: item.step === '→' ? 'var(--success)' : 'var(--primary)', color: '#fff', fontSize: item.step === '→' ? 16 : 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.step}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', paddingTop: 6, fontWeight: item.bold ? 700 : 400, lineHeight: 1.4 }}>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Silent Pro note */}
          <div style={{ background: 'var(--primary-light)', borderRadius: 10, padding: '12px 14px', marginBottom: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-dark)', marginBottom: 4 }}>
              ℹ️ 7-day Pro Trial for your friend
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Your friend gets a silent 7-day Pro trial — no pop-up, no screen. They'll see "⭐ FLIP Pro (Trial — 6 days left)" in their Account tab.
            </div>
          </div>

          {/* Share button */}
          <button className="btn btn-primary" style={{ fontSize: 16 }}>
            📤 Share Your Referral Link
          </button>
        </div>
      </div>
    </div>
  );
}
