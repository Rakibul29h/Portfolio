import React from 'react';

const Logo = ({ className = "", size = 40 }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="overflow-visible"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 1 }} />
          </linearGradient>

          <linearGradient id="letterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#a5b4fc", stopOpacity: 1 }} />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background circle */}
        <circle cx="100" cy="100" r="95" fill="#0f172a" />

        {/* </> background pattern */}
        <g opacity="0.12" fill="#3b82f6">
          <text x="30" y="40" fontFamily="'Courier New', monospace" fontSize="14" fontWeight="bold">&lt;/&gt;</text>
          <text x="150" y="55" fontFamily="'Courier New', monospace" fontSize="14" fontWeight="bold">&lt;/&gt;</text>
          <text x="50" y="175" fontFamily="'Courier New', monospace" fontSize="14" fontWeight="bold">&lt;/&gt;</text>
          <text x="140" y="170" fontFamily="'Courier New', monospace" fontSize="14" fontWeight="bold">&lt;/&gt;</text>
          <text x="170" y="140" fontFamily="'Courier New', monospace" fontSize="12" fontWeight="bold">&lt;/&gt;</text>
          <text x="15" y="130" fontFamily="'Courier New', monospace" fontSize="12" fontWeight="bold">&lt;/&gt;</text>
          <text x="75" y="20" fontFamily="'Courier New', monospace" fontSize="11" fontWeight="bold">&lt;/&gt;</text>
          <text x="120" y="185" fontFamily="'Courier New', monospace" fontSize="11" fontWeight="bold">&lt;/&gt;</text>
          <text x="175" y="80" fontFamily="'Courier New', monospace" fontSize="10" fontWeight="bold">&lt;/&gt;</text>
          <text x="10" y="85" fontFamily="'Courier New', monospace" fontSize="10" fontWeight="bold">&lt;/&gt;</text>
        </g>

        {/* Outer rotating ring lines */}
        <circle cx="100" cy="100" r="88" fill="none" stroke="#3b82f6" strokeWidth="1.5"
                strokeDasharray="140 414" strokeLinecap="round" opacity="0.4">
          <animateTransform attributeName="transform" type="rotate"
                            from="0 100 100" to="360 100 100"
                            dur="8s" repeatCount="indefinite" />
        </circle>

        <circle cx="100" cy="100" r="80" fill="none" stroke="#3b82f6" strokeWidth="0.8"
                opacity="0.3">
          <animateTransform attributeName="transform" type="rotate"
                            from="360 100 100" to="0 100 100"
                            dur="12s" repeatCount="indefinite" />
        </circle>

        {/* Main outer circle */}
        <circle cx="100" cy="100" r="70" fill="none" stroke="url(#circleGrad)" strokeWidth="4"
                strokeLinecap="round" strokeDasharray="360 80" opacity="0.9" />

        {/* Inner circle fill */}
        <circle cx="100" cy="100" r="65" fill="#0f172a" opacity="0.95" />

        {/* Orbital dot */}
        <circle cx="100" cy="30" r="3" fill="#60a5fa" opacity="0.8">
          <animateTransform attributeName="transform" type="rotate"
                            from="0 100 100" to="360 100 100"
                            dur="4s" repeatCount="indefinite" />
        </circle>

        {/* Letter "ar" in the middle */}
        <g filter="url(#glow)">
          <text x="100" y="118" textAnchor="middle"
                fontFamily="'Segoe UI', 'Arial Black', Arial, sans-serif"
                fontSize="68" fontWeight="bold" fill="url(#letterGrad)" letterSpacing="-2">
            R
          </text>
        </g>

        {/* Decorative dots */}
        <circle cx="100" cy="34" r="2" fill="#818cf8" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="166" cy="100" r="2" fill="#818cf8" opacity="0.6">
          <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="100" cy="166" r="2" fill="#818cf8" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="34" cy="100" r="2" fill="#818cf8" opacity="0.6">
          <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Bottom code accents */}
        <text x="42" y="150" fontFamily="'Courier New', monospace" fontSize="13" fill="#3b82f6" opacity="0.5">&lt;/&gt;</text>
        <text x="135" y="150" fontFamily="'Courier New', monospace" fontSize="13" fill="#3b82f6" opacity="0.5">{ }</text>
      </svg>
    </div>
  );
};

export default Logo;