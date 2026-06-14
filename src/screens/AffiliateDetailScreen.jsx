import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands } from '../data/mockData';

export default function AffiliateDetailScreen({ params }) {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const [copied, setCopied] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const brand = brands.find(b => b.id === params.brandId);
  if (!brand || !brand.affiliate) return null;

  const { user } = state;
  const { affiliate } = brand;
  const proFC = affiliate.fcPer1k * 2;
  const baseFC = Math.floor(proFC / 2);
  const earnRate = user.isPro ? proFC : baseFC;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">{brand.name}</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Brand hero */}
        <div style={{ background: '#fff', textAlign: 'center', padding: '28px 16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>{brand.logo}</div>
          <div style={{ fontWeight: 900, fontSize: 20, marginBottom: 6 }}>{brand.name}</div>
          <div className="fc-gold" style={{ fontSize: 14, marginBottom: 4 }}>
            🪙 Earn {earnRate} FC / ₹1,000
            {!user.isPro && <span style={{ color: 'var(--text-muted)', fontSize: 12 }}> (Base)</span>}
          </div>
          {!user.isPro && (
            <div style={{ fontSize: 12, color: 'var(--warning)' }}>
              ⭐ Pro: earn {proFC} FC / ₹1,000 →
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 12, fontWeight: 700, padding: '0 4px' }}
                onClick={() => navigate('Pro')}>
                Upgrade
              </button>
            </div>
          )}
        </div>

        <div style={{ padding: '16px' }}>
          {/* Coupon code */}
          {affiliate.code && (
            <div style={{ marginBottom: 20 }}>
              <div className="label" style={{ marginBottom: 10 }}>Coupon Code</div>
              <div className="card card-pad">
                <div className="code-box" style={{ marginBottom: 10 }}>
                  <span style={{ letterSpacing: 3, fontSize: 16, fontWeight: 900 }}>{affiliate.code}</span>
                  <button onClick={handleCopy} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 18, fontWeight: 700 }}>
                    {copied ? '✅' : '📋'}
                  </button>
                </div>
                {affiliate.expiry && (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Expires: {affiliate.expiry}</div>
                )}
              </div>
            </div>
          )}

          {/* How it works */}
          <div style={{ marginBottom: 20 }}>
            <div className="label" style={{ marginBottom: 10 }}>How it works</div>
            <div className="card card-pad">
              {[
                `Tap "Shop ${brand.name}" — opens ${brand.name}'s website`,
                `Add items to cart${affiliate.code ? `, apply code ${affiliate.code}` : ''}`,
                'Complete your purchase',
                'FC credited within 3–30 days after brand approval',
              ].map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: i < 3 ? 12 : 0 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', paddingTop: 4, lineHeight: 1.4 }}>{step}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FC status note */}
          <div style={{ background: '#FEF9C3', borderRadius: 10, padding: '10px 12px', marginBottom: 20, display: 'flex', gap: 8 }}>
            <span>⏳</span>
            <div style={{ fontSize: 13, color: '#854D0E' }}>
              <strong>FC status: Pending</strong> until brand confirms your purchase.
              Pending FC is shown in your wallet but not spendable until approved.
            </div>
          </div>

          {/* Terms */}
          <div style={{ borderTop: '1px solid var(--border)', marginBottom: 20 }}>
            <div className="accordion-header" onClick={() => setShowTerms(t => !t)}>
              ▾ Terms & Conditions
              <span>{showTerms ? '▲' : '▼'}</span>
            </div>
            {showTerms && (
              <div className="accordion-body">
                • FC is credited only after brand confirms the purchase (3–30 days){'\n'}
                • If order is returned/cancelled, FC is not credited{'\n'}
                • FC earned on final paid amount after discounts{'\n'}
                • This deal cannot be combined with other FLIP affiliate deals{'\n'}
                • {brand.name} terms and conditions apply
              </div>
            )}
          </div>

          {/* Pro upsell inline */}
          {!user.isPro && (
            <div style={{ background: '#FEF3C7', borderRadius: 10, padding: '10px 12px', marginBottom: 16, fontSize: 13 }}>
              🪙 You'll earn {baseFC} FC on ₹1,000.
              ⭐ With Pro, you'd earn {proFC} FC — missing {baseFC} FC (₹{baseFC}).
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 12, fontWeight: 700, paddingLeft: 4 }}
                onClick={() => navigate('Pro')}>
                See Pro Plans →
              </button>
            </div>
          )}

          <button className="btn btn-primary" style={{ fontSize: 16 }}>
            Shop {brand.name} → (Opens in-app)
          </button>

          {brand.gc && (
            <button className="btn btn-outline" style={{ marginTop: 10 }}
              onClick={() => navigate('GCDetail', { brandId: brand.id })}>
              Or buy {brand.name} Gift Card instead
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
