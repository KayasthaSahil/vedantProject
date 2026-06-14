import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands } from '../data/mockData';

export default function BrandDetailScreen({ params }) {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [interstitialTarget, setInterstitialTarget] = useState(null);

  const brand = brands.find(b => b.id === params.brandId);
  if (!brand) return null;

  const { user } = state;
  const cardAdded = user.hasCard;
  const pathData = brand.pathData;

  const handleCCLink = (target) => {
    if (brand.gc) {
      setInterstitialTarget(target);
      setShowInterstitial(true);
    }
  };

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">{brand.name}</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Brand header */}
        <div style={{ background: '#fff', padding: '20px 16px 16px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>{brand.logo}</div>
          <div style={{ fontWeight: 900, fontSize: 20, letterSpacing: 0.5, marginBottom: 6 }}>{brand.name.toUpperCase()}</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {brand.gc && <span className="badge badge-teal">🎁 Gift Card</span>}
            {brand.ccOffer && <span className="badge badge-teal">💳 CC Offer</span>}
            {brand.affiliate && <span className="badge badge-teal">🏷️ Deal</span>}
          </div>
        </div>

        {/* Path Comparison */}
        {pathData && cardAdded && (
          <div style={{ padding: '16px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12, color: 'var(--text-primary)' }}>
              💡 For ₹{pathData.onAmount.toLocaleString()} on {brand.name} — your options:
            </div>

            {/* Path A */}
            {brand.gc && (
              <div className={`path-box ${pathData.recommended === 'A' ? 'path-box-a' : 'path-box-b'}`}>
                <div className="row-between" style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    Path A — FLIP Gift Card
                  </div>
                  {pathData.recommended === 'A' && (
                    <span className="badge badge-teal">⭐ Recommended</span>
                  )}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>
                  Buy ₹{pathData.onAmount.toLocaleString()} {brand.name} GC (UPI) → 🪙 {pathData.pathA} FC
                </div>
                {state.cards[0]?.id === 'hdfc-regalia' && !state.cards[0]?.gcEarningAllowed && (
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    HDFC Regalia earns 0 RP on gift cards
                  </div>
                )}
                <div className="divider" />
                <div className="row-between">
                  <div style={{ fontWeight: 700, fontSize: 15, color: pathData.recommended === 'A' ? 'var(--primary)' : 'var(--text-primary)' }}>
                    Net benefit: ₹{pathData.pathA}
                  </div>
                  <button className="btn btn-sm btn-primary" style={{ width: 'auto' }}
                    onClick={() => navigate('GCDetail', { brandId: brand.id })}>
                    Buy GC →
                  </button>
                </div>
              </div>
            )}

            {/* Path B */}
            {brand.ccOffer && cardAdded && (
              <div className={`path-box ${pathData.recommended === 'B' ? 'path-box-a' : 'path-box-b'}`}>
                <div className="row-between" style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    Path B — Pay with your card directly
                  </div>
                  {pathData.recommended === 'B' && (
                    <span className="badge badge-teal">⭐ Recommended</span>
                  )}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
                  {brand.ccOffer.description} → ₹{Math.floor(pathData.onAmount * parseInt(brand.ccOffer.discount) / 100)} savings
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>
                  Card rewards at brand MCC → ₹{pathData.pathB - Math.floor(pathData.onAmount * parseInt(brand.ccOffer.discount) / 100)}
                </div>
                {brand.affiliate && pathData.pathBAffiliate && (
                  <div style={{ fontSize: 12, color: 'var(--primary)', background: 'var(--primary-light)', borderRadius: 6, padding: '6px 8px', marginBottom: 8 }}>
                    + Stack with affiliate: +🪙 {brand.affiliate.fcPer1k * (pathData.onAmount / 1000)} FC → total ₹{pathData.pathBAffiliate}
                  </div>
                )}
                <div className="divider" />
                <div className="row-between">
                  <div style={{ fontWeight: 700, fontSize: 15, color: pathData.recommended === 'B' ? 'var(--primary)' : 'var(--text-primary)' }}>
                    Net benefit: ₹{pathData.pathB}
                  </div>
                  <button className="btn btn-sm btn-outline" style={{ width: 'auto' }}
                    onClick={() => handleCCLink('brand')}>
                    Pay at {brand.name} →
                  </button>
                </div>
              </div>
            )}

            {/* Summary */}
            {pathData.recommended === 'A' && pathData.pathB && (
              <div style={{ background: '#F0FDFA', borderRadius: 10, padding: '10px 12px', fontSize: 13, color: 'var(--primary-dark)', fontWeight: 700 }}>
                → Path A saves more here (₹{pathData.pathA} vs ₹{pathData.pathBAffiliate || pathData.pathB}).
                {' '}Path B is better only if you have no FC to redeem.
              </div>
            )}
            {pathData.recommended === 'B' && (
              <div style={{ background: '#F0FDFA', borderRadius: 10, padding: '10px 12px', fontSize: 13, color: 'var(--primary-dark)', fontWeight: 700 }}>
                → Path B saves more here (₹{pathData.pathB} vs ₹{pathData.pathA}).
                If you have FC to redeem, Path A can close the gap.
              </div>
            )}
          </div>
        )}

        {/* No card added hint */}
        {!cardAdded && (
          <div style={{ margin: '16px', background: 'var(--primary-light)', borderRadius: 12, padding: '14px 16px' }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--primary-dark)', marginBottom: 4 }}>
              💳 Add a card to see the best savings path
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
              FLIP compares gift card vs direct payment so you never miss out.
            </div>
            <button className="btn btn-sm btn-primary" style={{ width: 'auto' }}
              onClick={() => navigate('CardAdd')}>
              Add Card →
            </button>
          </div>
        )}

        <div style={{ height: 1, background: 'var(--border)', margin: '0 16px' }} />

        {/* Gift Card section */}
        {brand.gc && (
          <div style={{ padding: '16px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>🎁 FLIP Gift Card</div>
            <div className="card card-pad">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                {brand.gc.amounts.map(a => (
                  <span key={a} style={{ background: 'var(--background)', borderRadius: 6, padding: '4px 10px', fontSize: 13, fontWeight: 700 }}>₹{a.toLocaleString()}</span>
                ))}
              </div>
              <div className="fc-gold" style={{ fontSize: 14, marginBottom: 12 }}>
                🪙 {brand.gc.rates.upi * 10} FC on ₹1,000 via UPI
              </div>
              <button className="btn btn-primary" onClick={() => navigate('GCDetail', { brandId: brand.id })}>
                Buy Gift Card →
              </button>
            </div>
          </div>
        )}

        {/* CC Offer section */}
        {brand.ccOffer && (
          <div style={{ padding: '0 16px 16px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>💳 Credit Card Offer</div>
            <div className="card card-pad">
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>💳</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{brand.ccOffer.description}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Valid till: {brand.ccOffer.validTill}</div>
                  <div style={{ marginTop: 4 }}>
                    {brand.ccOffer.confidence === 'high'
                      ? <span className="badge badge-success">✅ High confidence</span>
                      : <span className="badge badge-warning">⚠️ Medium — verify on bank site</span>}
                  </div>
                </div>
              </div>
              {brand.gc && (
                <div style={{ background: '#FEF9C3', borderRadius: 8, padding: '8px 10px', fontSize: 12, color: '#854D0E', marginBottom: 10 }}>
                  ⚠️ Paying with GC at {brand.name} means this CC offer won't apply. Choose one path.
                </div>
              )}
              <button className="btn btn-outline" onClick={() => handleCCLink('brand')}>
                Pay at {brand.name} with card →
              </button>
            </div>
          </div>
        )}

        {/* Affiliate section */}
        {brand.affiliate && (
          <div style={{ padding: '0 16px 24px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>🏷️ Affiliate Deal</div>
            <div className="card card-pad">
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{brand.affiliate.discount}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Code: <strong>{brand.affiliate.code}</strong></div>
              {brand.affiliate.expiry && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>Expires: {brand.affiliate.expiry}</div>
              )}
              <div className="fc-gold" style={{ fontSize: 13, marginBottom: 12 }}>
                🪙 ~{brand.affiliate.fcPer1k * 2} FC on ₹2,000 (pending)
              </div>
              <button className="btn btn-primary" onClick={() => navigate('AffiliateDetail', { brandId: brand.id })}>
                Shop {brand.name} via FLIP →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Before You Leave Interstitial */}
      {showInterstitial && brand.gc && (
        <div className="sheet-overlay" onClick={() => setShowInterstitial(false)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
              Wait — FLIP has a {brand.name} Gift Card
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 8 }}>
              Buying it first earns you 🪙 {pathData?.pathA} FC (₹{pathData?.pathA} value). Takes ~30 seconds.
            </div>
            {pathData && (
              <div style={{ background: '#FEF9C3', borderRadius: 8, padding: '10px 12px', marginBottom: 16, fontSize: 13, color: '#854D0E' }}>
                ⚠️ Buying GC = CC offer won't apply<br />
                Path A (GC) saves ₹{pathData.pathA} · Path B (CC) saves ₹{pathData.pathBAffiliate || pathData.pathB}
              </div>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" style={{ flex: 1 }}
                onClick={() => { setShowInterstitial(false); navigate('GCDetail', { brandId: brand.id }); }}>
                Buy GC First
              </button>
              <button className="btn btn-ghost" style={{ flex: 1 }}
                onClick={() => setShowInterstitial(false)}>
                Continue to {brand.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
