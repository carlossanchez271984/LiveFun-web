import React, { useState } from 'react';
import { Settings, Edit, Share, Trophy, Users, Heart, Gift, Crown, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) return null;

  const tabs = [
    { id: 'overview', name: 'Resumen', icon: Star },
    { id: 'achievements', name: 'Logros', icon: Trophy },
    { id: 'gifts', name: 'Regalos', icon: Gift },
    { id: 'settings', name: 'Ajustes', icon: Settings }
  ];

  const achievements = [
    { id: '1', name: 'Primera Transmisión', description: 'Hiciste tu primera transmisión en vivo', icon: '📹', earned: true },
    { id: '2', name: 'Jugador Social', description: 'Jugaste 10 juegos con amigos', icon: '🎮', earned: true },
    { id: '3', name: 'Generoso', description: 'Enviaste 50 regalos', icon: '🎁', earned: true },
    { id: '4', name: 'Estrella Emergente', description: 'Alcanzaste 1000 seguidores', icon: '⭐', earned: true },
    { id: '5', name: 'VIP Elite', description: 'Alcanzaste el nivel VIP 5', icon: '👑', earned: false },
    { id: '6', name: 'Millonario Virtual', description: 'Acumula 1,000,000 de monedas', icon: '💰', earned: false }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-32 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative px-4 pb-4">
          <div className="flex items-end space-x-4 -mt-16">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className={`w-24 h-24 rounded-full border-4 ${
                  user.profileBorder === 'gold' ? 'border-yellow-400' : 'border-white'
                }`}
              />
              <div className="absolute -bottom-2 -right-2 bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                {user.level}
              </div>
            </div>
            
            <div className="flex-1 text-white pb-2">
              <div className="flex items-center space-x-2 mb-1">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                {user.vipLevel > 0 && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-2 py-1 rounded-full">
                    <Crown className="w-4 h-4" />
                  </div>
                )}
              </div>
              <p className="text-purple-200 mb-2">{user.nobilityRank}</p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{user.followers.toLocaleString()} seguidores</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{user.following.toLocaleString()} siguiendo</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                <Edit className="w-5 h-5" />
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                <Share className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 py-4 grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{user.diamonds.toLocaleString()}</div>
            <div className="text-blue-300 text-sm">Diamantes</div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-4 border border-yellow-500/30">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{user.coins.toLocaleString()}</div>
            <div className="text-yellow-300 text-sm">Monedas</div>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="px-4 mb-6">
        <h3 className="text-white font-semibold mb-3">Insignias</h3>
        <div className="flex space-x-2">
          {user.badges.map((badge) => (
            <div
              key={badge.id}
              className="bg-gray-800 rounded-lg p-3 flex flex-col items-center min-w-[80px]"
              style={{ borderColor: badge.color, borderWidth: '2px' }}
            >
              <span className="text-2xl mb-1">{badge.icon}</span>
              <span className="text-white text-xs text-center">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4">
        <div className="flex space-x-1 bg-gray-800 rounded-xl p-1 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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
              <div className="bg-gray-800 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-3">Actividad Reciente</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Jugaste "Preguntados Party" hace 2 horas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Recibiste un regalo de María hace 5 horas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-300 text-sm">Subiste al nivel 15 ayer</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-3">Progreso de Nivel</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Nivel {user.level}</span>
                    <span className="text-gray-400">Nivel {user.level + 1}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <p className="text-gray-400 text-xs">2,450 / 3,750 XP</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`bg-gray-800 rounded-xl p-4 border ${
                    achievement.earned
                      ? 'border-yellow-500/30 bg-gradient-to-r from-yellow-500/10 to-orange-500/10'
                      : 'border-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`text-3xl ${achievement.earned ? '' : 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${achievement.earned ? 'text-yellow-400' : 'text-gray-400'}`}>
                        {achievement.name}
                      </h4>
                      <p className="text-gray-300 text-sm">{achievement.description}</p>
                    </div>
                    {achievement.earned && (
                      <div className="text-yellow-400">
                        <Trophy className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'gifts' && (
            <div className="text-center py-8">
              <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Historial de Regalos</h3>
              <p className="text-gray-400">Aquí aparecerán los regalos que has enviado y recibido</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="bg-gray-800 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-4">Configuración de Cuenta</h4>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Editar Perfil</span>
                  </button>
                  <button className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Privacidad</span>
                  </button>
                  <button className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Notificaciones</span>
                  </button>
                  <button className="w-full text-left p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Seguridad</span>
                  </button>
                </div>
              </div>

              <button
                onClick={logout}
                className="w-full bg-red-600 text-white font-semibold py-3 rounded-xl hover:bg-red-700 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;