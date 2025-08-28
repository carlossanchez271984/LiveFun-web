import React, { ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'purple' | 'pink' | 'blue' | 'green' | 'yellow';
  intensity?: 'low' | 'medium' | 'high';
}

const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  className = '', 
  glowColor = 'purple',
  intensity = 'medium'
}) => {
  const glowColors = {
    purple: 'shadow-purple-500/50',
    pink: 'shadow-pink-500/50',
    blue: 'shadow-blue-500/50',
    green: 'shadow-green-500/50',
    yellow: 'shadow-yellow-500/50'
  };

  const intensityClasses = {
    low: 'shadow-lg',
    medium: 'shadow-xl',
    high: 'shadow-2xl'
  };

  return (
    <div className={`
      bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700/50
      ${intensityClasses[intensity]} ${glowColors[glowColor]}
      hover:shadow-2xl hover:${glowColors[glowColor]} 
      transition-all duration-300 hover:scale-[1.02]
      ${className}
    `}>
      {children}
    </div>
  );
};

export default GlowCard;