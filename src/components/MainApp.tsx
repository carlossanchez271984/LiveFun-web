import React, { useState } from 'react';
import Header from './Header';
import Navigation from './Navigation';
import LiveStreams from './LiveStreams';
import Games from './Games';
import Chat from './Chat';
import Profile from './Profile';
import Store from './Store';
import VipCenter from './VipCenter';
import Wallet from './Wallet';
import BackgroundElements from './BackgroundElements';

const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('live');
  const [menuOpen, setMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'live':
        return <LiveStreams />;
      case 'games':
        return <Games />;
      case 'chat':
        return <Chat />;
      case 'profile':
        return <Profile />;
      case 'store':
        return <Store />;
      case 'vip':
        return <VipCenter />;
      case 'wallet':
        return <Wallet />;
      default:
        return <LiveStreams />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col relative overflow-hidden">
      <BackgroundElements />
      
      <Header onMenuClick={() => setMenuOpen(!menuOpen)} />
      
      <main className="flex-1 overflow-y-auto relative z-10">
        {renderContent()}
      </main>
      
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default MainApp;