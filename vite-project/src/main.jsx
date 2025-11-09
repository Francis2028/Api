import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Comment from './Component/comment.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Comment />
  </StrictMode>
)
