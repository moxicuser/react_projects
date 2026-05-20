import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Cooperative from './components/Cooperative';
import Dashboard from './components/Dashboard';
import Delivery from './components/Delivery';
import Farmer from './components/Farmer';
import Login from './components/Login';
import Reports from './components/Reports';
import Sidebar from './components/Sidebar';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-gray-700">Loading...</div>;
  }

  return user ? children : <Navigate to="/login" />;
};

const ProtectedPage = ({ children }) => (
  <ProtectedRoute>
    <div className="min-h-screen md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  </ProtectedRoute>
);

function AppContent() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedPage><Dashboard /></ProtectedPage>} />
      <Route path="/dashboard/farmer" element={<ProtectedPage><Farmer /></ProtectedPage>} />
      <Route path="/dashboard/cooperative" element={<ProtectedPage><Cooperative /></ProtectedPage>} />
      <Route path="/dashboard/delivery" element={<ProtectedPage><Delivery /></ProtectedPage>} />
      <Route path="/dashboard/reports" element={<ProtectedPage><Reports /></ProtectedPage>} />
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
