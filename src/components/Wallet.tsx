import React, { useState } from 'react';
import { Wallet as WalletIcon, CreditCard, History, TrendingUp, ArrowUpRight, ArrowDownLeft, Plus, Minus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'bonus';
  amount: number;
  currency: 'diamonds' | 'coins';
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
}

const Wallet: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'earnings'>('overview');

  const mockTransactions: Transaction[] = [
    {
      id: '1',
      type: 'income',
      amount: 500,
      currency: 'diamonds',
      description: 'Compra de paquete Premium',
      timestamp: new Date(Date.now() - 3600000),
      status: 'completed'
    },
    {
      id: '2',
      type: 'expense',
      amount: 100,
      currency: 'diamonds',
      description: 'Regalo enviado a María',
      timestamp: new Date(Date.now() - 7200000),
      status: 'completed'
    },
    {
      id: '3',
      type: 'bonus',
      amount: 1000,
      currency: 'coins',
      description: 'Bonus diario completado',
      timestamp: new Date(Date.now() - 86400000),
      status: 'completed'
    },
    {
      id: '4',
      type: 'income',
      amount: 2500,
      currency: 'coins',
      description: 'Ganancia por streaming',
      timestamp: new Date(Date.now() - 172800000),
      status: 'completed'
    },
    {
      id: '5',
      type: 'expense',
      amount: 50,
      currency: 'diamonds',
      description: 'Efecto especial comprado',
      timestamp: new Date(Date.now() - 259200000),
      status: 'completed'
    }
  ];

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'income': return <ArrowDownLeft className="w-4 h-4 text-green-400" />;
      case 'expense': return <ArrowUpRight className="w-4 h-4 text-red-400" />;
      case 'bonus': return <Plus className="w-4 h-4 text-blue-400" />;
      default: return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'pending': return 'text-yellow-400';
      case 'failed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const totalDiamondsSpent = mockTransactions
    .filter(t => t.currency === 'diamonds' && t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalCoinsEarned = mockTransactions
    .filter(t => t.currency === 'coins' && (t.type === 'income' || t.type === 'bonus'))
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4">
          <WalletIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Mi Cartera</h2>
        <p className="text-gray-400">Administra tus diamantes, monedas y transacciones</p>
      </div>

      {/* Balance Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="text-blue-300 font-medium">Diamantes</div>
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {user?.diamonds.toLocaleString()}
          </div>
          <div className="text-green-400 text-sm">+12% este mes</div>
        </div>

        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border border-yellow-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="text-yellow-300 font-medium">Monedas</div>
            <TrendingUp className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {user?.coins.toLocaleString()}
          </div>
          <div className="text-green-400 text-sm">+8% este mes</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-center">
            <div className="text-xl font-bold text-white">{totalDiamondsSpent.toLocaleString()}</div>
            <div className="text-gray-400 text-sm">Diamantes gastados</div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-center">
            <div className="text-xl font-bold text-white">{totalCoinsEarned.toLocaleString()}</div>
            <div className="text-gray-400 text-sm">Monedas ganadas</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-800 rounded-xl p-1">
        {[
          { id: 'overview', name: 'Resumen', icon: WalletIcon },
          { id: 'transactions', name: 'Transacciones', icon: History },
          { id: 'earnings', name: 'Ganancias', icon: TrendingUp }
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

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Payment Methods */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Métodos de Pago</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-6 h-6 text-blue-400" />
                    <div>
                      <div className="text-white font-medium">•••• •••• •••• 1234</div>
                      <div className="text-gray-400 text-sm">Visa - Principal</div>
                    </div>
                  </div>
                  <button className="text-pink-400 hover:text-pink-300 text-sm font-medium">
                    Editar
                  </button>
                </div>
                
                <button className="w-full p-4 border-2 border-dashed border-gray-600 rounded-lg text-gray-400 hover:border-gray-500 hover:text-gray-300 transition-colors">
                  + Agregar método de pago
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Acciones Rápidas</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition-colors">
                  <ArrowDownLeft className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Comprar Diamantes</span>
                </button>
                <button className="bg-yellow-600 text-white p-4 rounded-xl hover:bg-yellow-700 transition-colors">
                  <ArrowDownLeft className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Comprar Monedas</span>
                </button>
                <button className="bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition-colors">
                  <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Ver Ganancias</span>
                </button>
                <button className="bg-purple-600 text-white p-4 rounded-xl hover:bg-purple-700 transition-colors">
                  <History className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Historial</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Transacciones Recientes</h3>
              <button className="text-pink-400 hover:text-pink-300 text-sm font-medium">
                Ver todas
              </button>
            </div>
            
            {mockTransactions.map((transaction) => (
              <div key={transaction.id} className="bg-gray-800 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-700 rounded-full">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white font-medium truncate">{transaction.description}</h4>
                      <div className="flex items-center space-x-1">
                        <span className={`font-bold ${
                          transaction.type === 'expense' ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {transaction.type === 'expense' ? '-' : '+'}{transaction.amount.toLocaleString()}
                        </span>
                        <span className="text-xs text-gray-400">
                          {transaction.currency === 'diamonds' ? '💎' : '🪙'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-gray-400 text-sm">
                        {transaction.timestamp.toLocaleDateString()} - {transaction.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      <span className={`text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="space-y-4">
            {/* Earnings Summary */}
            <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl p-6 border border-green-500/30">
              <h3 className="text-xl font-bold text-white mb-4">Resumen de Ganancias</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">3,500</div>
                  <div className="text-gray-300 text-sm">Monedas este mes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">150</div>
                  <div className="text-gray-300 text-sm">Diamantes recibidos</div>
                </div>
              </div>
            </div>

            {/* Earning Sources */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Fuentes de Ingresos</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                      📹
                    </div>
                    <div>
                      <div className="text-white font-medium">Transmisiones</div>
                      <div className="text-gray-400 text-sm">Regalos recibidos</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">2,100 🪙</div>
                    <div className="text-gray-400 text-xs">Este mes</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                      🎮
                    </div>
                    <div>
                      <div className="text-white font-medium">Juegos</div>
                      <div className="text-gray-400 text-sm">Torneos ganados</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">800 🪙</div>
                    <div className="text-gray-400 text-xs">Este mes</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      🎁
                    </div>
                    <div>
                      <div className="text-white font-medium">Bonus Diarios</div>
                      <div className="text-gray-400 text-sm">Recompensas</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-bold">600 🪙</div>
                    <div className="text-gray-400 text-xs">Este mes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wallet;