import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Timeline from 'universal-react-timeline'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Timeline events={[]} />
  </StrictMode>,
)
