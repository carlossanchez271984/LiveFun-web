import React from 'react';
import { Bell, Search, Menu, Diamond, Coins } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Logo from './Logo';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user } = useAuth();

  return (
    <header className="bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white p-4 shadow-2xl relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.3) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200 hover:scale-110"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-3">
            <Logo size="md" />
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                LiveParty
              </h1>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-300">EN VIVO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Currency Display */}
          <div className="flex items-center space-x-3 bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10">
            <div className="flex items-center space-x-1">
              <Diamond className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold">{user?.diamonds.toLocaleString()}</span>
            </div>
            <div className="w-px h-4 bg-gray-600"></div>
            <div className="flex items-center space-x-1">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold">{user?.coins.toLocaleString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <button className="p-2 hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110 relative">
            <Bell className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </button>

          <button className="p-2 hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110">
            <Search className="w-5 h-5" />
          </button>

          {/* User Avatar */}
          <div className="relative">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-10 h-10 rounded-full border-2 border-pink-400 shadow-lg hover:scale-110 transition-transform duration-200"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;