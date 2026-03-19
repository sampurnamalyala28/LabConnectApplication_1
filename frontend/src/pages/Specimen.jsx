import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import './Specimen.css';

const Specimen = () => {
  const [specimens, setSpecimens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSpecimens();
  }, []);

  const fetchSpecimens = async () => {
    try {
      const response = await api.get('/specimens');
      setSpecimens(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch pending specimen collections.');
      // Mock data for display
      setSpecimens([
        { id: 'SP-1001', orderId: 'ORD-5092', patient: 'John Doe', test: 'CBC', status: 'Pending Collection' },
        { id: 'SP-1002', orderId: 'ORD-5093', patient: 'Jane Smith', test: 'Lipid Panel', status: 'Pending Collection' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCollect = async (id) => {
    try {
      // Typically a POST or PUT to mark collected
      await api.post(`/specimens/${id}/collect`);
      fetchSpecimens(); // refresh list
    } catch (err) {
      alert("Failed to update status. " + err);
    }
  };

  if (loading) return <div className="loader p-4"></div>;

  return (
    <div className="specimen-page">
      <div className="page-header">
        <h1 className="text-2xl font-bold">Specimen Collection</h1>
        <p className="text-muted">Pending orders requiring specimen collection.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Specimen ID</th>
              <th>Order ID</th>
              <th>Patient</th>
              <th>Test Required</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {specimens.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4">No pending collections found.</td>
              </tr>
            ) : (
              specimens.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.id}</strong></td>
                  <td>{item.orderId}</td>
                  <td>{item.patient}</td>
                  <td>{item.test}</td>
                  <td><span className="badge pending">{item.status}</span></td>
                  <td>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleCollect(item.id)}
                    >
                      Collect
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Specimen;
