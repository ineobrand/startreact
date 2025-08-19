import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './startreact.css'
import Animation from './Animation'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Animation/>

  </StrictMode>,  
)

