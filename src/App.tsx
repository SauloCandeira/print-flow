import { Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { DashboardExterno } from './pages/DashboardExterno'
import { DashboardInterno } from './pages/DashboardInterno'
import { LandingPage } from './pages/LandingPage'

function App() {
  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900">
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard-externo" element={<DashboardExterno />} />
        <Route path="/dashboard-interno" element={<DashboardInterno />} />
      </Routes>
    </div>
  )
}

export default App
