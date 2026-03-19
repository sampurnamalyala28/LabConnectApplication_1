import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

// Lazy loading pages (or normal imports)
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Specimen from './pages/Specimen';
import Workflow from './pages/Workflow';
import Results from './pages/Results';
import TestCatalog from './pages/TestCatalog';
import Users from './pages/Users';
import Analytics from './pages/Analytics';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Private Routes bounded by Layout */}
          <Route element={<Layout />}>
            
            {/* Accessible to anyone authenticated */}
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<Dashboard />} />
            </Route>

            {/* Clinician ONLY */}
            <Route element={<PrivateRoute allowedRoles={['Clinician']} />}>
              <Route path="/orders" element={<Orders />} />
            </Route>
            
            {/* Clinician and Pathologist */}
            <Route element={<PrivateRoute allowedRoles={['Clinician', 'Pathologist']} />}>
              <Route path="/results" element={<Results />} />
            </Route>

            {/* Technician ONLY */}
            <Route element={<PrivateRoute allowedRoles={['Technician']} />}>
              <Route path="/specimen" element={<Specimen />} />
              <Route path="/workflow" element={<Workflow />} />
            </Route>

            {/* Admin ONLY */}
            <Route element={<PrivateRoute allowedRoles={['Admin']} />}>
              <Route path="/catalog" element={<TestCatalog />} />
              <Route path="/users" element={<Users />} />
            </Route>

            {/* Operations Manager ONLY */}
            <Route element={<PrivateRoute allowedRoles={['Operations Manager']} />}>
              <Route path="/analytics" element={<Analytics />} />
            </Route>

          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
