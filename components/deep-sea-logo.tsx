"use client"

interface DeepSeaLogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  animated?: boolean
  className?: string
}

export default function DeepSeaLogo({ size = "md", animated = true, className = "" }: DeepSeaLogoProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  }

  return (
    <div className={`relative ${sizes[size]} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Gradient for water effect */}
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8">
              {animated && <animate attributeName="stopColor" values="#06b6d4;#0891b2;#06b6d4" dur="3s" repeatCount="indefinite" />}
            </stop>
            <stop offset="100%" stopColor="#0284c7" stopOpacity="1">
              {animated && <animate attributeName="stopColor" values="#0284c7;#0369a1;#0284c7" dur="3s" repeatCount="indefinite" />}
            </stop>
          </linearGradient>

          {/* Gradient for deep sea effect */}
          <linearGradient id="deepSeaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#164e63" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          {/* Gradient for coin/treasure */}
          <linearGradient id="coinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle */}
        <circle cx="50" cy="50" r="48" fill="url(#deepSeaGradient)" opacity="0.3" />

        {/* Ocean waves (bottom layer) */}
        <path
          d="M 10 65 Q 25 60, 40 65 T 70 65 T 90 65 L 90 90 L 10 90 Z"
          fill="url(#waterGradient)"
          opacity="0.3"
        >
          {animated && (
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="translate"
              from="0 0"
              to="20 0"
              dur="4s"
              repeatCount="indefinite"
            />
          )}
        </path>

        {/* Ocean waves (middle layer) */}
        <path
          d="M 10 72 Q 30 67, 50 72 T 90 72 L 90 90 L 10 90 Z"
          fill="url(#waterGradient)"
          opacity="0.5"
        >
          {animated && (
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="translate"
              from="0 0"
              to="-15 0"
              dur="5s"
              repeatCount="indefinite"
            />
          )}
        </path>

        {/* Ocean waves (front layer) */}
        <path
          d="M 10 78 Q 35 73, 60 78 T 90 78 L 90 90 L 10 90 Z"
          fill="url(#waterGradient)"
          opacity="0.7"
        >
          {animated && (
            <animateTransform
              attributeName="transform"
              attributeType="XML"
              type="translate"
              from="0 0"
              to="10 0"
              dur="3.5s"
              repeatCount="indefinite"
            />
          )}
        </path>

        {/* Anchor symbol (investment/stability) */}
        <g transform="translate(50, 42)" filter={animated ? "url(#glow)" : undefined}>
          {/* Anchor ring */}
          <circle cx="0" cy="-12" r="3" fill="none" stroke="#06b6d4" strokeWidth="1.5">
            {animated && <animate attributeName="r" values="3;3.5;3" dur="2s" repeatCount="indefinite" />}
          </circle>

          {/* Anchor shaft */}
          <line x1="0" y1="-9" x2="0" y2="10" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />

          {/* Anchor arms */}
          <path d="M -8 6 L 0 10 L 8 6" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-8" cy="6" r="2.5" fill="#06b6d4" />
          <circle cx="8" cy="6" r="2.5" fill="#06b6d4" />

          {/* Coin/Dollar symbol merged with anchor */}
          <circle cx="0" cy="-12" r="8" fill="url(#coinGradient)" opacity="0.9">
            {animated && (
              <>
                <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite" />
                <animateTransform
                  attributeName="transform"
                  attributeType="XML"
                  type="scale"
                  from="1 1"
                  to="1.1 1.1"
                  dur="2s"
                  repeatCount="indefinite"
                  additive="sum"
                />
              </>
            )}
          </circle>

          {/* Dollar sign inside coin */}
          <text
            x="0"
            y="-8"
            fontFamily="Arial, sans-serif"
            fontSize="10"
            fontWeight="bold"
            fill="#164e63"
            textAnchor="middle"
            opacity="0.9"
          >
            $
          </text>
        </g>

        {/* Bubbles rising */}
        {animated && (
          <>
            <circle cx="30" cy="60" r="1.5" fill="#06b6d4" opacity="0.6">
              <animate attributeName="cy" from="70" to="20" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.6;0" dur="3s" repeatCount="indefinite" />
              <animate attributeName="r" values="1;2;1" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="70" cy="65" r="1" fill="#0891b2" opacity="0.5">
              <animate attributeName="cy" from="75" to="25" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.5;0" dur="4s" repeatCount="indefinite" />
              <animate attributeName="r" values="0.8;1.8;0.8" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="50" cy="70" r="1.2" fill="#06b6d4" opacity="0.4">
              <animate attributeName="cy" from="80" to="30" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.4;0" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="r" values="1;2.2;1" dur="3.5s" repeatCount="indefinite" />
            </circle>
          </>
        )}

        {/* Outer circle border with glow */}
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          stroke="url(#waterGradient)"
          strokeWidth="2"
          opacity="0.6"
          filter={animated ? "url(#glow)" : undefined}
        >
          {animated && <animate attributeName="opacity" values="0.6;0.9;0.6" dur="3s" repeatCount="indefinite" />}
        </circle>
      </svg>
    </div>
  )
}

// Logo with text
export function DeepSeaLogoWithText({ size = "md", animated = true }: { size?: "sm" | "md" | "lg"; animated?: boolean }) {
  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  }

  return (
    <div className="flex items-center gap-3">
      <DeepSeaLogo size={size} animated={animated} />
      <div className="flex flex-col">
        <h1 className={`${textSizes[size]} font-bold text-cyan-400`}>
          DeepSea
        </h1>
        <p className="text-xs text-cyan-500/70 tracking-wider">INVESTMENT</p>
      </div>
    </div>
  )
}

// Minimal logo for favicons/small spaces
export function DeepSeaLogoMinimal({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-8 h-8 ${className}`}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="miniGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Simplified anchor + coin */}
        <circle cx="16" cy="16" r="15" fill="#0c4a6e" opacity="0.3" />

        {/* Coin */}
        <circle cx="16" cy="12" r="6" fill="#fbbf24" />

        {/* Dollar sign */}
        <text x="16" y="15" fontFamily="Arial" fontSize="8" fontWeight="bold" fill="#164e63" textAnchor="middle">
          $
        </text>

        {/* Simplified anchor */}
        <line x1="16" y1="14" x2="16" y2="24" stroke="#06b6d4" strokeWidth="2" />
        <path d="M 12 21 L 16 24 L 20 21" stroke="#06b6d4" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Border */}
        <circle cx="16" cy="16" r="14.5" fill="none" stroke="url(#miniGradient)" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
