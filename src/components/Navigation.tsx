import React from 'react';
import { Video, Gamepad2, MessageCircle, User, ShoppingBag, Crown, Wallet } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'live', icon: Video, label: 'En Vivo' },
    { id: 'games', icon: Gamepad2, label: 'Juegos' },
    { id: 'chat', icon: MessageCircle, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Perfil' },
    { id: 'store', icon: ShoppingBag, label: 'Tienda' },
    { id: 'vip', icon: Crown, label: 'VIP' },
    { id: 'wallet', icon: Wallet, label: 'Cartera' }
  ];

  return (
    <nav className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'text-pink-400 bg-pink-400/10' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
              <span className="text-xs font-medium">{tab.label}</span>
              {isActive && (
                <div className="w-1 h-1 bg-pink-400 rounded-full animate-pulse"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;