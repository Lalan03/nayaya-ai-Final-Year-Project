import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

/* =========================
   PAGES
========================= */

import LandingPage from '../pages/LandingPage'

import LoginPage from '../pages/LoginPage'

import SignupPage from '../pages/SignupPage'

import Dashboard from '../pages/Dashboard'

import AssistantPage from '../pages/AssistantPage'

import LawyerPage from '../pages/LawyerPage'

import JudgePage from '../pages/JudgePage'

import FIRPage from '../pages/FIRPage'

import ProfilePage from '../pages/ProfilePage'

/* =========================
   PROTECTED ROUTE
========================= */

import ProtectedRoute from '../components/auth/ProtectedRoute'

export default function AppRoutes() {

  return (

    <Routes>

      {/* =========================
          PUBLIC ROUTES
      ========================== */}

      <Route
        path='/'
        element={<LandingPage />}
      />

      <Route
        path='/login'
        element={<LoginPage />}
      />

      <Route
        path='/signup'
        element={<SignupPage />}
      />

      {/* =========================
          PROTECTED ROUTES
      ========================== */}

      <Route
        path='/dashboard'
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path='/assistant'
        element={
          <ProtectedRoute>
            <AssistantPage />
          </ProtectedRoute>
        }
      />

      {/* =========================
          LAWYER PANEL
      ========================== */}

      <Route
        path='/lawyer'
        element={
          <ProtectedRoute
            allowedRoles={[
              'lawyer',
              'admin',
            ]}
          >
            <LawyerPage />
          </ProtectedRoute>
        }
      />

      {/* =========================
          JUDGE PANEL
      ========================== */}

      <Route
        path='/judge'
        element={
          <ProtectedRoute
            allowedRoles={[
              'judge',
              'admin',
            ]}
          >
            <JudgePage />
          </ProtectedRoute>
        }
      />

      {/* =========================
          FIR PANEL
      ========================== */}

      <Route
        path='/fir'
        element={
          <ProtectedRoute
            allowedRoles={[
              'police',
              'admin',
            ]}
          >
            <FIRPage />
          </ProtectedRoute>
        }
      />

      {/* =========================
          PROFILE
      ========================== */}

      <Route
        path='/profile'
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* =========================
          FALLBACK
      ========================== */}

      <Route
        path='*'
        element={
          <Navigate
            to='/'
            replace
          />
        }
      />

    </Routes>

  )

}