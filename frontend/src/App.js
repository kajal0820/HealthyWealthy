import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "@/App.css";
import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ProfileSetup from "@/pages/ProfileSetup";
import Recommendations from "@/pages/Recommendations";
import ActivityTracker from "@/pages/ActivityTracker";
import ProgressHistory from "@/pages/ProgressHistory";
import TodaysTasks from "@/pages/TodaysTasks";
import DailyReport from "@/pages/DailyReport";
import { Toaster } from "@/components/ui/sonner";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <div className="App">
      <div className="noise-overlay" />
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={token ? <Navigate to="/dashboard" /> : <LandingPage />} 
          />
          <Route 
            path="/login" 
            element={!token ? <Login setToken={setToken} setUser={setUser} /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/register" 
            element={!token ? <Register setToken={setToken} setUser={setUser} /> : <Navigate to="/profile-setup" />} 
          />
          <Route 
            path="/profile-setup" 
            element={token ? <ProfileSetup token={token} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/dashboard" 
            element={token ? <Dashboard token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/todays-tasks" 
            element={token ? <TodaysTasks token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/daily-report" 
            element={token ? <DailyReport token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/recommendations" 
            element={token ? <Recommendations token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/activities" 
            element={token ? <ActivityTracker token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/progress" 
            element={token ? <ProgressHistory token={token} user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} 
          />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
