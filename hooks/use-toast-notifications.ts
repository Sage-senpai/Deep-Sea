"use client"

import { useCallback } from "react"

type ToastType = "success" | "error" | "info" | "warning"

interface Toast {
  id: string
  type: ToastType
  message: string
  title?: string
}

const toastListeners: Set<(toast: Toast) => void> = new Set()

export function showToast(message: string, type: ToastType = "info", title?: string) {
  const id = Math.random().toString(36).substring(7)
  const toast: Toast = { id, message, type, title }

  toastListeners.forEach((listener) => listener(toast))

  // Auto-remove after 4 seconds
  setTimeout(() => {
    toastListeners.forEach((listener) => listener({ ...toast, id: "" }))
  }, 4000)

  return id
}

export function useToastNotifications() {
  const subscribe = useCallback((listener: (toast: Toast) => void) => {
    toastListeners.add(listener)
    return () => toastListeners.delete(listener)
  }, [])

  return { showToast, subscribe }
}
