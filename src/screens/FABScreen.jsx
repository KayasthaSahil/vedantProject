import React, { useState, useRef, useEffect } from 'react';
import { useNav } from '../context/NavContext';
import { useApp } from '../context/AppContext';
import { brands, fabResponses, fabSuggestions } from '../data/mockData';

function getResponse(query, hasCard, userCards) {
  const q = query.toLowerCase();
  for (const [key, resp] of Object.entries(fabResponses)) {
    if (q.includes(key) || q.includes(resp.brand.toLowerCase())) {
      return resp;
    }
  }
  // Generic responses
  if (q.includes('fc') || q.includes('coin') || q.includes('earn')) {
    return {
      brand: null, hasCard,
      content: `Here's how to earn more Flip Coins:\n\n🎁 Gift Cards — earn FC on every purchase\n   • UPI rate: full FC rate\n   • Credit Card: FC rate − 2% MDR\n\n🏷️ Brand Deals — earn FC via affiliate\n   • FC credited in 3–30 days after brand approval\n   • Pending until brand confirms\n\n👤 Refer & Earn\n   • Friend verifies card → you earn 50 FC\n\n⭐ Upgrade to Pro\n   • Earn 2× FC on all GC purchases & deals`,
      ctaA: 'View Gift Cards →',
      ctaB: 'Upgrade to Pro →',
      brandId: null,
    };
  }
  if (q.includes('card') || q.includes('best card') || q.includes('compare')) {
    return {
      brand: null, hasCard,
      content: `Card comparison for common brands:\n\n📱 Croma / Electronics:\n   No HDFC Regalia CC offer → use GC (earn FC)\n\n🍕 Zomato / Dining:\n   HDFC Regalia: 10% off (Path B wins at ₹126 vs ₹20)\n\n🛒 Amazon / Shopping:\n   HDFC Regalia: 5% off, but GC earns 200 FC on ₹2k\n   Path A (GC) wins at ₹200 vs ₹126\n\n👗 Myntra:\n   Axis Flipkart: 4% off + GC earns 6% FC\n   Run comparison on each brand page.`,
      ctaA: 'View My Cards →',
      ctaB: null,
      brandId: null,
    };
  }
  if (q.includes('food') || q.includes('swiggy') || q.includes('restau')) {
    return {
      brand: 'Swiggy', hasCard,
      content: `For food brands:\n\n🍕 Zomato — HDFC Regalia:\n   Path B (pay direct): 10% off + rewards = ₹126\n   Path A (GC): only ₹20 FC\n   → Use your card directly at Zomato\n\n🛵 Swiggy:\n   No CC offer found\n   GC option: earn 50 FC/₹1,000 (UPI)\n   Affiliate deal: code SWIGGY10\n\nRecommendation: For Zomato, use your HDFC card directly. For Swiggy, buy a GC first.`,
      ctaA: 'Zomato options →',
      ctaB: 'Buy Swiggy GC →',
      brandId: 'swiggy',
    };
  }
  return {
    brand: null, hasCard,
    content: `I can help you find the best way to save at any brand.\n\nTry asking:\n• "Best way to pay at Amazon?"\n• "Croma savings"\n• "Compare my cards"\n• "How to earn more FC?"\n\nOr search for any brand name.`,
    ctaA: 'Search Brands →',
    ctaB: null,
    brandId: null,
  };
}

export default function FABScreen() {
  const { navigate, goBack } = useNav();
  const { state, useFABQuery } = useApp();
  const { user } = state;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim() || loading || user.fabQueriesLeft <= 0) return;
    const query = text.trim();
    setMessages(prev => [...prev, { type: 'user', text: query }]);
    setInput('');
    setLoading(true);
    useFABQuery();

    setTimeout(() => {
      const resp = getResponse(query, user.hasCard, state.cards);
      setMessages(prev => [...prev, { type: 'bot', response: resp }]);
      setLoading(false);
    }, 800);
  };

  const quotaExhausted = user.fabQueriesLeft <= 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div className="header">
        <button className="back-btn" onClick={goBack}>←</button>
        <div className="header-title">🤖 FLIP AI</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>
          {user.fabQueriesLeft} queries left
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--background)' }}>
        {/* Welcome message */}
        {messages.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="chat-bubble chat-bot">
              {user.hasCard ? (
                <>
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Based on your {state.cards[0]?.name || 'added card'}:</div>
                  <div>💳 Use it directly on Zomato → 10% off (CC offer live)</div>
                  <div style={{ marginTop: 4 }}>🎁 Amazon GC available → earn 100 FC</div>
                  <div style={{ marginTop: 4 }}>⭐ Croma GC + Admitad deal → stack 2 layers</div>
                </>
              ) : (
                <>
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>Hi! I help you find the best way to pay at any brand.</div>
                  <div>Add a card to get personalized savings advice.</div>
                  <button className="btn btn-sm btn-primary" style={{ marginTop: 10, width: 'auto' }}
                    onClick={() => navigate('CardAdd')}>
                    + Add Your Card
                  </button>
                </>
              )}
            </div>

            {/* Suggestion chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {fabSuggestions.map(s => (
                <button key={s.id} className="chip" style={{ fontSize: 12 }}
                  onClick={() => sendMessage(s.query)}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* Brand quick chips */}
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, marginTop: 4 }}>Or ask about a brand:</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Amazon', 'Zomato', 'Croma', 'Swiggy', 'Myntra'].map(b => (
                <button key={b} className="chip" style={{ fontSize: 12 }}
                  onClick={() => sendMessage(`Best way to buy something on ${b}?`)}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {msg.type === 'user' ? (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div className="chat-bubble chat-user">{msg.text}</div>
              </div>
            ) : (
              <div>
                <div className="chat-bubble chat-bot">
                  <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>🤖 FLIP AI</div>
                  <div style={{ fontSize: 13 }}>{msg.response.content}</div>
                  {(msg.response.ctaA || msg.response.ctaB) && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                      {msg.response.ctaA && (
                        <button className="btn btn-sm btn-primary" style={{ width: 'auto', fontSize: 12 }}
                          onClick={() => {
                            if (msg.response.brandId) navigate('GCDetail', { brandId: msg.response.brandId });
                            else if (msg.response.ctaA.includes('Cards')) navigate('Cards');
                            else if (msg.response.ctaA.includes('Gift')) navigate('GiftCards');
                            else if (msg.response.ctaA.includes('Pro')) navigate('Pro');
                            else if (msg.response.ctaA.includes('Search')) navigate('Search');
                          }}>
                          {msg.response.ctaA}
                        </button>
                      )}
                      {msg.response.ctaB && (
                        <button className="btn btn-sm btn-outline" style={{ width: 'auto', fontSize: 12 }}
                          onClick={() => {
                            if (msg.response.ctaB.includes('Pro')) navigate('Pro');
                            else if (msg.response.brandId) navigate('BrandDetail', { brandId: msg.response.brandId });
                          }}>
                          {msg.response.ctaB}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble chat-bot" style={{ width: 60 }}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite' }} />
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite 0.2s' }} />
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite 0.4s' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div style={{ background: '#fff', borderTop: '1px solid var(--border)', padding: '12px 16px' }}>
        {quotaExhausted ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>You've used all queries this month.</div>
            <button className="btn btn-sm btn-primary" style={{ width: 'auto', margin: '0 auto' }} onClick={() => navigate('Pro')}>
              Buy Pro Again
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <input
              style={{ flex: 1, background: 'var(--background)', border: 'none', borderRadius: 20, padding: '10px 16px', fontSize: 14, fontFamily: 'Lato', outline: 'none', color: 'var(--text-primary)' }}
              placeholder="Ask about any brand or savings..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            />
            <button
              style={{ width: 40, height: 40, borderRadius: 20, background: input.trim() ? 'var(--primary)' : 'var(--border)', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}>
              ↑
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.3 } 50% { opacity: 1 } }
      `}</style>
    </div>
  );
}
