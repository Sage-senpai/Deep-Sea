"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  amount: number
  roi: number
  quote: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    amount: 5000,
    roi: 45.2,
    quote: "DeepSea has transformed my investment strategy. The AI insights are incredibly accurate!",
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    amount: 10000,
    roi: 58.7,
    quote: "Best investment platform I've used. The ROI returns speak for themselves.",
    avatar: "MC",
  },
  {
    id: 3,
    name: "Emma Wilson",
    amount: 3500,
    roi: 32.1,
    quote: "User-friendly interface and excellent customer support. Highly recommended!",
    avatar: "EW",
  },
  {
    id: 4,
    name: "David Martinez",
    amount: 15000,
    roi: 67.3,
    quote: "The AI-powered trading is phenomenal. I've never seen returns like this before.",
    avatar: "DM",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    amount: 8000,
    roi: 41.5,
    quote: "Safe, secure, and profitable. DeepSea is my go-to investment platform.",
    avatar: "LA",
  },
  {
    id: 6,
    name: "James Thompson",
    amount: 12000,
    roi: 55.8,
    quote: "Transparent fees, real results. This is what crypto investing should be!",
    avatar: "JT",
  },
  {
    id: 7,
    name: "Rachel Green",
    amount: 6500,
    roi: 48.3,
    quote: "The portfolio management tools are excellent. Made investing so much easier.",
    avatar: "RG",
  },
  {
    id: 8,
    name: "Kevin Blake",
    amount: 20000,
    roi: 72.1,
    quote: "Exceptional returns and peace of mind. DeepSea is the real deal.",
    avatar: "KB",
  },
  {
    id: 9,
    name: "Jennifer Lopez",
    amount: 4200,
    roi: 38.6,
    quote: "Started small, now my portfolio has grown significantly. Very happy!",
    avatar: "JL",
  },
  {
    id: 10,
    name: "Robert Scott",
    amount: 18000,
    roi: 63.9,
    quote: "Professional platform with real results. Can't ask for more!",
    avatar: "RS",
  },
  {
    id: 11,
    name: "Amanda White",
    amount: 7800,
    roi: 51.2,
    quote: "The dashboard is intuitive and the returns are consistent.",
    avatar: "AW",
  },
  {
    id: 12,
    name: "Christopher Hall",
    amount: 11000,
    roi: 59.4,
    quote: "Invested with DeepSea and never looked back. Fantastic platform!",
    avatar: "CH",
  },
  {
    id: 13,
    name: "Victoria Brown",
    amount: 9500,
    roi: 54.7,
    quote: "Security, reliability, and impressive returns. Everything you need!",
    avatar: "VB",
  },
  {
    id: 14,
    name: "Nathan Davis",
    amount: 13500,
    roi: 61.3,
    quote: "The AI algorithms work exceptionally well. Best investment I've made.",
    avatar: "ND",
  },
  {
    id: 15,
    name: "Olivia Taylor",
    amount: 5900,
    roi: 43.8,
    quote: "Customer service is top-notch. Highly satisfied with my experience.",
    avatar: "OT",
  },
  {
    id: 16,
    name: "Matthew Evans",
    amount: 16800,
    roi: 65.2,
    quote: "DeepSea offers the best combination of security and profitability.",
    avatar: "ME",
  },
  {
    id: 17,
    name: "Sophia Martin",
    amount: 6700,
    roi: 46.9,
    quote: "Started investing 6 months ago. The returns have been amazing!",
    avatar: "SM",
  },
  {
    id: 18,
    name: "Daniel Garcia",
    amount: 22000,
    roi: 74.5,
    quote: "Consistent growth and professional management. Couldn't be happier!",
    avatar: "DG",
  },
  {
    id: 19,
    name: "Isabella Rodriguez",
    amount: 8200,
    roi: 50.1,
    quote: "Transparent, secure, and profitable. The complete package!",
    avatar: "IR",
  },
  {
    id: 20,
    name: "Alexander Lee",
    amount: 19500,
    roi: 68.7,
    quote: "DeepSea has exceeded all my expectations. Highly recommended to everyone!",
    avatar: "AL",
  },
]

interface TestimonialModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function TestimonialModal({ isOpen, onClose }: TestimonialModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!isOpen) return null

  const current = testimonials[currentIndex]
  const progress = ((currentIndex + 1) / testimonials.length) * 100

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-card border-accent border-2 p-8 max-w-2xl w-full">
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span>⭐</span> Investor Testimonials
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-secondary rounded-full mb-6 overflow-hidden">
          <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        {/* Testimonial Content */}
        <div className="space-y-6">
          {/* Avatar & Name */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-lg">
              {current.avatar}
            </div>
            <div>
              <p className="font-semibold">{current.name}</p>
              <p className="text-sm text-muted-foreground">
                Invested: ${current.amount.toLocaleString()} • ROI: {current.roi.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="bg-secondary rounded-lg p-6 border border-border">
            <p className="text-lg text-foreground italic">"{current.quote}"</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary rounded-lg p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Investment Amount</p>
              <p className="text-2xl font-bold text-accent">${current.amount.toLocaleString()}</p>
            </div>
            <div className="bg-secondary rounded-lg p-4 border border-border">
              <p className="text-sm text-muted-foreground mb-1">ROI Achieved</p>
              <p className="text-2xl font-bold text-green-500">{current.roi.toFixed(1)}%</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4">
            <Button variant="outline" size="sm" onClick={handlePrev}>
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>

            <p className="text-sm text-muted-foreground">
              {currentIndex + 1} of {testimonials.length}
            </p>

            <Button variant="outline" size="sm" onClick={handleNext}>
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Close Button */}
          <Button onClick={onClose} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            Close
          </Button>
        </div>
      </Card>
    </div>
  )
}
