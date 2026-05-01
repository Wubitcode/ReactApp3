// React core strict mode helps detect potential problems in development
import { StrictMode } from 'react'

// React 18 root API for rendering the application
import { createRoot } from 'react-dom/client'

// Global styles for the application
import './index.css'

// Main App component
import App from './App.tsx'

// Create root and render React app into the HTML element with id "root"
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
