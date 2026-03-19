import React from 'react';
import Card from '../components/Card';

const Analytics = () => {
  return (
    <div className="analytics-page">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
        <p className="text-muted">High-level operational metrics and system performance.</p>
      </div>

      <div className="grid grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
        <Card title="Monthly Revenue" value="$45,200" icon="💰" status="Completed" />
        <Card title="Avg Turnaround" value="2.4 hrs" icon="⏱️" status="In Progress" />
        <Card title="Tests Processed" value="12,450" icon="🔬" status="" />
        <Card title="Staff Active" value="24" icon="👨‍⚕️" status="" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Fake chart using CSS */}
        <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
          <h2 className="text-lg font-bold" style={{ marginBottom: '1rem' }}>Test Volume (Last 5 Days)</h2>
          <div style={{ display: 'flex', alignItems: 'flex-end', height: '150px', gap: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <div style={{ flex: 1, backgroundColor: 'var(--primary)', height: '60%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ flex: 1, backgroundColor: 'var(--primary)', height: '80%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ flex: 1, backgroundColor: 'var(--primary)', height: '40%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ flex: 1, backgroundColor: 'var(--primary)', height: '90%', borderRadius: '4px 4px 0 0' }}></div>
            <div style={{ flex: 1, backgroundColor: 'var(--primary)', height: '70%', borderRadius: '4px 4px 0 0' }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
          </div>
        </div>

        <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
          <h2 className="text-lg font-bold" style={{ marginBottom: '1rem' }}>System Health</h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Database Uptime</span>
              <span className="badge completed">99.99%</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>API Request Latency</span>
              <span className="badge progress">120ms</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Queue Backlog</span>
              <span className="badge pending">4 Tests</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
