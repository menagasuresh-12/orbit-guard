
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'
import Overview from './pages/Overview'
import SatelliteOperations from './pages/SatelliteOperations'
import SatelliteDetails from './pages/SatelliteDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Overview />
            </DashboardLayout>
          }
        />

        <Route
          path="/satellite-operations"
          element={
            <DashboardLayout>
              <SatelliteOperations />
            </DashboardLayout>
          }
        />

        <Route
          path="/satellite/:id"
          element={
            <DashboardLayout>
              <SatelliteDetails />
            </DashboardLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
