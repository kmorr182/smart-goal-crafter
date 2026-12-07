import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from 'serious-component-library'
import { CreateGoal } from './pages/CreateGoal'
import { GoalBingo } from './pages/GoalBingo'
import { Achievements } from './pages/Achievements'
import { Settings } from './pages/Settings'
import { About } from './pages/About'
import { Footer } from './components/Footer'
import { HtmlThemeSync } from './components/HtmlThemeSync'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <HtmlThemeSync />
      <Routes>
        <Route path="/" element={<CreateGoal />} />
        {/* Not linked from anywhere in the UI, reachable only by navigating here directly. */}
        <Route path="/bingo" element={<GoalBingo />} />
        {/* Linked from SettingsButton's popover ("View Achievements"). */}
        <Route path="/achievements" element={<Achievements />} />
        {/* Linked from SettingsButton's popover ("Options"). */}
        <Route path="/settings" element={<Settings />} />
        {/* Linked from Footer. */}
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </ThemeProvider>
  )
}

export default App
