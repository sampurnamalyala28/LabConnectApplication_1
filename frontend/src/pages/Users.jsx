import React, { useState } from 'react';

const Users = () => {
  const [users] = useState([
    { id: 1, name: 'Admin One', email: 'admin@lab.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Dr. Clinician', email: 'clinician@lab.com', role: 'Clinician', status: 'Active' },
    { id: 3, name: 'Tech Person', email: 'tech@lab.com', role: 'Technician', status: 'Active' },
    { id: 4, name: 'Path Specialist', email: 'pathologist@lab.com', role: 'Pathologist', status: 'Active' },
    { id: 5, name: 'Ops Manager', email: 'manager@lab.com', role: 'Operations Manager', status: 'Active' },
  ]);

  return (
    <div className="users-page">
      <div className="page-header flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted">Manage system users and access roles.</p>
        </div>
        <button className="btn btn-primary">+ Add New User</button>
      </div>

      <div className="table-container" style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
        <table className="data-table" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Name</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Email</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Role</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>{u.name}</td>
                <td style={{ padding: '1rem 1.5rem' }}>{u.email}</td>
                <td style={{ padding: '1rem 1.5rem' }}>{u.role}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span className="badge completed">{u.status}</span>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <button className="btn btn-sm" style={{ backgroundColor: 'var(--secondary)', color: 'white' }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
