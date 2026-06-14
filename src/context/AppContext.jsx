import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

const INITIAL_STATE = {
  user: {
    name: 'Vedant',
    hasCard: false,
    isPro: false,
    proTrial: false,
    proTrialDaysLeft: 0,
    fcBalance: 400,
    fcPending: 200,
    fabQueriesLeft: 47,
    fabQuotaTotal: 100,
    referralCode: 'VEDANT23',
    referralCount: 3,
    referralVerified: 2,
    referralFCEarned: 150,
    rpBalance: 12400,
  },
  cards: [],
  activity: [
    { id: 1, type: 'earn', amount: 100, description: 'Amazon GC purchase', date: '02 Jun', status: 'usable' },
    { id: 2, type: 'earn', amount: 80, description: 'boAt affiliate', date: '29 May', status: 'pending' },
    { id: 3, type: 'earn', amount: 50, description: 'Card verification', date: '15 May', status: 'usable' },
    { id: 4, type: 'redeem', amount: 750, description: 'Redeemed on Swiggy GC', date: '10 May', status: 'used' },
    { id: 5, type: 'earn', amount: 200, description: 'Refer & Earn', date: '08 May', status: 'usable' },
  ],
};

export function AppProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE);

  const addCard = (card) => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, hasCard: true, fcBalance: prev.user.fcBalance + 50 },
      cards: [...prev.cards, card],
      activity: [
        { id: Date.now(), type: 'earn', amount: 50, description: 'Card verified — bonus FC', date: 'Today', status: 'usable' },
        ...prev.activity,
      ],
    }));
  };

  const purchaseGC = ({ brand, fcRedeemed, fcEarned }) => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, fcBalance: prev.user.fcBalance - fcRedeemed + fcEarned },
      activity: [
        { id: Date.now(), type: 'earn', amount: fcEarned, description: `${brand} GC purchase`, date: 'Today', status: 'usable' },
        ...prev.activity,
      ],
    }));
  };

  const upgradePro = () => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, isPro: true, fabQueriesLeft: 300, fabQuotaTotal: 300 },
    }));
  };

  const useFABQuery = () => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, fabQueriesLeft: Math.max(0, prev.user.fabQueriesLeft - 1) },
    }));
  };

  return (
    <AppContext.Provider value={{ state, addCard, purchaseGC, upgradePro, useFABQuery }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
