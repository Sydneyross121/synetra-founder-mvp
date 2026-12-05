import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { CompetencyProvider } from './context/CompetencyContext'
import { AuthProvider } from './context/AuthContext'
import AuthGate from './components/AuthGate'
import RoleGate from './components/RoleGate'

import Dashboard from './pages/Dashboard'
import Library from './pages/Library'
import FootAnkle from './pages/FootAnkle'
import CompressionFT from './pages/CompressionFT'
import NotFound from './pages/NotFound'
import EducatorDashboard from './pages/EducatorDashboard'
import Calendar from './pages/Calendar'
import PersonalCoach from './pages/PersonalCoach'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AuthGate>
          <CompetencyProvider>
            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/library" element={<Library />} />

              <Route path="/library/foot-ankle" element={<FootAnkle />} />

              <Route
                path="/library/foot-ankle/compression-ft"
                element={<CompressionFT />}
              />

              <Route
                path="/educator"
                element={
                  <RoleGate allowedRoles={['owner', 'admin', 'educator']}>
                    <EducatorDashboard />
                  </RoleGate>
                }
              />

              <Route path="/calendar" element={<Calendar />} />

              <Route path="/personal-coach" element={<PersonalCoach />} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </CompetencyProvider>
        </AuthGate>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
