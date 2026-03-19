import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  const role = user.role;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>LabConnect</h2>
        <span className="role-badge">{role}</span>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} end>
          Dashboard
        </NavLink>

        {role === 'Clinician' && (
          <>
            <NavLink to="/orders" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Create Order
            </NavLink>
            <NavLink to="/results" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              View Results
            </NavLink>
          </>
        )}

        {role === 'Technician' && (
          <>
            <NavLink to="/specimen" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Specimen Collection
            </NavLink>
            <NavLink to="/workflow" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Workflow Queue
            </NavLink>
          </>
        )}

        {role === 'Pathologist' && (
          <>
            <NavLink to="/results" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Result Authorization
            </NavLink>
          </>
        )}

        {role === 'Admin' && (
          <>
            <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Test Catalog
            </NavLink>
            <NavLink to="/users" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              User Management
            </NavLink>
          </>
        )}

        {role === 'Operations Manager' && (
          <>
            <NavLink to="/analytics" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Analytics Dashboard
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
