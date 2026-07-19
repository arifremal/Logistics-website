import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollReveal from './components/ScrollReveal'
import HomePage from './pages/HomePage'
import CopilotTrainingPage from './pages/CopilotTrainingPage'
import AIAgentsPage from './pages/AIAgentsPage'
import { useLanguage } from './i18n'

function ScrollToTop() {
  const { pathname } = useLocation()
  const { m } = useLanguage()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const titles = {
      '/': m.pages.home.seoTitle,
      '/copilot-training': m.pages.copilot.seoTitle,
      '/ai-agents': m.pages.agents.seoTitle,
    }
    document.title = titles[pathname] ?? m.pages.home.seoTitle
  }, [pathname, m])

  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <ScrollReveal />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/copilot-training" element={<CopilotTrainingPage />} />
          <Route path="/ai-agents" element={<AIAgentsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
