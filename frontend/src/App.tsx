
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/public/LandingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import BlankPortal from './pages/public/BlankPortal';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Public School Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* 2. Authentication: Login & Register Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 3. Authenticated Portal View */}
        <Route path="/portal/blank" element={<BlankPortal />} />
        <Route path="/portal" element={<BlankPortal />} />

        {/* Catch-all Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
