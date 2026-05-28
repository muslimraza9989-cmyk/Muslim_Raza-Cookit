import React from 'react'

// Dragon SVG decorative component
const DragonDecorative = ({ className = "w-24 h-24", color = "#DC143C" }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Simplified dragon silhouette */}
      <path
        d="M50 20 C60 15, 75 20, 80 30 C85 40, 80 50, 75 55 C70 60, 65 65, 60 70 C55 75, 50 80, 45 75 C40 70, 35 65, 30 60 C25 55, 20 50, 25 40 C30 30, 40 25, 50 20 Z"
        fill={color}
        opacity="0.8"
      />
      <circle cx="65" cy="35" r="3" fill="#D4AF37" />
      <path
        d="M30 60 Q25 55, 20 50 Q15 45, 20 40 Q25 35, 30 40"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M75 55 Q80 50, 85 45 Q90 40, 85 35 Q80 30, 75 35"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
    </svg>
  )
}

// Cherry Blossom decorative component
export const CherryBlossom = ({ className = "w-16 h-16", color = "#DC143C" }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Cherry blossom petals */}
      <circle cx="50" cy="30" r="12" fill={color} opacity="0.7" />
      <circle cx="30" cy="50" r="12" fill={color} opacity="0.7" />
      <circle cx="70" cy="50" r="12" fill={color} opacity="0.7" />
      <circle cx="50" cy="70" r="12" fill={color} opacity="0.7" />
      <circle cx="50" cy="50" r="8" fill="#D4AF37" />
    </svg>
  )
}

// Wave pattern decorative component
export const WavePattern = ({ className = "w-full h-20", color = "#DC143C" }) => {
  return (
    <svg
      viewBox="0 0 1200 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
        fill={color}
        opacity="0.1"
      />
      <path
        d="M0,80 Q300,40 600,80 T1200,80 L1200,120 L0,120 Z"
        fill={color}
        opacity="0.05"
      />
    </svg>
  )
}

// Decorative border component
export const DecorativeBorder = ({ className = "", orientation = "top" }) => {
  const isVertical = orientation === "left" || orientation === "right"
  
  return (
    <div className={`absolute ${className}`}>
      <svg
        width={isVertical ? "4" : "100%"}
        height={isVertical ? "100%" : "4"}
        viewBox={isVertical ? "0 0 4 100" : "0 0 100 4"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <rect
          width={isVertical ? "4" : "100%"}
          height={isVertical ? "100%" : "4"}
          fill="url(#pattern)"
        />
        <defs>
          <pattern
            id="pattern"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="10" cy="10" r="1" fill="#DC143C" opacity="0.3" />
            <circle cx="2" cy="2" r="0.5" fill="#D4AF37" opacity="0.2" />
            <circle cx="18" cy="18" r="0.5" fill="#D4AF37" opacity="0.2" />
          </pattern>
        </defs>
      </svg>
    </div>
  )
}

export default DragonDecorative

