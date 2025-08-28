import React, { useState } from 'react';
import { Diamond, Coins, ShoppingCart, Gift, Crown, Star, Zap } from 'lucide-react';
import { StoreItem } from '../types';
import { useAuth } from '../contexts/AuthContext';

const diamondPackages: StoreItem[] = [
  { id: '1', name: '100 Diamantes', amount: 100, price: 0.99, currency: 'USD' },
  { id: '2', name: '500 Diamantes', amount: 500, price: 4.99, currency: 'USD', bonus: 50 },
  { id: '3', name: '1,200 Diamantes', amount: 1200, price: 9.99, currency: 'USD', bonus: 200, popular: true },
  { id: '4', name: '2,500 Diamantes', amount: 2500, price: 19.99, currency: 'USD', bonus: 500 },
  { id: '5', name: '6,500 Diamantes', amount: 6500, price: 49.99, currency: 'USD', bonus: 1500 },
  { id: '6', name: '14,000 Diamantes', amount: 14000, price: 99.99, currency: 'USD', bonus: 4000 }
];

const coinPackages: StoreItem[] = [
  { id: '7', name: '1,000 Monedas', amount: 1000, price: 0.99, currency: 'USD' },
  { id: '8', name: '5,500 Monedas', amount: 5500, price: 4.99, currency: 'USD', bonus: 500 },
  { id: '9', name: '12,000 Monedas', amount: 12000, price: 9.99, currency: 'USD', bonus: 2000, popular: true },
  { id: '10', name: '27,000 Monedas', amount: 27000, price: 19.99, currency: 'USD', bonus: 5000 },
  { id: '11', name: '70,000 Monedas', amount: 70000, price: 49.99, currency: 'USD', bonus: 15000 },
  { id: '12', name: '150,000 Monedas', amount: 150000, price: 99.99, currency: 'USD', bonus: 40000 }
];

const Store: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diamonds' | 'coins' | 'vip' | 'gifts'>('diamonds');
  const { user, updateUser } = useAuth();

  const purchaseItem = (item: StoreItem) => {
    // Simular compra
    if (user) {
      if (item.name.includes('Diamantes')) {
        updateUser({ diamonds: user.diamonds + item.amount + (item.bonus || 0) });
      } else if (item.name.includes('Monedas')) {
        updateUser({ coins: user.coins + item.amount + (item.bonus || 0) });
      }
    }
  };

  const vipBenefits = [
    { level: 1, price: 4.99, benefits: ['Sin anuncios', '+10% monedas en juegos', 'Insignia VIP'] },
    { level: 2, price: 9.99, benefits: ['Todo VIP 1', '+20% experiencia', 'Acceso prioritario'] },
    { level: 3, price: 19.99, benefits: ['Todo VIP 2', 'Regalos exclusivos', 'Chat privilegiado'] },
    { level: 4, price: 39.99, benefits: ['Todo VIP 3', '+50% diamantes gratis', 'Efectos especiales'] },
    { level: 5, price: 99.99, benefits: ['Todo VIP 4', 'Corona dorada', 'Acceso completo VIP'] }
  ];

  const premiumGifts = [
    { id: '1', name: 'Rosa Dorada', cost: 100, icon: '🌹', rarity: 'epic' },
    { id: '2', name: 'Auto Deportivo', cost: 500, icon: '🏎️', rarity: 'legendary' },
    { id: '3', name: 'Castillo', cost: 1000, icon: '🏰', rarity: 'mythic' },
    { id: '4', name: 'Fuegos Artificiales', cost: 200, icon: '🎆', rarity: 'rare' },
    { id: '5', name: 'Avión Privado', cost: 2000, icon: '✈️', rarity: 'mythic' },
    { id: '6', name: 'Diamante Gigante', cost: 5000, icon: '💎', rarity: 'mythic' }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'epic': return 'from-purple-500 to-pink-500';
      case 'legendary': return 'from-orange-500 to-red-500';
      case 'mythic': return 'from-yellow-400 to-orange-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Tienda</h2>
        <p className="text-gray-400">Mejora tu experiencia con nuestros paquetes premium</p>
      </div>

      {/* Balance */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
          <div className="flex items-center space-x-2 mb-2">
            <Diamond className="w-5 h-5 text-blue-400" />
            <span className="text-blue-300 font-medium">Diamantes</span>
          </div>
          <div className="text-2xl font-bold text-white">{user?.diamonds.toLocaleString()}</div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-4 border border-yellow-500/30">
          <div className="flex items-center space-x-2 mb-2">
            <Coins className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-300 font-medium">Monedas</span>
          </div>
          <div className="text-2xl font-bold text-white">{user?.coins.toLocaleString()}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-800 rounded-xl p-1">
        {[
          { id: 'diamonds', name: 'Diamantes', icon: Diamond },
          { id: 'coins', name: 'Monedas', icon: Coins },
          { id: 'vip', name: 'VIP', icon: Crown },
          { id: 'gifts', name: 'Regalos', icon: Gift }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'diamonds' && (
          <div className="grid grid-cols-2 gap-4">
            {diamondPackages.map((item) => (
              <div
                key={item.id}
                className={`bg-gray-800 rounded-xl p-4 border relative ${
                  item.popular ? 'border-pink-500 bg-gradient-to-br from-pink-500/10 to-purple-500/10' : 'border-gray-700'
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    POPULAR
                  </div>
                )}
                
                <div className="text-center">
                  <Diamond className={`w-8 h-8 mx-auto mb-2 ${item.popular ? 'text-pink-400' : 'text-blue-400'}`} />
                  <h3 className="text-white font-semibold mb-1">{item.name}</h3>
                  {item.bonus && (
                    <p className="text-green-400 text-sm mb-2">+{item.bonus} bonus</p>
                  )}
                  <div className="text-2xl font-bold text-white mb-3">
                    ${item.price}
                  </div>
                  <button
                    onClick={() => purchaseItem(item)}
                    className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors ${
                      item.popular
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'coins' && (
          <div className="grid grid-cols-2 gap-4">
            {coinPackages.map((item) => (
              <div
                key={item.id}
                className={`bg-gray-800 rounded-xl p-4 border relative ${
                  item.popular ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/10 to-orange-500/10' : 'border-gray-700'
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                    POPULAR
                  </div>
                )}
                
                <div className="text-center">
                  <Coins className={`w-8 h-8 mx-auto mb-2 ${item.popular ? 'text-yellow-400' : 'text-yellow-500'}`} />
                  <h3 className="text-white font-semibold mb-1">{item.name}</h3>
                  {item.bonus && (
                    <p className="text-green-400 text-sm mb-2">+{item.bonus.toLocaleString()} bonus</p>
                  )}
                  <div className="text-2xl font-bold text-white mb-3">
                    ${item.price}
                  </div>
                  <button
                    onClick={() => purchaseItem(item)}
                    className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors ${
                      item.popular
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:from-yellow-600 hover:to-orange-600'
                        : 'bg-yellow-600 text-white hover:bg-yellow-700'
                    }`}
                  >
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'vip' && (
          <div className="space-y-4">
            {vipBenefits.map((vip) => (
              <div
                key={vip.level}
                className={`bg-gray-800 rounded-xl p-6 border ${
                  user?.vipLevel === vip.level ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/10 to-orange-500/10' : 'border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-full">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">VIP Nivel {vip.level}</h3>
                      <p className="text-gray-400">Acceso premium completo</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">${vip.price}</div>
                    <div className="text-sm text-gray-400">por mes</div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  {vip.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors ${
                    user?.vipLevel === vip.level
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:from-yellow-600 hover:to-orange-600'
                  }`}
                  disabled={user?.vipLevel === vip.level}
                >
                  {user?.vipLevel === vip.level ? 'Activo' : 'Suscribirse'}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gifts' && (
          <div className="grid grid-cols-2 gap-4">
            {premiumGifts.map((gift) => (
              <div
                key={gift.id}
                className={`bg-gray-800 rounded-xl p-4 border bg-gradient-to-br ${getRarityColor(gift.rarity)}/10 border-opacity-30`}
                style={{ borderColor: gift.rarity === 'epic' ? '#8B5CF6' : gift.rarity === 'legendary' ? '#F97316' : '#EAB308' }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{gift.icon}</div>
                  <h3 className="text-white font-semibold mb-2">{gift.name}</h3>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <Diamond className="w-4 h-4 text-blue-400" />
                    <span className="text-white font-bold">{gift.cost.toLocaleString()}</span>
                  </div>
                  <button className={`w-full bg-gradient-to-r ${getRarityColor(gift.rarity)} text-white font-semibold py-2 px-4 rounded-lg hover:scale-105 transition-transform`}>
                    <ShoppingCart className="inline-block w-4 h-4 mr-1" />
                    Comprar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Daily Deals */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl font-bold text-white">Ofertas Especiales</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Diamond className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <div className="text-white font-semibold">Bonus Diario</div>
            <div className="text-gray-300 text-sm mb-3">+100 Diamantes gratis</div>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
              Reclamar
            </button>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Coins className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-white font-semibold">Multiplicador</div>
            <div className="text-gray-300 text-sm mb-3">x2 monedas por 1 hora</div>
            <button className="w-full bg-yellow-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-yellow-700 transition-colors">
              Activar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Store;