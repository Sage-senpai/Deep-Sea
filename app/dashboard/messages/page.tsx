"use client"

import { Suspense, useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Send, Search } from "lucide-react"

interface ChatMessage {
  id: number
  sender: "user" | "support"
  text: string
  timestamp: string
}

interface Conversation {
  id: number
  name: string
  avatar: string
  status: "online" | "offline"
  lastMessage: string
}

const conversationsData: Conversation[] = [
  {
    id: 1,
    name: "DeepSea Support",
    avatar: "DS",
    status: "online",
    lastMessage: "How can we help you today?",
  },
  {
    id: 2,
    name: "Account Manager",
    avatar: "AM",
    status: "online",
    lastMessage: "Your deposit has been confirmed",
  },
  {
    id: 3,
    name: "Technical Support",
    avatar: "TS",
    status: "offline",
    lastMessage: "Issue resolved successfully",
  },
]

function UserMessagesContent() {
  const [selectedConversation, setSelectedConversation] = useState(conversationsData[0])
  const [messageText, setMessageText] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: "support", text: "Hello! How can we help you today?", timestamp: "10:30 AM" },
    { id: 2, sender: "user", text: "I have a question about my deposit", timestamp: "10:32 AM" },
    {
      id: 3,
      sender: "support",
      text: "Of course! I'm happy to help. What's your question?",
      timestamp: "10:33 AM",
    },
    { id: 4, sender: "user", text: "How long does it take to process?", timestamp: "10:35 AM" },
    {
      id: 5,
      sender: "support",
      text: "Deposits are typically processed within 24-48 hours. Is there anything else?",
      timestamp: "10:36 AM",
    },
  ])
  const [mobileOpen, setMobileOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (messageText.trim()) {
      const newMessage: ChatMessage = {
        id: messages.length + 1,
        sender: "user",
        text: messageText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages([...messages, newMessage])
      setMessageText("")

      setTimeout(() => {
        const response: ChatMessage = {
          id: messages.length + 2,
          sender: "support",
          text: "Thank you for your message. We'll get back to you shortly!",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
        setMessages((prev) => [...prev, response])
      }, 1500)
    }
  }

  return (
    <div className="h-screen md:h-auto flex flex-col bg-background animate-fadeIn">
      {/* Page Header - Improved mobile padding */}
      <div className="p-3 md:p-6 border-b border-border bg-gradient-to-r from-card to-card/80 backdrop-blur-md">
        <h1 className="text-xl md:text-3xl font-bold">Messages</h1>
        <p className="text-muted-foreground text-xs md:text-sm">Chat with our support team</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-4 flex-1 min-h-0 p-2 md:p-6 auto-rows-max md:auto-rows-fr">
        {/* Conversations List - Hidden on mobile when chat is open */}
        <Card
          className={`bg-gradient-to-br from-card to-card/80 border-border/50 col-span-1 flex flex-col overflow-hidden backdrop-blur-md ${
            mobileOpen ? "hidden md:flex" : "flex md:flex"
          } md:h-auto`}
        >
          <div className="p-3 md:p-4 border-b border-border/50">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-xs md:text-sm focus:border-accent outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversationsData.map((conv) => (
              <button
                key={conv.id}
                onClick={() => {
                  setSelectedConversation(conv)
                  setMobileOpen(true)
                }}
                className={`w-full text-left p-3 md:p-4 border-b border-border/30 hover:bg-secondary/50 transition-colors ${
                  selectedConversation.id === conv.id ? "bg-secondary" : ""
                }`}
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="relative flex-shrink-0">
                    <div
                      className={`w-8 md:w-10 h-8 md:h-10 rounded-full flex items-center justify-center font-bold text-xs md:text-sm ${
                        conv.status === "online"
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {conv.avatar}
                    </div>
                    {conv.status === "online" && (
                      <div className="absolute bottom-0 right-0 w-2 md:w-3 h-2 md:h-3 bg-green-500 rounded-full border border-card"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-xs md:text-sm truncate">{conv.name}</p>
                    <p className="text-xs text-muted-foreground truncate hidden sm:block">{conv.lastMessage}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Chat Area - Full screen on mobile, 3/4 width on desktop */}
        <Card
          className={`bg-gradient-to-br from-card to-card/80 border-border/50 col-span-1 md:col-span-3 flex flex-col overflow-hidden backdrop-blur-md ${
            mobileOpen
              ? "flex fixed inset-0 md:static md:flex z-50 md:z-auto rounded-none md:rounded-lg"
              : "hidden md:flex"
          }`}
        >
          {/* Header */}
          <div className="p-3 md:p-4 border-b border-border/50 flex items-center justify-between bg-gradient-to-r from-secondary/50 to-transparent">
            <div className="flex items-center gap-2 md:gap-3">
              <div
                className={`w-8 md:w-10 h-8 md:h-10 rounded-full flex items-center justify-center font-bold text-xs md:text-sm flex-shrink-0 ${
                  selectedConversation.status === "online"
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {selectedConversation.avatar}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-xs md:text-sm truncate">{selectedConversation.name}</p>
                <p className="text-xs text-muted-foreground">
                  {selectedConversation.status === "online" ? "Active now" : "Offline"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              ←
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-2 md:space-y-3">
            {messages.map((msg, index) => {
              const isConsecutive = index > 0 && messages[index - 1].sender === msg.sender
              return (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} ${
                    isConsecutive ? "-mt-1 md:-mt-2" : ""
                  }`}
                >
                  <div
                    className={`max-w-xs md:max-w-md px-3 md:px-4 py-2 md:py-3 rounded-2xl text-xs md:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-accent text-accent-foreground rounded-tr-sm shadow-md"
                        : "bg-secondary text-foreground rounded-tl-sm border border-border/50"
                    }`}
                  >
                    <p className="break-words whitespace-pre-wrap">{msg.text}</p>
                    <p
                      className={`text-xs opacity-70 mt-1 md:mt-2 ${msg.sender === "user" ? "" : "text-muted-foreground"}`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input - Improved mobile input design */}
          <div className="border-t border-border/50 p-2 md:p-4 flex gap-2 bg-secondary/20">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Message..."
              className="flex-1 bg-secondary border border-border rounded-full px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm focus:border-accent outline-none transition-all"
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full h-9 md:h-11 w-9 md:w-11 flex-shrink-0 transition-all hover:shadow-lg"
            >
              <Send className="w-3 md:w-4 h-3 md:h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default function UserMessages() {
  return (
    <Suspense fallback={null}>
      <UserMessagesContent />
    </Suspense>
  )
}
