import type React from "react"
import Sidebar from "@/components/dashboard/sidebar"
import TopBar from "@/components/dashboard/topbar"
import ChatWidget from "@/components/chat-widget"
import AIChat from "@/components/ai-chat"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-background flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <div className="flex-1 overflow-auto flex flex-col lg:flex-row gap-6 p-4 md:p-6">
          <div className="flex-1 overflow-auto">
            <main>{children}</main>
          </div>
          {/* AI Chat Sidebar - Hidden on mobile, visible on lg screens */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <AIChat />
          </div>
        </div>
      </div>
      <ChatWidget />
    </div>
  )
}
