import { useState, useEffect } from 'react'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
  subject: string
  mode: string
  createdAt: Date
  updatedAt: Date
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null)

  useEffect(() => {
    loadConversations()
  }, [])

  const loadConversations = () => {
    const saved = localStorage.getItem('lumina-conversations')
    if (saved) {
      const parsed = JSON.parse(saved)
      // Convert date strings back to Date objects
      const withDates = parsed.map((conv: any) => ({
        ...conv,
        createdAt: new Date(conv.createdAt),
        updatedAt: new Date(conv.updatedAt),
        messages: conv.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      }))
      setConversations(withDates)
    }
  }

  const saveConversations = (convs: Conversation[]) => {
    localStorage.setItem('lumina-conversations', JSON.stringify(convs))
    setConversations(convs)
  }

  const createConversation = (subject: string, mode: string): string => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: [],
      subject,
      mode,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    const updated = [newConv, ...conversations]
    saveConversations(updated)
    setCurrentConversationId(newConv.id)
    return newConv.id
  }

  const updateConversation = (id: string, messages: Message[]) => {
    const updated = conversations.map(conv => {
      if (conv.id === id) {
        const title = messages[0]?.content.slice(0, 50) || 'New Conversation'
        return {
          ...conv,
          messages,
          title,
          updatedAt: new Date()
        }
      }
      return conv
    })
    saveConversations(updated)
  }

  const deleteConversation = (id: string) => {
    const updated = conversations.filter(conv => conv.id !== id)
    saveConversations(updated)
    if (currentConversationId === id) {
      setCurrentConversationId(null)
    }
  }

  const getConversation = (id: string): Conversation | undefined => {
    return conversations.find(conv => conv.id === id)
  }

  return {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    createConversation,
    updateConversation,
    deleteConversation,
    getConversation
  }
}
