import React, { createContext, useContext, useState } from 'react';

const NavContext = createContext(null);

export function NavProvider({ children }) {
  const [stack, setStack] = useState([{ screen: 'Home', params: {} }]);
  const [activeTab, setActiveTab] = useState('Home');

  const navigate = (screen, params = {}) => {
    setStack(prev => [...prev, { screen, params }]);
  };

  const goBack = () => {
    setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setStack([{ screen: tab, params: {} }]);
  };

  const goHome = () => {
    setActiveTab('Home');
    setStack([{ screen: 'Home', params: {} }]);
  };

  const current = stack[stack.length - 1];
  const isRoot = stack.length === 1;

  return (
    <NavContext.Provider value={{ navigate, goBack, switchTab, goHome, current, isRoot, activeTab }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}
