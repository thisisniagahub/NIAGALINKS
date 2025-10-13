import React from 'react';

const NiagaLinksLogo = ({ 
  className = "", 
  width = 180, 
  height = 48,
  variant = "full" // "full", "icon", "text"
}) => {
  const iconSize = variant === "icon" ? width : height * 0.8;
  
  if (variant === "icon") {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Urban hexagon shape with gradient */}
        <defs>
          <linearGradient id="niagaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FF6B6B', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#4ECDC4', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#45B7D1', stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id="niagaDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#2C3E50', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#34495E', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        
        {/* Background hexagon */}
        <path
          d="M24 2L42 13v22L24 46L6 35V13z"
          fill="url(#niagaGradient)"
          opacity="0.1"
        />
        
        {/* Main N shape with urban style */}
        <g transform="translate(12, 12)">
          <path
            d="M4 24V8L12 20V8L20 24V8"
            stroke="url(#niagaGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Connection dots for urban tech look */}
          <circle cx="4" cy="8" r="2" fill="url(#niagaDark)" />
          <circle cx="12" cy="8" r="2" fill="url(#niagaDark)" />
          <circle cx="20" cy="8" r="2" fill="url(#niagaDark)" />
          <circle cx="4" cy="24" r="2" fill="url(#niagaDark)" />
          <circle cx="20" cy="24" r="2" fill="url(#niagaDark)" />
        </g>
      </svg>
    );
  }
  
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="fullGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FF6B6B', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#4ECDC4', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#45B7D1', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#2C3E50', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#34495E', stopOpacity: 1 }} />
        </linearGradient>
        <filter id="urbanShadow">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.1"/>
        </filter>
      </defs>
      
      {/* Icon part */}
      <g transform="translate(0, 4)">
        {/* Background hexagon */}
        <path
          d="M20 2L36 11v18L20 38L4 29V11z"
          fill="url(#fullGradient)"
          opacity="0.15"
        />
        
        {/* N Logo */}
        <g transform="translate(8, 8)">
          <path
            d="M4 22V6L11 18V6L18 22V6"
            stroke="url(#fullGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Urban dots */}
          <circle cx="4" cy="6" r="1.5" fill="url(#textGradient)" />
          <circle cx="11" cy="6" r="1.5" fill="url(#textGradient)" />
          <circle cx="18" cy="6" r="1.5" fill="url(#textGradient)" />
        </g>
      </g>
      
      {/* Text part - Modern urban typography */}
      {variant !== "icon" && (
        <g transform="translate(44, 0)" filter="url(#urbanShadow)">
          {/* NIAGA text */}
          <text
            x="0"
            y="24"
            fontSize="18"
            fontWeight="800"
            fontFamily="'Inter', 'Segoe UI', system-ui, sans-serif"
            letterSpacing="-0.5"
            fill="url(#textGradient)"
          >
            NIAGA
          </text>
          
          {/* LINKS text with different style */}
          <text
            x="58"
            y="24"
            fontSize="18"
            fontWeight="300"
            fontFamily="'Inter', 'Segoe UI', system-ui, sans-serif"
            letterSpacing="1"
            fill="url(#fullGradient)"
          >
            LINKS
          </text>
          
          {/* Urban underline accent */}
          <rect
            x="0"
            y="28"
            width="110"
            height="2"
            fill="url(#fullGradient)"
            opacity="0.3"
            rx="1"
          />
          
          {/* Tech dots decoration */}
          <g transform="translate(0, 32)">
            <circle cx="0" cy="3" r="1" fill="url(#fullGradient)" opacity="0.6" />
            <circle cx="6" cy="3" r="1" fill="url(#fullGradient)" opacity="0.5" />
            <circle cx="12" cy="3" r="1" fill="url(#fullGradient)" opacity="0.4" />
            <circle cx="18" cy="3" r="1" fill="url(#fullGradient)" opacity="0.3" />
          </g>
        </g>
      )}
    </svg>
  );
};

export const NiagaLinksTextLogo = ({ className = "" }) => {
  return (
    <div className={`${className} font-black tracking-tight`}>
      <span className="text-3xl bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
        NIAGA
      </span>
      <span className="text-3xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-500 bg-clip-text text-transparent">
        LINKS
      </span>
      <div className="h-0.5 bg-gradient-to-r from-red-400 via-teal-400 to-blue-400 mt-1 rounded-full opacity-60"></div>
    </div>
  );
};

export const NiagaLinksModernLogo = ({ className = "", size = "medium" }) => {
  const sizes = {
    small: { text: "text-xl", spacing: "space-x-1", dot: "w-1 h-1" },
    medium: { text: "text-2xl", spacing: "space-x-2", dot: "w-1.5 h-1.5" },
    large: { text: "text-4xl", spacing: "space-x-3", dot: "w-2 h-2" },
  };
  
  const currentSize = sizes[size] || sizes.medium;
  
  return (
    <div className={`${className} flex items-center ${currentSize.spacing}`}>
      {/* Animated hexagon icon */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-red-400 via-teal-400 to-blue-400 blur-lg opacity-40 animate-pulse"></div>
        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-2 transform rotate-45 rounded">
          <div className="transform -rotate-45 text-white font-black text-xs">N</div>
        </div>
      </div>
      
      {/* Text with urban style */}
      <div className="flex items-baseline">
        <span className={`${currentSize.text} font-black text-gray-900 dark:text-white`}>
          NIAGA
        </span>
        <span className={`${currentSize.text} font-light text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500 ml-1`}>
          LINKS
        </span>
      </div>
      
      {/* Urban tech dots */}
      <div className="flex space-x-1 ml-2">
        <div className={`${currentSize.dot} bg-red-400 rounded-full animate-pulse`}></div>
        <div className={`${currentSize.dot} bg-teal-400 rounded-full animate-pulse delay-100`}></div>
        <div className={`${currentSize.dot} bg-blue-400 rounded-full animate-pulse delay-200`}></div>
      </div>
    </div>
  );
};

export default NiagaLinksLogo;
