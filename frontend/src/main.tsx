import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Apply the dark-mode class synchronously before React mounts so the
// first paint uses the correct theme without a flash.
;(function applyInitialDarkMode() {
  const stored = localStorage.getItem('nova-store-dark-mode')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const isDark = stored !== null ? (stored === 'true') : prefersDark
  document.documentElement.classList.toggle('dark', isDark)
})()

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
