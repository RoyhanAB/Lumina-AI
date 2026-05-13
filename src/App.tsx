import { useState } from 'react'
import './App.css'
import LandingPage from './components/LandingPage'
import ChatInterface from './components/ChatInterface'
import { useTheme } from './hooks/useTheme'

function App() {
  const [showChat, setShowChat] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app">
      {!showChat ? (
        <LandingPage onStartChat={() => setShowChat(true)} theme={theme} toggleTheme={toggleTheme} />
      ) : (
        <ChatInterface onBackToHome={() => setShowChat(false)} theme={theme} toggleTheme={toggleTheme} />
      )}
    </div>
  )
}

export default App
