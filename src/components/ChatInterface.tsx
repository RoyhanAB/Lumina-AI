import { useState, useEffect, useRef } from 'react'
import './ChatInterface.css'
import { generateAIResponse } from '../utils/aiService'
import { useConversations, type Message } from '../hooks/useConversations'
import { exportToMarkdown, exportToText, exportToPDF } from '../utils/exportChat'
import MarkdownMessage from './MarkdownMessage'
import Toast from './Toast'

interface ChatInterfaceProps {
  onBackToHome: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

type Mode = 'explain' | 'quiz' | 'summary'

const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Programming',
  'Data Structures',
  'Databases',
  'Computer Networks',
  'Operating Systems',
  'Calculus',
  'Linear Algebra',
  'Statistics',
  'Economics',
  'Accounting',
  'Other'
]

function ChatInterface({ onBackToHome, theme, toggleTheme }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedMode, setSelectedMode] = useState<Mode>('explain')
  const [selectedSubject, setSelectedSubject] = useState('Mathematics')
  const [showSidebar, setShowSidebar] = useState(true)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    createConversation,
    updateConversation,
    deleteConversation,
    getConversation
  } = useConversations()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K: Focus input
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      // Cmd/Ctrl + /: Toggle sidebar
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault()
        setShowSidebar(prev => !prev)
      }
      // Cmd/Ctrl + N: New conversation
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault()
        handleNewConversation()
      }
      // Esc: Clear input
      if (e.key === 'Escape') {
        setInputValue('')
        inputRef.current?.blur()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedSubject, selectedMode])

  // Load conversation when selected
  useEffect(() => {
    if (currentConversationId) {
      const conv = getConversation(currentConversationId)
      if (conv) {
        setMessages(conv.messages)
        setSelectedSubject(conv.subject)
        setSelectedMode(conv.mode as Mode)
      }
    }
  }, [currentConversationId])

  // Auto-save conversation
  useEffect(() => {
    if (currentConversationId && messages.length > 0) {
      updateConversation(currentConversationId, messages)
    }
  }, [messages])

  const handleNewConversation = () => {
    const newId = createConversation(selectedSubject, selectedMode)
    setMessages([])
    setCurrentConversationId(newId)
    showToast('New conversation started', 'success')
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    // Create new conversation if none exists
    if (!currentConversationId) {
      const newId = createConversation(selectedSubject, selectedMode)
      setCurrentConversationId(newId)
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const aiResponse = await generateAIResponse(
        inputValue,
        selectedMode,
        selectedSubject,
        messages
      )

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error generating AI response:', error)
      showToast('Failed to generate response', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleClearChat = () => {
    setMessages([])
    if (currentConversationId) {
      deleteConversation(currentConversationId)
      setCurrentConversationId(null)
    }
    showToast('Conversation cleared', 'info')
  }

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    showToast('Code copied to clipboard', 'success')
  }

  const handleExport = (format: 'markdown' | 'text' | 'pdf') => {
    if (messages.length === 0) {
      showToast('No messages to export', 'error')
      return
    }

    try {
      if (format === 'markdown') {
        exportToMarkdown(messages, selectedSubject, selectedMode)
      } else if (format === 'text') {
        exportToText(messages, selectedSubject, selectedMode)
      } else if (format === 'pdf') {
        exportToPDF(messages, selectedSubject, selectedMode)
      }
      showToast(`Exported as ${format.toUpperCase()}`, 'success')
      setShowExportMenu(false)
    } catch (error) {
      showToast('Export failed', 'error')
    }
  }

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type })
  }

  const handleLoadConversation = (id: string) => {
    setCurrentConversationId(id)
    setShowSidebar(false)
  }

  return (
    <div className="chat-interface">
      {/* Sidebar */}
      <div className={`sidebar ${showSidebar ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <button className="back-button" onClick={onBackToHome}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="brand">Lumina</div>
        </div>

        <div className="sidebar-content">
          <button className="new-chat-btn" onClick={handleNewConversation}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            New Chat
          </button>

          <div className="conversations-list">
            <div className="conversations-header">Recent Conversations</div>
            {conversations.length === 0 ? (
              <div className="no-conversations">No conversations yet</div>
            ) : (
              conversations.map(conv => (
                <div
                  key={conv.id}
                  className={`conversation-item ${currentConversationId === conv.id ? 'active' : ''}`}
                  onClick={() => handleLoadConversation(conv.id)}
                >
                  <div className="conversation-title">{conv.title}</div>
                  <div className="conversation-meta">
                    {conv.subject} • {conv.mode}
                  </div>
                  <button
                    className="delete-conversation"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteConversation(conv.id)
                      showToast('Conversation deleted', 'info')
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                      <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="setting-section">
            <label>Subject</label>
            <select 
              value={selectedSubject} 
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="subject-select"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>

          <div className="setting-section">
            <label>Mode</label>
            <div className="mode-list">
              <button
                className={`mode-item ${selectedMode === 'explain' ? 'active' : ''}`}
                onClick={() => setSelectedMode('explain')}
              >
                <div className="mode-label">Explain</div>
                <div className="mode-description">Conceptual learning</div>
              </button>

              <button
                className={`mode-item ${selectedMode === 'quiz' ? 'active' : ''}`}
                onClick={() => setSelectedMode('quiz')}
              >
                <div className="mode-label">Quiz</div>
                <div className="mode-description">Practice questions</div>
              </button>

              <button
                className={`mode-item ${selectedMode === 'summary' ? 'active' : ''}`}
                onClick={() => setSelectedMode('summary')}
              >
                <div className="mode-label">Summary</div>
                <div className="mode-description">Quick review</div>
              </button>
            </div>
          </div>

          <button className="theme-toggle-sidebar" onClick={toggleTheme}>
            {theme === 'light' ? (
              <>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M17 10.5C16.8 14.6 13.4 18 9.3 18C5.1 18 1.7 14.6 1.7 10.4C1.7 6.3 5.1 2.9 9.2 2.9C9.4 2.9 9.6 2.9 9.8 2.9C8.3 4.1 7.3 6 7.3 8.1C7.3 11.4 9.9 14 13.2 14C14.8 14 16.2 13.3 17.2 12.2C17.1 11.6 17 11.1 17 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Dark Mode
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3V1M10 19V17M17 10H19M1 10H3M15.657 4.343L17.071 2.929M2.929 17.071L4.343 15.657M15.657 15.657L17.071 17.071M2.929 2.929L4.343 4.343M14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Light Mode
              </>
            )}
          </button>

          <button className="clear-chat-btn" onClick={handleClearChat}>
            Clear Conversation
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main">
        <div className="chat-header">
          <button className="toggle-sidebar" onClick={() => setShowSidebar(!showSidebar)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 10H17M3 5H17M3 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="header-info">
            <span className="current-subject">{selectedSubject}</span>
            <span className="separator">•</span>
            <span className="current-mode">{selectedMode.charAt(0).toUpperCase() + selectedMode.slice(1)} Mode</span>
          </div>
          <div className="header-actions">
            <div className="export-menu-wrapper">
              <button 
                className="export-button"
                onClick={() => setShowExportMenu(!showExportMenu)}
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                  <path d="M10 14V4M10 4L6 8M10 4L14 8M4 16H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Export
              </button>
              {showExportMenu && (
                <div className="export-menu">
                  <button onClick={() => handleExport('markdown')}>Markdown (.md)</button>
                  <button onClick={() => handleExport('text')}>Text (.txt)</button>
                  <button onClick={() => handleExport('pdf')}>PDF (.pdf)</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="empty-state">
              <h2>Start Learning</h2>
              <p>Ask me anything about {selectedSubject}. I'm here to help you understand, not just give answers.</p>
              <div className="keyboard-shortcuts">
                <div className="shortcut-item">
                  <kbd>⌘ K</kbd> Focus input
                </div>
                <div className="shortcut-item">
                  <kbd>⌘ /</kbd> Toggle sidebar
                </div>
                <div className="shortcut-item">
                  <kbd>⌘ N</kbd> New chat
                </div>
              </div>
              <div className="example-prompts">
                <button onClick={() => setInputValue('Explain the concept of derivatives')}>
                  Explain derivatives
                </button>
                <button onClick={() => setInputValue('Give me a quiz on integrals')}>
                  Quiz me on integrals
                </button>
                <button onClick={() => setInputValue('Summarize arrays in programming')}>
                  Summarize arrays
                </button>
              </div>
            </div>
          )}

          {messages.map(message => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-content">
                <MarkdownMessage 
                  content={message.content} 
                  theme={theme}
                  onCopy={handleCopyCode}
                />
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message assistant">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-container">
          <div className="chat-input-wrapper">
            <textarea
              ref={inputRef}
              className="chat-input"
              placeholder="Ask anything... (⌘K to focus)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              rows={1}
              disabled={isLoading}
            />
            <button 
              className="send-button" 
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default ChatInterface
