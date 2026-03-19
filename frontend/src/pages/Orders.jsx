import React, { useState } from 'react';
import api from '../api/axios';
import './Orders.css';

const Orders = () => {
  const [patientName, setPatientName] = useState('');
  const [testType, setTestType] = useState('');
  const [priority, setPriority] = useState('NORMAL');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await api.post('/orders', {
        patientName,
        testType,
        priority
      });
      setMessage({ text: 'Order created successfully!', type: 'success' });
      setPatientName('');
      setTestType('');
      setPriority('NORMAL');
    } catch (err) {
      console.error(err);
      setMessage({ text: 'Failed to create order.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1 className="text-2xl font-bold">Create New Lab Order</h1>
        <p className="text-muted">Fill out the patient details and requested tests.</p>
      </div>

      <div className="form-container">
        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="standard-form">
          <div className="form-group row">
            <div className="col">
              <label>Patient Full Name</label>
              <input 
                type="text" 
                value={patientName} 
                onChange={e => setPatientName(e.target.value)} 
                required 
                placeholder="e.g. John Doe"
              />
            </div>
          </div>
          
          <div className="form-group row">
            <div className="col">
              <label>Test Type</label>
              <select value={testType} onChange={e => setTestType(e.target.value)} required>
                <option value="" disabled>Select a test...</option>
                <option value="CBC">Complete Blood Count (CBC)</option>
                <option value="LIPID">Lipid Panel</option>
                <option value="HBA1C">Hemoglobin A1C</option>
                <option value="CMP">Comprehensive Metabolic Panel</option>
              </select>
            </div>
            <div className="col">
              <label>Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}>
                <option value="NORMAL">Normal</option>
                <option value="URGENT">Urgent</option>
                <option value="STAT">STAT (Emergency)</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Orders;
