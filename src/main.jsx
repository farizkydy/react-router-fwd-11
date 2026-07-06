import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// TODO (branch 01): bungkus <App /> dengan <BrowserRouter> dari "react-router-dom"
//   supaya semua komponen di dalamnya bisa memakai routing (Link, useNavigate, dll).
//   Lihat HINTS.md → bagian "1. Pasang BrowserRouter".
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
