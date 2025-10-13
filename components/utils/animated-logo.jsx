import React from 'react';

const AnimatedNiagaLogo = ({ className = "" }) => {
  return (
    <div className={`${className} relative inline-block`}>
      {/* Animated background effects */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-32 h-32 bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute w-24 h-24 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full blur-2xl opacity-20 animate-ping"></div>
      </div>
      
      {/* Main animated logo */}
      <div className="relative">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-pulse"
        >
          <defs>
            <linearGradient id="urbanGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FF6B6B', stopOpacity: 1 }}>
                <animate attributeName="stop-color" values="#FF6B6B;#4ECDC4;#45B7D1;#FF6B6B" dur="3s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" style={{ stopColor: '#4ECDC4', stopOpacity: 1 }}>
                <animate attributeName="stop-color" values="#4ECDC4;#45B7D1;#FF6B6B;#4ECDC4" dur="3s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" style={{ stopColor: '#45B7D1', stopOpacity: 1 }}>
                <animate attributeName="stop-color" values="#45B7D1;#FF6B6B;#4ECDC4;#45B7D1" dur="3s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Urban hexagon grid background */}
          <g opacity="0.1">
            <path d="M30 20L50 10L70 20L70 40L50 50L30 40Z" stroke="url(#urbanGrad1)" strokeWidth="1" fill="none">
              <animateTransform attributeName="transform" type="rotate" from="0 50 30" to="360 50 30" dur="20s" repeatCount="indefinite"/>
            </path>
            <path d="M50 40L70 30L90 40L90 60L70 70L50 60Z" stroke="url(#urbanGrad1)" strokeWidth="1" fill="none">
              <animateTransform attributeName="transform" type="rotate" from="0 70 50" to="-360 70 50" dur="25s" repeatCount="indefinite"/>
            </path>
            <path d="M30 60L50 50L70 60L70 80L50 90L30 80Z" stroke="url(#urbanGrad1)" strokeWidth="1" fill="none">
              <animateTransform attributeName="transform" type="rotate" from="0 50 70" to="360 50 70" dur="30s" repeatCount="indefinite"/>
            </path>
          </g>
          
          {/* Main N shape with animation */}
          <g filter="url(#glow)">
            <path
              d="M35 80V40L50 65V40L65 80V40L80 65V40"
              stroke="url(#urbanGrad1)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.9"
            >
              <animate attributeName="stroke-dasharray" values="0,300;300,0" dur="2s" repeatCount="indefinite"/>
            </path>
            
            {/* Animated connection lines */}
            <path
              d="M35 40L50 40M50 40L65 40M65 40L80 40"
              stroke="url(#urbanGrad1)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            >
              <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite"/>
            </path>
            
            {/* Tech dots with pulse animation */}
            <g>
              <circle cx="35" cy="40" r="3" fill="url(#urbanGrad1)">
                <animate attributeName="r" values="3;5;3" dur="1s" repeatCount="indefinite"/>
              </circle>
              <circle cx="50" cy="40" r="3" fill="url(#urbanGrad1)">
                <animate attributeName="r" values="3;5;3" dur="1s" begin="0.25s" repeatCount="indefinite"/>
              </circle>
              <circle cx="65" cy="40" r="3" fill="url(#urbanGrad1)">
                <animate attributeName="r" values="3;5;3" dur="1s" begin="0.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="80" cy="40" r="3" fill="url(#urbanGrad1)">
                <animate attributeName="r" values="3;5;3" dur="1s" begin="0.75s" repeatCount="indefinite"/>
              </circle>
            </g>
            
            {/* Bottom anchor points */}
            <g>
              <circle cx="35" cy="80" r="2" fill="#2C3E50">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="65" cy="80" r="2" fill="#2C3E50">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" begin="1s" repeatCount="indefinite"/>
              </circle>
            </g>
          </g>
          
          {/* Orbiting elements for extra urban tech feel */}
          <g>
            <circle r="2" fill="url(#urbanGrad1)" opacity="0.8">
              <animateMotion path="M60,20 Q90,60 60,100 Q30,60 60,20" dur="4s" repeatCount="indefinite"/>
            </circle>
            <circle r="1.5" fill="url(#urbanGrad1)" opacity="0.6">
              <animateMotion path="M60,100 Q30,60 60,20 Q90,60 60,100" dur="5s" repeatCount="indefinite"/>
            </circle>
          </g>
        </svg>
      </div>
      
      {/* Text below with typing animation effect */}
      <div className="text-center mt-4">
        <div className="inline-flex items-baseline space-x-1">
          <span className="text-3xl font-black text-gray-900 dark:text-white animate-pulse">
            NIAGA
          </span>
          <span className="text-3xl font-light text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 animate-pulse">
            LINKS
          </span>
        </div>
        <div className="flex justify-center mt-2 space-x-1">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedNiagaLogo;
