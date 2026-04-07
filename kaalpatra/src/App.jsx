import { useState } from 'react'
import MessageForm from './components/MessageForm'
import MessageList from './components/MessageList'
import './App.css'

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleMessageCreated = () => {
    // Trigger a refresh of the message list
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span className="title-devanagari">कालपत्र</span>
          <span className="title-english">KaalPatra</span>
        </h1>
        <p className="app-subtitle">A letter across time</p>
      </header>

      <main className="app-main">
        <MessageForm onMessageCreated={handleMessageCreated} />
        <MessageList refreshTrigger={refreshTrigger} />
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ for MSE2 Project</p>
      </footer>
    </div>
  )
}

export default App
