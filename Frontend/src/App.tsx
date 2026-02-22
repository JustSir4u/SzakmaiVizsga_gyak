import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import FlowersPage from './components/FlowersPage'
import RendelesPage from './components/RendelesPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/flowers" element={<FlowersPage />} />
        <Route path="/rendeles" element={<RendelesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
