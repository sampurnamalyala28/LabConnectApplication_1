import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import './TestCatalog.css';

const TestCatalog = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const response = await api.get('/tests');
      setTests(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch test catalog.');
      // Mock data
      setTests([
        { code: 'CBC', name: 'Complete Blood Count', department: 'Hematology', price: '$45.00', active: true },
        { code: 'CMP', name: 'Comprehensive Metabolic Panel', department: 'Chemistry', price: '$55.00', active: true },
        { code: 'LIPID', name: 'Lipid Panel', department: 'Chemistry', price: '$35.00', active: true },
        { code: 'HBA1C', name: 'Hemoglobin A1C', department: 'Chemistry', price: '$30.00', active: false }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (code) => {
    try {
      await api.post(`/tests/${code}/toggle`);
      fetchTests();
    } catch (err) {
      alert("Failed to toggle status.");
    }
  };

  if (loading) return <div className="loader p-4"></div>;

  return (
    <div className="catalog-page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Test Catalog Management</h1>
          <p className="text-muted">Manage available tests, pricing, and status.</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert("Add test modal coming soon!")}>
          + Add New Test
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Test Name</th>
              <th>Department</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tests.map(test => (
              <tr key={test.code} className={!test.active ? 'inactive-row' : ''}>
                <td><strong>{test.code}</strong></td>
                <td>{test.name}</td>
                <td>{test.department}</td>
                <td>{test.price}</td>
                <td>
                  <span className={`badge ${test.active ? 'completed' : 'critical'}`}>
                    {test.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-sm catalog-btn" 
                    onClick={() => toggleStatus(test.code)}
                  >
                    {test.active ? 'Disable' : 'Enable'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TestCatalog;
