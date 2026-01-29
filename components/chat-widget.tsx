"use client"

import { MessageCircle, Send, X, Minimize2, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface Message {
  id: number
  sender: "user" | "support"
  text: string
  timestamp: string
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: "support", text: "Hello! How can we help you today?", timestamp: "10:30 AM" },
  ])

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        sender: "user",
        text: message,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages([...messages, newMessage])
      setMessage("")

      // Simulate support response
      setTimeout(() => {
        const supportResponse: Message = {
          id: messages.length + 2,
          sender: "support",
          text: "Thank you for your message. Our support team will respond shortly.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
        setMessages((prev) => [...prev, supportResponse])
      }, 1000)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {isOpen && !isMinimized && (
        <div className="absolute bottom-20 right-0 w-96 h-[500px] bg-card border border-border rounded-lg shadow-lg flex flex-col">
          {/* Header */}
          <div className="bg-accent text-accent-foreground p-4 rounded-t-lg flex justify-between items-center">
            <div>
              <h3 className="font-semibold">DeepSea Support</h3>
              <p className="text-xs opacity-90">We usually reply in minutes</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setIsMinimized(true)} className="hover:opacity-80 transition">
                <Minimize2 className="w-4 h-4" />
              </button>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-80 transition">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-foreground border border-border"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-4 flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-secondary border border-border rounded-lg px-3 py-2 text-sm focus:border-accent outline-none transition"
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {isMinimized && isOpen && (
        <div className="absolute bottom-20 right-0 bg-card border border-border rounded-lg p-3 shadow-lg">
          <button
            onClick={() => setIsMinimized(false)}
            className="flex items-center gap-2 text-sm font-medium hover:text-accent transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>DeepSea Support</span>
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="lg"
        className={`w-16 h-16 rounded-full shadow-lg transition ${
          isOpen ? "bg-red-500 hover:bg-red-600 text-white" : "bg-accent hover:bg-accent/90 text-accent-foreground"
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {/* Notification Badge */}
      {!isOpen && <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>}
    </div>
  )
}
