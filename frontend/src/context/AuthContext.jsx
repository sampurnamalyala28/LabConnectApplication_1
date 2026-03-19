import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      if (token.startsWith('mock-')) {
        const roleMap = {
          'mock-admin': 'Admin',
          'mock-clinician': 'Clinician',
          'mock-tech': 'Technician',
          'mock-pathologist': 'Pathologist',
          'mock-manager': 'Operations Manager'
        };
        setUser({
          id: token,
          email: token.replace('mock-', ''),
          role: roleMap[token],
        });
        setLoading(false);
        return;
      }

      try {
        const decoded = jwtDecode(token);
        // Assuming the JWT contains role and username/email
        setUser({
          id: decoded.sub || decoded.id,
          email: decoded.email,
          role: decoded.role || decoded.authorities,
        });
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Duplicate credentials bypass for testing
    const validDemos = ['admin', 'clinician', 'tech', 'pathologist', 'manager'];
    if (validDemos.includes(email) && email === password) {
      const mockToken = `mock-${email}`;
      localStorage.setItem('token', mockToken);
      const roleMap = {
        'admin': 'Admin',
        'clinician': 'Clinician',
        'tech': 'Technician',
        'pathologist': 'Pathologist',
        'manager': 'Operations Manager'
      };
      setUser({
        id: mockToken,
        email: email,
        role: roleMap[email],
      });
      return { token: mockToken };
    }

    const response = await api.post('/auth/login', { email, password });
    const { token } = response.data; // adjust if response differs
    
    if (token) {
      localStorage.setItem('token', token);
      const decoded = jwtDecode(token);
      setUser({
        id: decoded.sub || decoded.id,
        email: decoded.email,
        role: decoded.role || decoded.authorities,
      });
    }
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
