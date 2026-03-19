import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Placeholder for optional toggle button or breadcrumbs */}
        <h3 className="page-title">Laboratory Information System</h3>
      </div>
      
      <div className="navbar-right">
        {user && (
          <div className="user-profile">
            <div className="user-avatar">
              {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="user-info">
              <span className="user-email">{user.email}</span>
            </div>
            <button className="btn-logout" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
