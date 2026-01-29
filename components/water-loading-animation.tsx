"use client"

import { useEffect, useRef } from "react"

interface WaterLoadingAnimationProps {
  text?: string
}

export default function WaterLoadingAnimation({ text = "Loading..." }: WaterLoadingAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = 200
    canvas.height = 200

    let time = 0
    let bubbles: Array<{ x: number; y: number; radius: number; speed: number }> = []

    // Create bubbles
    for (let i = 0; i < 8; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 20,
        radius: Math.random() * 3 + 2,
        speed: Math.random() * 1 + 0.5,
      })
    }

    const drawWave = (offsetY: number) => {
      ctx.fillStyle = "rgba(0, 200, 220, 0.3)"
      ctx.beginPath()
      ctx.moveTo(0, offsetY)

      for (let x = 0; x < canvas.width; x++) {
        const y = Math.sin(x * 0.05 + time * 0.05) * 8 + offsetY
        ctx.lineTo(x, y)
      }

      ctx.lineTo(canvas.width, canvas.height)
      ctx.lineTo(0, canvas.height)
      ctx.closePath()
      ctx.fill()
    }

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = "transparent"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw multiple waves
      drawWave(100)
      drawWave(110)
      drawWave(120)

      // Update and draw bubbles
      bubbles = bubbles.map((bubble) => {
        let updatedBubble = {
          ...bubble,
          y: bubble.y - bubble.speed,
          x: bubble.x + Math.sin(time * 0.02 + bubble.y * 0.01) * 2,
        }

        // Reset bubble if it goes off screen
        if (updatedBubble.y < -20) {
          updatedBubble = {
            x: Math.random() * canvas.width,
            y: canvas.height + 20,
            radius: Math.random() * 3 + 2,
            speed: Math.random() * 1 + 0.5,
          }
        }

        // Draw bubble
        ctx.fillStyle = "rgba(0, 200, 220, 0.5)"
        ctx.beginPath()
        ctx.arc(updatedBubble.x, updatedBubble.y, updatedBubble.radius, 0, Math.PI * 2)
        ctx.fill()

        return updatedBubble
      })

      // Draw center circle
      ctx.fillStyle = "rgba(0, 200, 220, 0.8)"
      ctx.beginPath()
      ctx.arc(canvas.width / 2, canvas.height / 2, 8, 0, Math.PI * 2)
      ctx.fill()

      // Draw rotating circle
      ctx.strokeStyle = "rgba(0, 200, 220, 0.6)"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(canvas.width / 2, canvas.height / 2, 25, time * 0.05, time * 0.05 + Math.PI * 2)
      ctx.stroke()

      time++
      requestAnimationFrame(animate)
    }

    animate()
  }, [])

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <canvas
        ref={canvasRef}
        className="w-48 h-48 rounded-full bg-gradient-to-b from-card to-secondary"
        style={{ filter: "drop-shadow(0 0 20px rgba(0, 200, 220, 0.3))" }}
      />
      <p className="text-accent font-semibold animate-pulse">{text}</p>
    </div>
  )
}
