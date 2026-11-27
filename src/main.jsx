import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// The blog keeps its own stylesheet; the homepage is styled by the tasteskill kit in /assets.
if (window.location.pathname.split('/').includes('blog')) await import('./styles.css')

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// The homepage arrives prerendered (data-prerendered): hydrate it. Everything else renders fresh.
if (root.dataset.prerendered === 'home' && !window.location.pathname.split('/').includes('blog')) {
  ReactDOM.hydrateRoot(root, app)
} else {
  root.replaceChildren()
  ReactDOM.createRoot(root).render(app)
}
