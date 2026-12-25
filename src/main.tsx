import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { isFramed, protectContent } from './lib/protect'

protectContent()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Other websites may link here, but not show the lessons as their own */}
    {isFramed() ? <a href={location.href} target="_blank" rel="noreferrer" className="grid h-full place-items-center text-xl underline">Open the Thanjavur Astronomy and Science Club site</a> : <App />}
  </StrictMode>,
)
