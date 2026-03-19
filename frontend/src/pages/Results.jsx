import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import './Results.css';

const Results = () => {
  const { user } = useContext(AuthContext);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await api.get('/results');
      setResults(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch results.');
      // Mock
      setResults([
        { id: 'RES-4001', orderId: 'ORD-5080', patient: 'Sam Taylor', test: 'CBC', value: 'WBC 5.2k', status: 'Pending Auth' },
        { id: 'RES-4002', orderId: 'ORD-5081', patient: 'Sam Taylor', test: 'Lipid', value: 'Chol 180', status: 'Authorized' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const authorizeResult = async (id) => {
    try {
      await api.post(`/results/${id}/authorize`);
      fetchResults();
    } catch (err) {
      alert("Failed to authorize result.");
    }
  };

  if (loading) return <div className="loader p-4"></div>;

  return (
    <div className="results-page">
      <div className="page-header">
        <h1 className="text-2xl font-bold">Laboratory Results</h1>
        <p className="text-muted">Review and authorize completed test results.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Result ID</th>
              <th>Order ID</th>
              <th>Patient</th>
              <th>Test</th>
              <th>Value / Findings</th>
              <th>Status</th>
              {user?.role === 'Pathologist' && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {results.map(res => (
              <tr key={res.id}>
                <td><strong>{res.id}</strong></td>
                <td>{res.orderId}</td>
                <td>{res.patient}</td>
                <td>{res.test}</td>
                <td>{res.value}</td>
                <td>
                  <span className={`badge ${res.status === 'Authorized' ? 'completed' : 'pending'}`}>
                    {res.status}
                  </span>
                </td>
                {user?.role === 'Pathologist' && (
                  <td>
                    {res.status !== 'Authorized' ? (
                      <button 
                        className="btn btn-primary btn-sm" 
                        onClick={() => authorizeResult(res.id)}
                      >
                        Authorize
                      </button>
                    ) : (
                      <span className="text-muted text-sm">Authorized</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Results;
