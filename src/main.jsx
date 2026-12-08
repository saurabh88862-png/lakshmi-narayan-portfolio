import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import './skills-fx.css'
import './dashboard.css'
import './project-modal.css'
import './project-page.css'
import './admin.css'

// A refresh always restarts the whole site from the top (preloader + hero),
// instead of the browser jumping back to the last section (#contact, #about …).
// Project pages (#project/…) and the inbox (#admin) keep their address.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
const h = window.location.hash
if (h && !h.startsWith('#project/') && h !== '#admin') {
  history.replaceState(null, '', window.location.pathname + window.location.search)
}
window.scrollTo(0, 0)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
