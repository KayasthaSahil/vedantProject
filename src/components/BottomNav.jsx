import React from 'react';
import { useNav } from '../context/NavContext';

const TABS = [
  { id: 'Home', icon: '🏠', label: 'Home' },
  { id: 'Search', icon: '🔍', label: 'Search' },
  { id: 'Coins', icon: '🪙', label: 'Coins' },
  { id: 'Account', icon: '👤', label: 'Account' },
];

export default function BottomNav() {
  const { switchTab, activeTab } = useNav();

  return (
    <div className="bottom-nav">
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => switchTab(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
