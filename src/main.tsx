import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Timeline from 'universal-react-timeline'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Timeline />
  </StrictMode>,
)
