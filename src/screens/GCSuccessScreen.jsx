import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { brands } from '../data/mockData';

export default function GCSuccessScreen({ params }) {
  const { navigate, goHome } = useNav();
  const brand = brands.find(b => b.id === params.brandId);
  if (!brand) return null;

  const { amount, fcEarned, code, pin } = params;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div style={{ background: '#fff', borderBottom: '1px solid var(--border)', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontWeight: 700, fontSize: 17 }}>Gift Card Purchased!</div>
        <button onClick={goHome} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 22 }}>✕</button>
      </div>

      <div className="screen-scroll no-nav" style={{ textAlign: 'center' }}>
        {/* Success animation */}
        <div style={{ padding: '32px 16px 16px' }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>✅</div>
          <div style={{ fontWeight: 700, fontSize: 20, color: 'var(--text-primary)', marginBottom: 4 }}>
            Gift Card Purchased!
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            ₹{amount.toLocaleString()} · {brand.name} Gift Card
          </div>
        </div>

        {/* GC Code card */}
        <div style={{ margin: '0 16px 16px' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '2px dashed var(--border)' }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>{brand.logo}</div>
            <div style={{ fontWeight: 900, fontSize: 14, letterSpacing: 1, color: 'var(--text-muted)', marginBottom: 14 }}>
              {brand.name.toUpperCase()} GIFT CARD
            </div>

            <div style={{ marginBottom: 12 }}>
              <div className="label" style={{ marginBottom: 6, textAlign: 'left' }}>Gift Card Code</div>
              <div className="code-box">
                <span>{code}</span>
                <button onClick={handleCopy} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: 18 }}>
                  {copied ? '✅' : '📋'}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div className="label" style={{ marginBottom: 4 }}>PIN</div>
                <div className="code-box" style={{ justifyContent: 'flex-start', gap: 12 }}>
                  <span>{pin}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>4-digit</span>
                </div>
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div className="label" style={{ marginBottom: 4 }}>Valid Till</div>
                <div style={{ fontWeight: 700, fontSize: 14, paddingTop: 10 }}>31 Dec 2026</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={handleCopy}>📋 Copy</button>
              <button className="btn btn-ghost" style={{ flex: 1 }}>📤 Share</button>
            </div>
          </div>
        </div>

        {/* FC earned */}
        <div style={{ margin: '0 16px 16px' }}>
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '16px', display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left' }}>
            <div style={{ fontSize: 32 }}>🪙</div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 18 }} className="fc-gold">{fcEarned} FC added to your wallet!</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Your Flip Coins are ready to use on your next purchase.</div>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ padding: '0 16px 40px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-primary"
            onClick={() => navigate('BrandDetail', { brandId: brand.id })}>
            Shop on {brand.name} →
          </button>
          <button className="btn btn-outline"
            onClick={() => navigate('GiftCards')}>
            Buy Another Gift Card
          </button>
          <button className="btn btn-ghost" onClick={goHome}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
