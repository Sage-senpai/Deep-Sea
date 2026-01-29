"use client"

import { useEffect, useState } from "react"

interface WaterLoadingProps {
  message?: string
  fullScreen?: boolean
}

export default function WaterLoading({ message = "Loading...", fullScreen = false }: WaterLoadingProps) {
  const [loadingProgress, setLoadingProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) return 0
        return prev + 1
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const containerClass = fullScreen
    ? "fixed inset-0 z-50 flex items-center justify-center bg-background"
    : "flex items-center justify-center p-8"

  return (
    <div className={containerClass}>
      <div className="relative w-full max-w-md">
        {/* Deep Sea Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-blue-950/40 to-black/60 rounded-2xl blur-xl"></div>

        {/* Main Container */}
        <div className="relative bg-gradient-to-b from-blue-950/50 to-blue-900/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 shadow-2xl">
          {/* Animated Waves Container */}
          <div className="relative h-48 overflow-hidden rounded-xl bg-gradient-to-b from-transparent via-blue-950/30 to-blue-950/50 mb-6">
            {/* Multiple Wave Layers */}
            <div className="absolute inset-0">
              {/* Wave 1 - Front */}
              <div
                className="absolute bottom-0 left-0 right-0 h-32 opacity-30"
                style={{
                  background: "linear-gradient(180deg, rgba(6, 182, 212, 0) 0%, rgba(6, 182, 212, 0.4) 100%)",
                  animation: "wave 3s ease-in-out infinite",
                  animationDelay: "0s",
                }}
              ></div>

              {/* Wave 2 - Middle */}
              <div
                className="absolute bottom-0 left-0 right-0 h-40 opacity-20"
                style={{
                  background: "linear-gradient(180deg, rgba(14, 165, 233, 0) 0%, rgba(14, 165, 233, 0.3) 100%)",
                  animation: "wave 4s ease-in-out infinite",
                  animationDelay: "-1s",
                }}
              ></div>

              {/* Wave 3 - Back */}
              <div
                className="absolute bottom-0 left-0 right-0 h-36 opacity-15"
                style={{
                  background: "linear-gradient(180deg, rgba(2, 132, 199, 0) 0%, rgba(2, 132, 199, 0.2) 100%)",
                  animation: "wave 5s ease-in-out infinite",
                  animationDelay: "-2s",
                }}
              ></div>

              {/* Bubbles */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute bottom-0 w-2 h-2 bg-cyan-400/30 rounded-full"
                  style={{
                    left: `${(i + 1) * 12}%`,
                    animation: `bubble ${3 + Math.random() * 2}s ease-in infinite`,
                    animationDelay: `${Math.random() * 2}s`,
                  }}
                ></div>
              ))}

              {/* Fish/Marine Life Silhouettes */}
              <div
                className="absolute top-1/4 w-8 h-3 opacity-20"
                style={{
                  background: "rgba(6, 182, 212, 0.5)",
                  clipPath: "polygon(0% 50%, 25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%)",
                  animation: "swim 6s linear infinite",
                }}
              ></div>

              <div
                className="absolute top-1/2 w-6 h-2 opacity-15"
                style={{
                  background: "rgba(14, 165, 233, 0.5)",
                  clipPath: "polygon(0% 50%, 30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%)",
                  animation: "swim 8s linear infinite",
                  animationDelay: "-3s",
                }}
              ></div>
            </div>

            {/* Shimmer Effect */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(6, 182, 212, 0.2) 50%, transparent 100%)",
                animation: "shimmer 3s ease-in-out infinite",
              }}
            ></div>
          </div>

          {/* Loading Bar */}
          <div className="relative h-2 bg-blue-950/50 rounded-full overflow-hidden mb-4 border border-cyan-500/20">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 transition-all duration-300 ease-out"
              style={{
                width: `${loadingProgress}%`,
                boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
              }}
            >
              {/* Flowing animation overlay */}
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.5) 50%, transparent 100%)",
                  animation: "flow 1.5s linear infinite",
                }}
              ></div>
            </div>
          </div>

          {/* Loading Text */}
          <div className="text-center space-y-2">
            <p className="text-cyan-400 font-semibold text-lg animate-pulse">{message}</p>
            <p className="text-cyan-500/60 text-sm">{loadingProgress}%</p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 w-16 h-16 opacity-10">
            <div className="absolute inset-0 border-4 border-cyan-400 rounded-full animate-ping"></div>
            <div className="absolute inset-2 border-2 border-cyan-500 rounded-full animate-pulse"></div>
          </div>

          <div className="absolute bottom-4 left-4 w-12 h-12 opacity-10">
            <div className="absolute inset-0 border-4 border-blue-400 rounded-full animate-pulse"></div>
            <div className="absolute inset-2 border-2 border-blue-500 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%,
          100% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(-10%) translateY(-5%);
          }
          50% {
            transform: translateX(-20%) translateY(0);
          }
          75% {
            transform: translateX(-10%) translateY(5%);
          }
        }

        @keyframes bubble {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.3;
          }
          90% {
            opacity: 0;
          }
          100% {
            transform: translateY(-200px) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes swim {
          0% {
            transform: translateX(-100px);
          }
          100% {
            transform: translateX(500px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes flow {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}

// Compact version for inline loading
export function WaterLoadingCompact({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex items-center gap-3 p-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 to-blue-500/20 rounded-lg animate-pulse"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        {/* Mini waves */}
        <div
          className="absolute bottom-0 left-0 right-0 h-4 bg-cyan-500/20 rounded-b-lg"
          style={{
            animation: "wave 2s ease-in-out infinite",
          }}
        ></div>
      </div>
      <span className="text-cyan-400 text-sm font-medium animate-pulse">{message}</span>

      <style jsx>{`
        @keyframes wave {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }
      `}</style>
    </div>
  )
}

// Spinner version for minimal loading
export function WaterSpinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  return (
    <div className={`relative ${sizeClasses[size]}`}>
      {/* Outer ring */}
      <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>

      {/* Spinning ring */}
      <div className="absolute inset-0 border-4 border-transparent border-t-cyan-500 border-r-blue-500 rounded-full animate-spin"></div>

      {/* Inner wave */}
      <div
        className="absolute inset-2 bg-gradient-to-b from-cyan-500/30 to-blue-500/30 rounded-full"
        style={{
          animation: "pulse 2s ease-in-out infinite",
        }}
      ></div>

      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
      </div>
    </div>
  )
}
