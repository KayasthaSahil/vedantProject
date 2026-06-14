import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands, cardCatalog } from '../data/mockData';

export default function GCDetailScreen({ params }) {
  const { navigate, goBack } = useNav();
  const { state } = useApp();
  const brand = brands.find(b => b.id === params.brandId);
  if (!brand || !brand.gc) return null;

  const { user, cards } = state;
  const userCard = cards[0] ? cardCatalog.find(c => c.id === cards[0].id) : null;

  const [selectedAmount, setSelectedAmount] = useState(brand.gc.amounts[2] || brand.gc.amounts[0]);
  const [customAmount, setCustomAmount] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [payment, setPayment] = useState('upi');
  const [fcRedeem, setFcRedeem] = useState(0);
  const [openSection, setOpenSection] = useState(null);

  const amount = showCustom ? (parseInt(customAmount) || 0) : selectedAmount;
  const rate = payment === 'upi' ? brand.gc.rates.upi : brand.gc.rates.cc;
  const maxFcRedeem = Math.min(user.fcBalance, Math.floor(amount * 0.75));
  const amountPaid = amount - fcRedeem;
  const fcEarned = Math.floor(amountPaid * rate / 100);
  const showCCWarning = payment === 'cc' && userCard && !userCard.gcEarningAllowed;

  const toggle = (s) => setOpenSection(prev => prev === s ? null : s);

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">{brand.name} Gift Card</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Brand hero */}
        <div style={{ background: '#fff', textAlign: 'center', padding: '24px 16px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>{brand.logo}</div>
          <div style={{ fontWeight: 900, fontSize: 18, letterSpacing: 0.5, marginBottom: 6 }}>{brand.name.toUpperCase()} GIFT CARD</div>
          <div className="fc-gold" style={{ fontSize: 14 }}>
            🪙 Earn {brand.gc.rates.upi}% FC via UPI · {brand.gc.rates.cc}% FC via Credit Card
          </div>
        </div>

        <div style={{ padding: '16px' }}>
          {/* Amount selector */}
          <div style={{ marginBottom: 20 }}>
            <div className="label" style={{ marginBottom: 10 }}>Select Amount</div>
            <div className="amount-grid">
              {brand.gc.amounts.map(a => (
                <button key={a} className={`amount-btn ${!showCustom && selectedAmount === a ? 'selected' : ''}`}
                  onClick={() => { setSelectedAmount(a); setShowCustom(false); }}>
                  ₹{a.toLocaleString()}
                </button>
              ))}
              <button className={`amount-btn ${showCustom ? 'selected' : ''}`}
                onClick={() => setShowCustom(true)}>
                ✏️ Custom
              </button>
            </div>
            {showCustom && (
              <div style={{ marginTop: 10 }}>
                <input className="input" type="number" placeholder="Enter amount (₹100–₹10,000)"
                  value={customAmount} onChange={e => setCustomAmount(e.target.value)} />
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  Min ₹{brand.gc.min.toLocaleString()} · Max ₹{brand.gc.max.toLocaleString()}
                </div>
              </div>
            )}
          </div>

          {/* FC earned display */}
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 16px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>FC You'll Earn</div>
              <div className="fc-gold" style={{ fontSize: 22, fontWeight: 900 }}>
                🪙 {fcEarned > 0 ? (Number.isInteger(fcEarned) ? fcEarned : fcEarned.toFixed(2)) : 0} FC
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>On ₹{amount.toLocaleString()}</div>
              <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>{payment.toUpperCase()} · {rate}% rate</div>
            </div>
          </div>

          {/* Accordions */}
          {[
            { id: 'how', title: '▼ How you earn FC', content: `You earn ${rate}% of the cash you pay (after FC redemption). FC earned = ₹${amountPaid} × ${rate}% = ${fcEarned} FC.\n\nFC is credited instantly. 1 FC = ₹1 when redeemed on future gift cards.` },
            { id: 'terms', title: '▼ Terms & Conditions', content: `• Gift card is delivered digitally within seconds\n• Valid for 1 year from date of purchase\n• Non-refundable after purchase\n• Cannot be used to buy another gift card` },
            { id: 'redeem', title: '▼ Redemption Guide', content: `1. Go to ${brand.name} checkout\n2. Select "Gift Card" as payment method\n3. Enter the 16-digit code and PIN\n4. The balance will be applied to your order` },
          ].map(s => (
            <div key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="accordion-header" onClick={() => toggle(s.id)}>
                {s.title}
                <span style={{ color: 'var(--text-muted)' }}>{openSection === s.id ? '▲' : '▼'}</span>
              </div>
              {openSection === s.id && <div className="accordion-body">{s.content}</div>}
            </div>
          ))}

          {/* Payment toggle */}
          <div style={{ marginTop: 20, marginBottom: 16 }}>
            <div className="label" style={{ marginBottom: 10 }}>Payment Method</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className={`payment-option ${payment === 'upi' ? 'selected' : ''}`} onClick={() => setPayment('upi')}>
                <div style={{ fontSize: 16 }}>🏦</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>UPI</div>
                <div className="fc-gold" style={{ fontSize: 12 }}>earn {Math.floor(amount * brand.gc.rates.upi / 100)} FC</div>
              </button>
              <button className={`payment-option ${payment === 'cc' ? 'selected' : ''}`} onClick={() => setPayment('cc')}>
                <div style={{ fontSize: 16 }}>💳</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>Credit Card</div>
                <div className="fc-gold" style={{ fontSize: 12 }}>earn {Math.floor(amount * brand.gc.rates.cc / 100)} FC</div>
              </button>
            </div>
          </div>

          {/* CC warning */}
          {showCCWarning && (
            <div style={{ background: '#FEF9C3', borderRadius: 10, padding: '10px 12px', marginBottom: 16, fontSize: 13, color: '#854D0E' }}>
              ⚠️ Check if your card earns rewards on gift cards. Many cards exclude gift card MCC from earning.
              <br /><strong>{userCard.name}: 0 RP on gift cards.</strong>
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 12, fontWeight: 700, display: 'block', marginTop: 4, paddingLeft: 0 }}
                onClick={() => navigate('CardDetail', { cardId: userCard.id })}>
                See your card's rules →
              </button>
            </div>
          )}

          {/* FC Redemption */}
          {user.fcBalance >= 1 && amount > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div className="label" style={{ marginBottom: 10 }}>Redeem Flip Coins</div>
              <div className="card card-pad">
                <div className="row-between" style={{ marginBottom: 10 }}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Redeem</span>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{fcRedeem} FC</span>
                </div>
                <input type="range" min={0} max={maxFcRedeem} value={fcRedeem}
                  onChange={e => setFcRedeem(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)', marginBottom: 8 }} />
                <div className="row-between">
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>0 FC</span>
                  <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>Max: {maxFcRedeem} FC (75% of ₹{amount.toLocaleString()})</span>
                </div>
                {fcRedeem > 0 && (
                  <div style={{ marginTop: 10, padding: '8px 10px', background: 'var(--primary-light)', borderRadius: 8, fontSize: 13 }}>
                    You pay: ₹{amountPaid.toLocaleString()} · FC earned: 🪙 {fcEarned} FC
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pro upsell */}
          {!user.isPro && fcEarned > 0 && (
            <div style={{ background: '#FEF9C3', borderRadius: 10, padding: '10px 12px', marginBottom: 16, fontSize: 13 }}>
              🪙 You'll earn {fcEarned} FC on this purchase.
              <br />⭐ With Pro, you'd earn {fcEarned * 2} FC — missing {fcEarned} FC (₹{fcEarned}).
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: 12, fontWeight: 700, paddingLeft: 0, display: 'block', marginTop: 4 }}
                onClick={() => navigate('Pro')}>
                See Pro Plans →
              </button>
            </div>
          )}

          <button className="btn btn-primary" style={{ fontSize: 16 }}
            onClick={() => navigate('GCCheckout', { brandId: brand.id, amount, payment, fcRedeemed: fcRedeem, fcEarned })}>
            Buy Gift Card · ₹{amountPaid.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}
