"use client"

import { useState, useEffect } from "react"
import { useToastNotifications } from "@/hooks/use-toast-notifications"
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from "lucide-react"

interface Toast {
  id: string
  type: "success" | "error" | "info" | "warning"
  message: string
  title?: string
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])
  const { subscribe } = useToastNotifications()

  useEffect(() => {
    const unsubscribe = subscribe((toast) => {
      if (toast.id === "") {
        setToasts((prev) => prev.filter((t) => t.id))
      } else {
        setToasts((prev) => [toast, ...prev.slice(0, 4)])
      }
    })

    return unsubscribe
  }, [subscribe])

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  const getBgColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-500/10 border-green-500/30"
      case "error":
        return "bg-red-500/10 border-red-500/30"
      case "warning":
        return "bg-yellow-500/10 border-yellow-500/30"
      default:
        return "bg-blue-500/10 border-blue-500/30"
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999] space-y-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm ${getBgColor(toast.type)} animate-in slide-in-from-right-full duration-300`}
        >
          {getIcon(toast.type)}
          <div className="flex-1">
            {toast.title && <p className="font-semibold text-sm">{toast.title}</p>}
            <p className="text-sm text-muted-foreground">{toast.message}</p>
          </div>
          <button className="opacity-50 hover:opacity-100 transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
