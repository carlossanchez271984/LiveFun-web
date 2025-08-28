import React from 'react';
import { Crown, Star, Gift, Zap, Shield, Diamond, Users, Trophy } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const VipCenter: React.FC = () => {
  const { user } = useAuth();

  const vipLevels = [
    {
      level: 1,
      name: 'Bronze VIP',
      color: 'from-orange-600 to-orange-400',
      benefits: ['Sin anuncios', '+10% monedas', 'Insignia VIP', 'Chat prioritario'],
      requirement: '$4.99/mes'
    },
    {
      level: 2,
      name: 'Silver VIP',
      color: 'from-gray-400 to-gray-300',
      benefits: ['Todo Bronze', '+20% experiencia', 'Regalos exclusivos', 'Acceso anticipado'],
      requirement: '$9.99/mes'
    },
    {
      level: 3,
      name: 'Gold VIP',
      color: 'from-yellow-500 to-yellow-400',
      benefits: ['Todo Silver', '+50% diamantes', 'Efectos especiales', 'Soporte prioritario'],
      requirement: '$19.99/mes'
    },
    {
      level: 4,
      name: 'Platinum VIP',
      color: 'from-blue-400 to-cyan-400',
      benefits: ['Todo Gold', 'Salones VIP', 'Avatar premium', 'Eventos exclusivos'],
      requirement: '$39.99/mes'
    },
    {
      level: 5,
      name: 'Diamond VIP',
      color: 'from-purple-500 to-pink-500',
      benefits: ['Todo Platinum', 'Corona diamante', 'Beneficios máximos', 'Acceso total'],
      requirement: '$99.99/mes'
    }
  ];

  const currentVipLevel = user?.vipLevel || 0;

  const vipBenefitsUsage = [
    { name: 'Monedas Bonus', used: 1250, total: 2000, icon: Diamond },
    { name: 'Experiencia Extra', used: 750, total: 1000, icon: Star },
    { name: 'Regalos Premium', used: 5, total: 10, icon: Gift },
    { name: 'Accesos VIP', used: 15, total: 30, icon: Crown }
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-4">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Centro VIP</h2>
        <p className="text-gray-400">Disfruta de beneficios exclusivos y privilegios premium</p>
      </div>

      {/* Current VIP Status */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold">
                {currentVipLevel > 0 ? vipLevels[currentVipLevel - 1].name : 'Usuario Regular'}
              </h3>
              <p className="text-purple-200">
                {currentVipLevel > 0 ? `Nivel VIP ${currentVipLevel}` : 'Sin membresía VIP'}
              </p>
            </div>
            <div className={`p-3 rounded-full ${currentVipLevel > 0 ? `bg-gradient-to-r ${vipLevels[currentVipLevel - 1].color}` : 'bg-gray-600'}`}>
              <Crown className="w-8 h-8 text-white" />
            </div>
          </div>

          {currentVipLevel > 0 && (
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">28</div>
                <div className="text-sm text-purple-200">Días restantes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">85%</div>
                <div className="text-sm text-purple-200">Beneficios usados</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* VIP Benefits Usage */}
      {currentVipLevel > 0 && (
        <div className="bg-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Uso de Beneficios VIP</h3>
          <div className="space-y-4">
            {vipBenefitsUsage.map((benefit, index) => {
              const Icon = benefit.icon;
              const percentage = (benefit.used / benefit.total) * 100;
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon className="w-5 h-5 text-pink-400" />
                      <span className="text-white font-medium">{benefit.name}</span>
                    </div>
                    <span className="text-gray-400 text-sm">
                      {benefit.used}/{benefit.total}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIP Levels */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Niveles VIP Disponibles</h3>
        
        {vipLevels.map((vip, index) => {
          const isActive = currentVipLevel === vip.level;
          const isLocked = currentVipLevel < vip.level;
          
          return (
            <div
              key={vip.level}
              className={`rounded-xl p-6 border transition-all ${
                isActive
                  ? `bg-gradient-to-r ${vip.color}/20 border-yellow-500`
                  : isLocked
                  ? 'bg-gray-800 border-gray-700'
                  : 'bg-gray-800 border-gray-600 hover:border-gray-500'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full bg-gradient-to-r ${vip.color}`}>
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${isActive ? 'text-yellow-400' : 'text-white'}`}>
                      {vip.name}
                    </h4>
                    <p className="text-gray-400">Nivel VIP {vip.level}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{vip.requirement}</div>
                  {isActive && (
                    <div className="text-green-400 text-sm font-medium">ACTIVO</div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {vip.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center space-x-2">
                    <Star className={`w-4 h-4 ${isLocked ? 'text-gray-500' : 'text-yellow-400'}`} />
                    <span className={`text-sm ${isLocked ? 'text-gray-500' : 'text-gray-300'}`}>
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {!isActive && (
                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    isLocked
                      ? `bg-gradient-to-r ${vip.color} text-white hover:scale-105`
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!isLocked}
                >
                  {isLocked ? 'Actualizar a VIP' : 'Nivel Desbloqueado'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* VIP Exclusive Features */}
      <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-6 border border-pink-500/30">
        <h3 className="text-xl font-bold text-white mb-4">Características Exclusivas VIP</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Shield className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <div className="text-white font-semibold text-sm">Protección Avanzada</div>
            <div className="text-gray-300 text-xs">Anti-spam y moderación</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <div className="text-white font-semibold text-sm">Salas VIP</div>
            <div className="text-gray-300 text-xs">Acceso exclusivo</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-white font-semibold text-sm">Torneos VIP</div>
            <div className="text-gray-300 text-xs">Eventos especiales</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center">
            <Zap className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <div className="text-white font-semibold text-sm">Ventajas Especiales</div>
            <div className="text-gray-300 text-xs">Bonus y multiplicadores</div>
          </div>
        </div>
      </div>

      {/* VIP Support */}
      <div className="bg-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Soporte VIP</h3>
        <p className="text-gray-300 mb-4">
          ¿Tienes preguntas sobre tu membresía VIP? Nuestro equipo de soporte premium está aquí para ayudarte.
        </p>
        <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-xl hover:scale-105 transition-transform">
          Contactar Soporte VIP
        </button>
      </div>
    </div>
  );
};

export default VipCenter;