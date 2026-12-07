import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from 'serious-component-library'
import { CreateGoal } from './pages/CreateGoal'
import { GoalBingo } from './pages/GoalBingo'
import { Achievements } from './pages/Achievements'
import { Settings } from './pages/Settings'
import { About } from './pages/About'
import { Research } from './pages/Research'
import { FAQ } from './pages/FAQ'
import { Footer } from './components/Footer'
import { HtmlThemeSync } from './components/HtmlThemeSync'
import { NavBar } from './components/NavBar'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <HtmlThemeSync />
      <NavBar />
      <Routes>
        {/* Linked from NavBar. */}
        <Route path="/" element={<CreateGoal />} />
        {/* Linked from NavBar. */}
        <Route path="/bingo" element={<GoalBingo />} />
        {/* Linked from NavBar, and from SettingsButton's popover ("View Achievements"). */}
        <Route path="/achievements" element={<Achievements />} />
        {/* Linked from SettingsButton's popover ("Options"). */}
        <Route path="/settings" element={<Settings />} />
        {/* Linked from NavBar's "About" dropdown. */}
        <Route path="/about" element={<About />} />
        {/* Linked from NavBar's "About" dropdown. */}
        <Route path="/research" element={<Research />} />
        {/* Linked from NavBar's "About" dropdown. */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </ThemeProvider>
  )
}

export default App
