import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary'
import './index.css'

// Debug: Check if root element exists
const rootElement = document.getElementById('root')
if (!rootElement) {
  console.error('Root element not found!')
  document.body.innerHTML = '<h1 style="color: red; padding: 20px;">Error: Root element not found</h1>'
} else {
  console.log('✓ Root element found')
  console.log('✓ Mounting React app...')
  
  try {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>,
    )
    console.log('✓ React app mounted successfully')
  } catch (error) {
    console.error('✗ Error mounting React app:', error)
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red;">
        <h1>React Mounting Error</h1>
        <pre>${error.toString()}</pre>
        <pre>${error.stack}</pre>
      </div>
    `
  }
}
