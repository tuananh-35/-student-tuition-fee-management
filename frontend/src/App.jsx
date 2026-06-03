import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Schedule from "./pages/Schedule";
import Tuition from "./pages/Tuition";
import Payment from "./pages/Payment";
import Viewer from "./pages/Viewer";

export default function App() {

  const token =
    localStorage.getItem("token");

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/viewer"
          element={<Viewer />}
        />

        <Route
          path="/dashboard"
          element={
            token
              ? <Dashboard />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/attendance"
          element={
            token
              ? <Attendance />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/schedule"
          element={
            token
              ? <Schedule />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/tuition"
          element={
            token
              ? <Tuition />
              : <Navigate to="/login" />
          }
        />

        <Route
          path="/payment"
          element={
            token
              ? <Payment />
              : <Navigate to="/login" />
          }
        />

      </Routes>

    </BrowserRouter>

  );
}