import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import api from '../api/axios';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        // Typically role-based dashboard endpoint or unified one
        const response = await api.get('/dashboard');
        // Example mock fallback if backend not ready mapping directly
        setStats(response.data);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError('Failed to load dashboard metrics.');
        
        // Mock data to display UI even if backend fails locally
        setStats({
          totalOrders: 142,
          pendingTests: 34,
          completedTests: 108,
          criticalAlerts: 3
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) return <div className="loader p-4"></div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="text-2xl font-bold">Welcome back, {user?.email}</h1>
        <p className="text-muted">Here is the overview of your lab operations today.</p>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="dashboard-grid grid grid-cols-4 gap-4">
        <Card 
          title="Total Orders" 
          value={stats?.totalOrders || 0} 
          icon="📋" 
          status="" 
        />
        <Card 
          title="Pending Tests" 
          value={stats?.pendingTests || 0} 
          icon="⏳" 
          status="Pending" 
        />
        <Card 
          title="Completed Tests" 
          value={stats?.completedTests || 0} 
          icon="✅" 
          status="Completed" 
        />
        <Card 
          title="Critical Alerts" 
          value={stats?.criticalAlerts || 0} 
          icon="⚠️" 
          status="Critical" 
        />
      </div>

      <div className="dashboard-content">
        {/* Additional sections based on Role could go here */}
        <div className="recent-activity-card">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <div className="activity-list">
            <p className="activity-item">Order #12093 submitted by Clinician A</p>
            <p className="activity-item">Specimen #8834 received for Order #12090</p>
            <p className="activity-item">Results authorized for Order #12085</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
