import React from 'react'
import ReactDOM from 'react-dom/client'
import ProtectedRoute from
'./components/ProtectedRoute'
import Attendance from
'./pages/Attendance'
import Tuition from
'./pages/Tuition'
import Schedule from
'./pages/Schedule'
import Payment from
'./pages/Payment'
import Viewer from './pages/Viewer'

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import './index.css'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <BrowserRouter>

    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/attendance"
  element={
    <ProtectedRoute>
      <Attendance />
    </ProtectedRoute>
  }
/>
<Route
  path="/tuition"
  element={
    <ProtectedRoute>
      <Tuition />
    </ProtectedRoute>
  }
/>
<Route
  path="/schedule"
  element={
    <ProtectedRoute>
      <Schedule />
    </ProtectedRoute>
  }
/>
<Route
  path="/payment"
  element={
    <ProtectedRoute>
      <Payment />
    </ProtectedRoute>
  }
/>
<Route
  path="/"
  element={<Login />}
/>

<Route
  path="/viewer"
  element={<Viewer />}
/>

    </Routes>

  </BrowserRouter>
)