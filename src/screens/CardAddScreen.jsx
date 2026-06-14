import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { cardCatalog } from '../data/mockData';

const BANKS = ['HDFC', 'ICICI', 'Axis', 'SBI', 'Amex', 'Kotak', 'Yes Bank', 'IDFC First'];

export default function CardAddScreen() {
  const { navigate, goBack } = useNav();
  const { addCard } = useApp();
  const [step, setStep] = useState(1);
  const [selectedBank, setSelectedBank] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  const bankCards = selectedBank
    ? cardCatalog.filter(c => c.bank === selectedBank)
    : [];

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      addCard(selectedCard);
      setTimeout(() => { setStep(4); }, 800);
    }, 2000);
  };

  return (
    <div>
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">Add Credit Card</div>
      </div>

      <div className="screen-scroll no-nav">
        {/* Step indicator */}
        {step < 4 && (
          <div style={{ padding: '16px 16px 0' }}>
            <div className="step-indicator">
              {[1, 2, 3].map(s => (
                <div key={s} className={`step-dot ${step === s ? 'active' : step > s ? 'done' : ''}`} />
              ))}
            </div>
            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Step {step} of 3 · {['Select Bank', 'Select Card', 'Verify Card'][step - 1]}
            </div>
          </div>
        )}

        {/* Step 1: Select Bank */}
        {step === 1 && (
          <div style={{ padding: '0 16px' }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Select your bank</div>
            <div className="text-muted" style={{ marginBottom: 16 }}>We support all major Indian banks</div>
            <div className="grid-2">
              {BANKS.map(bank => (
                <button key={bank}
                  onClick={() => { setSelectedBank(bank); setStep(2); }}
                  style={{
                    background: '#fff', border: '1.5px solid var(--border)', borderRadius: 12,
                    padding: '14px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center',
                    gap: 10, fontFamily: 'Lato', fontWeight: 700, fontSize: 14, color: 'var(--text-primary)',
                  }}>
                  <span style={{ fontSize: 20 }}>🏦</span> {bank}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Card */}
        {step === 2 && (
          <div style={{ padding: '0 16px' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontFamily: 'Lato', fontWeight: 700, fontSize: 14, marginBottom: 16, padding: 0 }}
              onClick={() => setStep(1)}>
              ← Change bank
            </button>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{selectedBank} Cards</div>
            <div className="text-muted" style={{ marginBottom: 16 }}>Select your card variant</div>

            {bankCards.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {bankCards.map(card => (
                  <button key={card.id}
                    onClick={() => { setSelectedCard(card); setStep(3); }}
                    style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: 12, padding: 0, cursor: 'pointer', overflow: 'hidden', textAlign: 'left', fontFamily: 'Lato' }}>
                    <div style={{ background: card.color, padding: '12px 14px', color: '#fff' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.85, marginBottom: 4 }}>{card.bank}</div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{card.name}</div>
                    </div>
                    <div style={{ padding: '10px 14px' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
                        Best for: {card.bestFor.join(' · ')}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{card.tagline}</div>
                    </div>
                  </button>
                ))}
                <div style={{ marginTop: 8, padding: '12px 14px', background: 'var(--background)', borderRadius: 10, fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
                  Don't see your card? More variants coming soon.
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🏦</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 4 }}>
                  Cards from {selectedBank} coming soon
                </div>
                <div className="text-muted">We're adding more bank card variants every week.</div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Penny Drop Verification */}
        {step === 3 && selectedCard && (
          <div style={{ padding: '0 16px' }}>
            {/* Selected card preview */}
            <div style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
              <div style={{ background: selectedCard.color, padding: '20px', color: '#fff' }}>
                <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.8, marginBottom: 16 }}>{selectedCard.bank}</div>
                <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{selectedCard.name}</div>
                <div style={{ fontSize: 13, opacity: 0.8 }}>•••• •••• •••• ••••</div>
              </div>
            </div>

            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Verify your card</div>
            <div className="text-muted" style={{ marginBottom: 16, lineHeight: 1.5 }}>
              FLIP uses a ₹1 penny drop to verify card ownership. The amount is auto-reversed within 24 hours.
              <br /><br />
              <strong>FLIP never sees your card number.</strong> Verification is handled securely via your payment app.
            </div>

            <div style={{ background: 'var(--primary-light)', borderRadius: 10, padding: '12px 14px', marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary-dark)', marginBottom: 4 }}>🪙 Bonus on verification</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Earn 50 FC instantly when your card is verified.</div>
            </div>

            {verifying ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: 36, marginBottom: 12, animation: 'spin 1s linear infinite' }}>⏳</div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Verifying via ₹1 penny drop...</div>
                <div className="text-muted">This will take a few seconds</div>
              </div>
            ) : verified ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 8 }}>✅</div>
                <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--success)' }}>Card Verified!</div>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={handleVerify}>
                Verify Card — ₹1 Penny Drop
              </button>
            )}
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && selectedCard && (
          <div style={{ padding: '0 16px', textAlign: 'center', paddingTop: 32 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Card Added!</div>
            <div className="text-muted" style={{ marginBottom: 20 }}>
              {selectedCard.name} is now linked to your FLIP account.
            </div>
            <div style={{ background: 'var(--primary-light)', borderRadius: 12, padding: '14px', marginBottom: 24, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 24 }}>🪙</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 900, fontSize: 18 }} className="fc-gold">50 FC added!</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>First card verification bonus</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => navigate('CardOffers', { cardId: selectedCard.id })}>
                See offers on this card →
              </button>
              <button className="btn btn-outline" onClick={() => navigate('Search')}>
                Search brands to save on
              </button>
              <button className="btn btn-ghost" onClick={() => navigate('Cards')}>
                Back to My Cards
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
      `}</style>
    </div>
  );
}
