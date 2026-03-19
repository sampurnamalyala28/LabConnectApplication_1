import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import './Workflow.css';

const Workflow = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWorkflow();
  }, []);

  const fetchWorkflow = async () => {
    try {
      const response = await api.get('/workflow');
      setTasks(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch workflow queue.');
      // Mock Data
      setTasks([
        { id: 'WF-8201', orderId: 'ORD-5090', test: 'CBC', priority: 'STAT', status: 'In Progress' },
        { id: 'WF-8202', orderId: 'ORD-5091', test: 'HBA1C', priority: 'NORMAL', status: 'In Progress' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (id) => {
    try {
      await api.post(`/workflow/${id}/complete`);
      fetchWorkflow();
    } catch (err) {
      alert("Failed to complete task.");
    }
  };

  if (loading) return <div className="loader p-4"></div>;

  return (
    <div className="workflow-page">
      <div className="page-header">
        <h1 className="text-2xl font-bold">Workflow Queue</h1>
        <p className="text-muted">Manage currently running tests and analytics.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="workflow-grid">
        {tasks.map(task => (
          <div key={task.id} className="workflow-card">
            <div className="workflow-card-header">
              <span className="font-bold">{task.id}</span>
              <span className={`badge ${task.priority === 'STAT' ? 'critical' : 'progress'}`}>
                {task.priority}
              </span>
            </div>
            <div className="workflow-card-body">
              <p><strong>Order:</strong> {task.orderId}</p>
              <p><strong>Test:</strong> {task.test}</p>
              <p><strong>Status:</strong> <span className="text-primary">{task.status}</span></p>
            </div>
            <div className="workflow-card-footer">
              <button 
                className="btn btn-primary" 
                onClick={() => handleComplete(task.id)}
              >
                Mark Completed
              </button>
            </div>
          </div>
        ))}
        {tasks.length === 0 && <p>No active tests in the workflow.</p>}
      </div>
    </div>
  );
};

export default Workflow;
