import './LandingPage.css'

interface LandingPageProps {
  onStartChat: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

function LandingPage({ onStartChat, theme, toggleTheme }: LandingPageProps) {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="nav-content">
          <div className="brand">Lumina</div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3V1M10 19V17M17 10H19M1 10H3M15.657 4.343L17.071 2.929M2.929 17.071L4.343 15.657M15.657 15.657L17.071 17.071M2.929 2.929L4.343 4.343M14 10C14 12.2091 12.2091 14 10 14C7.79086 14 6 12.2091 6 10C6 7.79086 7.79086 6 10 6C12.2091 6 14 7.79086 14 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M17 10.5C16.8 14.6 13.4 18 9.3 18C5.1 18 1.7 14.6 1.7 10.4C1.7 6.3 5.1 2.9 9.2 2.9C9.4 2.9 9.6 2.9 9.8 2.9C8.3 4.1 7.3 6 7.3 8.1C7.3 11.4 9.9 14 13.2 14C14.8 14 16.2 13.3 17.2 12.2C17.1 11.6 17 11.1 17 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            <button className="nav-cta" onClick={onStartChat}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <div className="landing-container">
        <div className="hero-section">
          <h1 className="hero-title">
            Your AI-Powered
            <br />
            Study Companion
          </h1>
          <p className="hero-description">
            Master any subject with personalized explanations, practice questions,
            and smart summaries tailored to your learning style.
          </p>
          <button className="hero-cta" onClick={onStartChat}>
            Start Learning Now
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="features-section">
          <div className="feature-card">
            <div className="feature-header">
              <h3>Explain</h3>
              <span className="feature-badge">Conceptual</span>
            </div>
            <p>Break down complex topics into simple, digestible explanations with real-world analogies.</p>
          </div>

          <div className="feature-card">
            <div className="feature-header">
              <h3>Quiz</h3>
              <span className="feature-badge">Practice</span>
            </div>
            <p>Test your knowledge with adaptive questions and receive detailed performance feedback.</p>
          </div>

          <div className="feature-card">
            <div className="feature-header">
              <h3>Summary</h3>
              <span className="feature-badge">Review</span>
            </div>
            <p>Get structured summaries with key concepts, mnemonics, and common pitfalls to avoid.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
