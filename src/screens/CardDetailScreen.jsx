import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { cardCatalog } from '../data/mockData';

export default function CardDetailScreen({ params }) {
  const { navigate, goBack } = useNav();
  const card = cardCatalog.find(c => c.id === params.cardId);
  if (!card) return null;

  const [openSection, setOpenSection] = useState(null);
  const toggle = (s) => setOpenSection(prev => prev === s ? null : s);

  const bestRP = card.rpOptions.find(r => r.best) || card.rpOptions[0];
  const rpValue = bestRP ? Math.floor(12400 * parseFloat(bestRP.value.replace('₹', '').replace('/RP', ''))) : 0;

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">{card.name}</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Card visual */}
        <div style={{ margin: '16px', borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
          <div style={{ background: `linear-gradient(135deg, ${card.color}, ${card.color}cc)`, padding: '24px 20px', color: '#fff', minHeight: 140, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontWeight: 900, fontSize: 14, opacity: 0.9 }}>{card.bank}</div>
              <div style={{ opacity: 0.7, fontSize: 20 }}>💳</div>
            </div>
            <div>
              <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.7, marginBottom: 8 }}>•••• •••• •••• ••••</div>
              <div style={{ fontWeight: 700, fontSize: 17 }}>{card.name}</div>
              <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{card.tagline}</div>
            </div>
          </div>
        </div>

        {/* Best for */}
        <div style={{ padding: '0 16px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Best for</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {card.bestFor.map(b => <span key={b} className="badge badge-teal" style={{ padding: '5px 12px', fontSize: 12 }}>{b}</span>)}
          </div>
        </div>

        <div className="divider-8" />

        {/* Reward Structure */}
        <div style={{ padding: '16px' }}>
          <div className="section-title" style={{ marginBottom: 12 }}>Reward Structure</div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <table className="reward-table" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ padding: '10px 14px' }}>Category</th>
                  <th style={{ padding: '10px 14px' }}>Rate</th>
                  <th style={{ padding: '10px 14px' }}>Value/₹</th>
                </tr>
              </thead>
              <tbody>
                {card.rewardStructure.map(r => (
                  <tr key={r.category} className={r.highlight ? 'highlight' : ''}>
                    <td style={{ padding: '10px 14px' }}>{r.category}</td>
                    <td style={{ padding: '10px 14px', fontWeight: 700 }}>{r.rate}</td>
                    <td style={{ padding: '10px 14px' }}>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!card.gcEarningAllowed && (
            <div style={{ marginTop: 10, background: '#FEE2E2', borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#991B1B' }}>
              ⚠️ This card does NOT earn rewards on gift card purchases (MCC excluded).
            </div>
          )}
        </div>

        <div className="divider-8" />

        {/* Annual Fees */}
        <div style={{ padding: '16px' }}>
          <div className="section-title" style={{ marginBottom: 12 }}>Annual Fees</div>
          <div className="card card-pad">
            <div className="row-between" style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Joining Fee</span>
              <span style={{ fontWeight: 700 }}>₹{card.fees.joining.toLocaleString()}</span>
            </div>
            {card.fees.joiningWaiver && (
              <div style={{ fontSize: 12, color: 'var(--success)', marginBottom: 10 }}>
                Waived on {card.fees.joiningWaiver}
              </div>
            )}
            <div className="row-between" style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Annual Fee</span>
              <span style={{ fontWeight: 700 }}>₹{card.fees.annual.toLocaleString()}</span>
            </div>
            {card.fees.annualWaiver && (
              <div style={{ fontSize: 12, color: 'var(--success)' }}>
                Waived on {card.fees.annualWaiver}
              </div>
            )}
          </div>
        </div>

        {/* RP Valuation (if card has RP options) */}
        {card.rpOptions.length > 0 && (
          <>
            <div className="divider-8" />
            <div style={{ padding: '16px' }}>
              <div className="section-title" style={{ marginBottom: 12 }}>Reward Points Valuation</div>
              <div className="card card-pad">
                <div className="row-between" style={{ marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Balance (you entered)</div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>12,400 RP</div>
                  </div>
                  <button className="btn btn-sm btn-ghost" style={{ width: 'auto', fontSize: 12 }}>Edit</button>
                </div>
                <div className="divider" />
                {card.rpOptions.map(opt => (
                  <div key={opt.partner} className="row-between" style={{ paddingTop: 8, paddingBottom: 8, borderBottom: '1px solid var(--background)' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13, display: 'flex', gap: 6, alignItems: 'center' }}>
                        {opt.partner}
                        {opt.best && <span className="badge badge-teal" style={{ fontSize: 10 }}>Best</span>}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Transfer ratio: {opt.ratio}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{opt.value}</div>
                      {opt.best && <div style={{ fontSize: 11, color: 'var(--success)' }}>≈ ₹{Math.floor(12400 * parseFloat(opt.value.replace('₹', '').replace('/RP', ''))).toLocaleString()}</div>}
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                  ⚠️ Partner values are estimates. Verify before transferring. Last reviewed: Jun 2026
                </div>
              </div>
            </div>
          </>
        )}

        {/* Brand Offers CTA */}
        <div style={{ padding: '0 16px 32px' }}>
          <button className="btn btn-primary" onClick={() => navigate('CardOffers', { cardId: card.id })}>
            Brand Offers on this Card ↓
          </button>
        </div>
      </div>
    </div>
  );
}
