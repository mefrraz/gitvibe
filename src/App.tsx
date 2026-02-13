import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';

// For demo purposes, simulate a logged-in user
const DEMO_USER_ID = 'demo_user_123';

function App() {
  // For development without Clerk, we'll use a demo mode
  // Set VITE_DEV_NO_AUTH=true to bypass Clerk
  const isDemoMode = import.meta.env.VITE_DEV_NO_AUTH === 'true';
  
  return (
    <div className="min-h-screen bg-obsidian">
      <Routes>
        <Route 
          path="/" 
          element={isDemoMode ? <Navigate to="/dashboard" replace /> : <LandingPage />} 
        />
        <Route 
          path="/dashboard" 
          element={<Dashboard userId={isDemoMode ? DEMO_USER_ID : null} />} 
        />
        <Route 
          path="/settings" 
          element={<Settings userId={isDemoMode ? DEMO_USER_ID : null} />} 
        />
      </Routes>
    </div>
  );
}

export default App;
