import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#EC4899', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#F3E8FF', stopOpacity: 1 }} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Main Circle */}
        <circle cx="32" cy="32" r="30" fill="url(#bgGradient)" filter="url(#glow)"/>
        
        {/* Play Button Icon */}
        <path d="M24 20L44 32L24 44V20Z" fill="url(#iconGradient)" stroke="none"/>
        
        {/* Gaming Controller Elements */}
        <circle cx="20" cy="16" r="2" fill="url(#iconGradient)" opacity="0.8"/>
        <circle cx="44" cy="16" r="2" fill="url(#iconGradient)" opacity="0.8"/>
        <circle cx="20" cy="48" r="2" fill="url(#iconGradient)" opacity="0.8"/>
        <circle cx="44" cy="48" r="2" fill="url(#iconGradient)" opacity="0.8"/>
        
        {/* Live Indicator */}
        <circle cx="48" cy="16" r="4" fill="#EF4444" opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="48" cy="16" r="1.5" fill="white"/>
      </svg>
    </div>
  );
};

export default Logo;