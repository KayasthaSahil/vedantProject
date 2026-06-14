import React from 'react';
import { NavProvider, useNav } from './context/NavContext';
import { AppProvider } from './context/AppContext';
import BottomNav from './components/BottomNav';

import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import BrandDetailScreen from './screens/BrandDetailScreen';
import GiftCardsScreen from './screens/GiftCardsScreen';
import GCDetailScreen from './screens/GCDetailScreen';
import GCCheckoutScreen from './screens/GCCheckoutScreen';
import GCSuccessScreen from './screens/GCSuccessScreen';
import FABScreen from './screens/FABScreen';
import CoinsScreen from './screens/CoinsScreen';
import AccountScreen from './screens/AccountScreen';
import CardsScreen from './screens/CardsScreen';
import CardAddScreen from './screens/CardAddScreen';
import CardDetailScreen from './screens/CardDetailScreen';
import CardOffersScreen from './screens/CardOffersScreen';
import ProScreen from './screens/ProScreen';
import AffiliateScreen from './screens/AffiliateScreen';
import AffiliateDetailScreen from './screens/AffiliateDetailScreen';
import ReferScreen from './screens/ReferScreen';

const SCREENS = {
  Home: HomeScreen,
  Search: SearchScreen,
  BrandDetail: BrandDetailScreen,
  GiftCards: GiftCardsScreen,
  GCDetail: GCDetailScreen,
  GCCheckout: GCCheckoutScreen,
  GCSuccess: GCSuccessScreen,
  FAB: FABScreen,
  Coins: CoinsScreen,
  Account: AccountScreen,
  Cards: CardsScreen,
  CardAdd: CardAddScreen,
  CardDetail: CardDetailScreen,
  CardOffers: CardOffersScreen,
  Pro: ProScreen,
  Affiliate: AffiliateScreen,
  AffiliateDetail: AffiliateDetailScreen,
  Refer: ReferScreen,
};

const TAB_SCREENS = new Set(['Home', 'Search', 'Coins', 'Account']);

function AppContent() {
  const { current, isRoot, activeTab } = useNav();
  const Screen = SCREENS[current.screen] || HomeScreen;
  const showBottomNav = TAB_SCREENS.has(current.screen);

  return (
    <div className="phone-screen">
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Screen params={current.params || {}} />
      </div>
      {showBottomNav && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavProvider>
        <div className="app-wrapper">
          <AppContent />
        </div>
      </NavProvider>
    </AppProvider>
  );
}
