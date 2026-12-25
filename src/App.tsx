import { MotionConfig } from 'framer-motion'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { PwaStatus } from './components/PwaStatus'
import { Starfield } from './components/Starfield'
import { LanguageProvider } from './context/LanguageProvider'
import { LevelProvider } from './context/LevelProvider'
import Calendar from './pages/Calendar'
import Concept from './pages/Concept'
import Glossary from './pages/Glossary'
import Home from './pages/Home'
import Notes from './pages/Notes'
import Presenter from './pages/Presenter'
import Tonight from './pages/Tonight'
import TryIt from './pages/TryIt'

export default function App() {
  return (
    // Honour the OS "reduce motion" setting in every Framer Motion animation:
    // movement is dropped, fades and colour changes stay.
    <MotionConfig reducedMotion="user">
    <LanguageProvider>
    <LevelProvider>
      {/* Hash routing works on any static host and when opened offline. */}
      <HashRouter>
        <Starfield />
        <ErrorBoundary fallback={<AppError />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/concept" element={<Concept />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/notes/:topicId?/:slide?" element={<Notes />} />
          <Route path="/try/:topicId?" element={<TryIt />} />
          <Route path="/tonight" element={<Tonight />} />
          <Route path="/topic/:topicId" element={<Navigate to="1" replace />} />
          <Route path="/topic/:topicId/:slide" element={<Presenter />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </ErrorBoundary>
        <PwaStatus />
      </HashRouter>
    </LevelProvider>
    </LanguageProvider>
    </MotionConfig>
  )
}

/** Last resort if a whole page fails: never leave the projector on a blank screen. */
function AppError() {
  return (
    <div className="grid h-dvh place-items-center p-8 text-center">
      <div>
        <h1 className="font-display text-4xl font-bold">Something went wrong</h1>
        <p className="mt-4 text-xl text-dim">Reload the page to carry on. Your place in the slides is kept in the address.</p>
        <button type="button" onClick={() => location.reload()} className="mt-8 rounded-full bg-tasc px-7 py-3 text-lg font-semibold text-space-950 active:scale-[0.97]">
          Reload
        </button>
      </div>
    </div>
  )
}
