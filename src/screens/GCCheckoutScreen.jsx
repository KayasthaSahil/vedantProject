import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands } from '../data/mockData';

export default function GCCheckoutScreen({ params }) {
  const { navigate, goBack } = useNav();
  const { purchaseGC } = useApp();
  const [loading, setLoading] = useState(false);

  const brand = brands.find(b => b.id === params.brandId);
  if (!brand) return null;

  const { amount, payment, fcRedeemed, fcEarned } = params;
  const amountPaid = amount - fcRedeemed;

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      purchaseGC({ brand: brand.name, fcRedeemed, fcEarned });
      navigate('GCSuccess', {
        brandId: brand.id,
        amount,
        fcEarned,
        code: `${brand.name.substring(0, 4).toUpperCase()}-XXXX-XXXX-XXXX`,
        pin: '1234',
      });
    }, 1500);
  };

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">Confirm Purchase</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Order card */}
        <div style={{ margin: '16px' }}>
          <div className="card card-pad">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <div className="logo-box" style={{ width: 52, height: 52 }}>{brand.logo}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{brand.name} Gift Card</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Digital delivery · Instant</div>
              </div>
            </div>
            <div className="divider" />

            <div className="row-between" style={{ paddingTop: 4, marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Face Value</span>
              <span style={{ fontWeight: 700, fontSize: 14 }}>₹{amount.toLocaleString()}</span>
            </div>

            {fcRedeemed > 0 && (
              <div className="row-between" style={{ marginBottom: 8 }}>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>FC Redeemed ({fcRedeemed} FC)</span>
                <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--success)' }}>−₹{fcRedeemed.toLocaleString()}</span>
              </div>
            )}

            <div className="divider" />

            <div className="row-between" style={{ marginBottom: 4 }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>You Pay</span>
              <span style={{ fontSize: 20, fontWeight: 900, color: 'var(--primary)' }}>₹{amountPaid.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* FC earned */}
        <div style={{ margin: '0 16px 16px' }}>
          <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>FC You'll Earn</div>
              <div className="fc-gold" style={{ fontSize: 20, fontWeight: 900 }}>🪙 {fcEarned} FC</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Payment via</div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--primary)' }}>{payment === 'upi' ? 'UPI — Google Pay' : 'Credit Card'}</div>
            </div>
          </div>
        </div>

        {/* Security note */}
        <div style={{ margin: '0 16px 24px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>🔒</span>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
            Secure payment · Gift card code delivered instantly after payment.
            FLIP never stores your card details.
          </div>
        </div>

        <div style={{ padding: '0 16px' }}>
          <button className="btn btn-primary" style={{ fontSize: 16 }} onClick={handlePay} disabled={loading}>
            {loading ? (
              <span>Processing…</span>
            ) : (
              <span>Confirm & Pay · ₹{amountPaid.toLocaleString()}</span>
            )}
          </button>
          <button className="btn btn-ghost" style={{ marginTop: 10 }} onClick={goBack}>
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
