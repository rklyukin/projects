import { Routes, Route } from 'react-router-dom'
import ConstructorPage from './ConstructorPage.jsx'
import TakeSurvey from './TakeSurvey.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ConstructorPage />} />
      <Route path="/survey/:id" element={<TakeSurvey />} />
    </Routes>
  )
}
