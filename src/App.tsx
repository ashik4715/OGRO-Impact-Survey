import { Routes, Route, Navigate } from 'react-router-dom'
import SurveyForm from './pages/SurveyForm'
import ImpactDashboard from './pages/ImpactDashboard'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/survey" element={<SurveyForm />} />
        <Route path="/impact" element={<ImpactDashboard />} />
        <Route path="/" element={<Navigate to="/survey" replace />} />
      </Routes>
    </div>
  )
}

export default App

