// Messaging Service - handles communication between users and admins

export interface Message {
  id: string
  conversationId: string
  senderId: string
  senderName: string
  senderRole: "user" | "admin"
  text: string
  timestamp: string
  read: boolean
}

export interface Conversation {
  id: string
  userId: string
  userName: string
  userEmail: string
  adminId?: string
  adminName?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: "active" | "closed"
}

// Mock data storage (in production, this would be a database)
let conversations: Conversation[] = [
  {
    id: "conv_1",
    userId: "user_1",
    userName: "John Doe",
    userEmail: "user@deepsea.com",
    adminId: "admin_1",
    adminName: "Admin",
    lastMessage: "Thank you for your help!",
    lastMessageTime: new Date().toISOString(),
    unreadCount: 0,
    status: "active"
  },
  {
    id: "conv_2",
    userId: "user_2",
    userName: "Jane Smith",
    userEmail: "jane@example.com",
    adminId: "admin_1",
    adminName: "Admin",
    lastMessage: "When will my withdrawal be processed?",
    lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    unreadCount: 1,
    status: "active"
  }
]

let messages: Message[] = [
  {
    id: "msg_1",
    conversationId: "conv_1",
    senderId: "user_1",
    senderName: "John Doe",
    senderRole: "user",
    text: "Hello, I have a question about my deposit",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    read: true
  },
  {
    id: "msg_2",
    conversationId: "conv_1",
    senderId: "admin_1",
    senderName: "Admin",
    senderRole: "admin",
    text: "Hello! I'd be happy to help. What's your question?",
    timestamp: new Date(Date.now() - 7100000).toISOString(),
    read: true
  },
  {
    id: "msg_3",
    conversationId: "conv_1",
    senderId: "user_1",
    senderName: "John Doe",
    senderRole: "user",
    text: "How long does it take to process?",
    timestamp: new Date(Date.now() - 7000000).toISOString(),
    read: true
  },
  {
    id: "msg_4",
    conversationId: "conv_1",
    senderId: "admin_1",
    senderName: "Admin",
    senderRole: "admin",
    text: "Deposits typically process within 24-48 hours. Your deposit has been confirmed and is being processed now.",
    timestamp: new Date(Date.now() - 6900000).toISOString(),
    read: true
  },
  {
    id: "msg_5",
    conversationId: "conv_1",
    senderId: "user_1",
    senderName: "John Doe",
    senderRole: "user",
    text: "Thank you for your help!",
    timestamp: new Date(Date.now() - 6800000).toISOString(),
    read: true
  },
  {
    id: "msg_6",
    conversationId: "conv_2",
    senderId: "user_2",
    senderName: "Jane Smith",
    senderRole: "user",
    text: "When will my withdrawal be processed?",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: false
  }
]

// Get all conversations for a user
export function getUserConversations(userId: string): Conversation[] {
  return conversations.filter(conv => conv.userId === userId)
}

// Get all conversations for admin
export function getAdminConversations(): Conversation[] {
  return conversations.sort((a, b) =>
    new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
  )
}

// Get messages for a conversation
export function getConversationMessages(conversationId: string): Message[] {
  return messages
    .filter(msg => msg.conversationId === conversationId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
}

// Create or get conversation for user
export function getOrCreateConversation(userId: string, userName: string, userEmail: string): Conversation {
  let conversation = conversations.find(conv => conv.userId === userId)

  if (!conversation) {
    conversation = {
      id: `conv_${Date.now()}`,
      userId,
      userName,
      userEmail,
      lastMessage: "New conversation",
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0,
      status: "active"
    }
    conversations.push(conversation)
  }

  return conversation
}

// Send a message
export function sendMessage(
  conversationId: string,
  senderId: string,
  senderName: string,
  senderRole: "user" | "admin",
  text: string
): Message {
  const message: Message = {
    id: `msg_${Date.now()}`,
    conversationId,
    senderId,
    senderName,
    senderRole,
    text,
    timestamp: new Date().toISOString(),
    read: false
  }

  messages.push(message)

  // Update conversation
  const conversation = conversations.find(conv => conv.id === conversationId)
  if (conversation) {
    conversation.lastMessage = text
    conversation.lastMessageTime = message.timestamp
    if (senderRole === "user") {
      conversation.unreadCount++
    }
  }

  return message
}

// Mark messages as read
export function markMessagesAsRead(conversationId: string, role: "user" | "admin") {
  messages
    .filter(msg => msg.conversationId === conversationId && msg.senderRole !== role && !msg.read)
    .forEach(msg => msg.read = true)

  const conversation = conversations.find(conv => conv.id === conversationId)
  if (conversation && role === "admin") {
    conversation.unreadCount = 0
  }
}

// Get unread count for admin
export function getAdminUnreadCount(): number {
  return conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)
}
