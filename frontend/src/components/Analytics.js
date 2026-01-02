import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formAPI, responseAPI } from '../api';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0'];

const Analytics = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [id]);

  const loadAnalytics = async () => {
    try {
      const response = await responseAPI.getAnalytics(id);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error loading analytics:', error);
      alert('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const renderFieldAnalytics = (fieldData) => {
    const { type, label, distribution, stats, sampleResponses, responseCount } = fieldData;

    if (distribution) {
      const chartData = Object.entries(distribution).map(([name, value]) => ({
        name,
        value
      }));

      return (
        <div className="field-analytics card">
          <h4>{label}</h4>
          <p style={{ color: '#666', fontSize: '14px' }}>Type: {type}</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
            <div>
              <h5 style={{ marginBottom: '15px' }}>Distribution (Bar Chart)</h5>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#667eea" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div>
              <h5 style={{ marginBottom: '15px' }}>Distribution (Pie Chart)</h5>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8f9fa' }}>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Option</th>
                  <th style={{ padding: '10px', textAlign: 'right', border: '1px solid #ddd' }}>Count</th>
                  <th style={{ padding: '10px', textAlign: 'right', border: '1px solid #ddd' }}>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((item, idx) => {
                  const total = chartData.reduce((sum, d) => sum + d.value, 0);
                  const percentage = ((item.value / total) * 100).toFixed(1);
                  return (
                    <tr key={idx}>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{item.name}</td>
                      <td style={{ padding: '10px', textAlign: 'right', border: '1px solid #ddd' }}>{item.value}</td>
                      <td style={{ padding: '10px', textAlign: 'right', border: '1px solid #ddd' }}>{percentage}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (stats) {
      return (
        <div className="field-analytics card">
          <h4>{label}</h4>
          <p style={{ color: '#666', fontSize: '14px' }}>Type: {type}</p>
          
          <div className="stats-grid" style={{ marginTop: '20px' }}>
            <div className="stat-card">
              <h4>Average</h4>
              <div className="value">{stats.average.toFixed(2)}</div>
            </div>
            <div className="stat-card">
              <h4>Minimum</h4>
              <div className="value">{stats.min}</div>
            </div>
            <div className="stat-card">
              <h4>Maximum</h4>
              <div className="value">{stats.max}</div>
            </div>
            <div className="stat-card">
              <h4>Responses</h4>
              <div className="value">{stats.count}</div>
            </div>
          </div>
        </div>
      );
    }

    if (sampleResponses && sampleResponses.length > 0) {
      return (
        <div className="field-analytics card">
          <h4>{label}</h4>
          <p style={{ color: '#666', fontSize: '14px' }}>Type: {type} | {responseCount} responses</p>
          
          <div className="text-responses" style={{ marginTop: '20px' }}>
            <h5 style={{ marginBottom: '10px' }}>Sample Responses (showing up to 10)</h5>
            {sampleResponses.map((response, idx) => (
              <p key={idx}>{response}</p>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="field-analytics card">
        <h4>{label}</h4>
        <p style={{ color: '#666', fontSize: '14px' }}>Type: {type}</p>
        <p style={{ color: '#999', marginTop: '10px' }}>No responses yet</p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!analytics) {
    return <div>No analytics available</div>;
  }

  return (
    <div className="analytics-container">
      <div className="page-header">
        <h2>Analytics: {analytics.formTitle}</h2>
        <p>View detailed response analytics and insights</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Responses</h4>
          <div className="value">{analytics.totalResponses}</div>
        </div>
        <div className="stat-card">
          <h4>Total Fields</h4>
          <div className="value">{analytics.fieldAnalytics?.length || 0}</div>
        </div>
        <div className="stat-card">
          <h4>Completion Rate</h4>
          <div className="value">
            {analytics.totalResponses > 0 ? '100%' : '0%'}
          </div>
        </div>
      </div>

      {analytics.totalResponses === 0 ? (
        <div className="card empty-state">
          <h3>No responses yet</h3>
          <p>Share your form to start collecting responses</p>
        </div>
      ) : (
        <div>
          <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Field-by-Field Analysis</h3>
          {analytics.fieldAnalytics.map((fieldData, idx) => (
            <div key={idx}>
              {renderFieldAnalytics(fieldData)}
            </div>
          ))}
        </div>
      )}

      <div className="action-buttons">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to Forms
        </button>
        <button className="btn btn-primary" onClick={() => navigate(`/preview/${id}`)}>
          View Form
        </button>
        <button className="btn btn-primary" onClick={() => navigate(`/edit/${id}`)}>
          Edit Form
        </button>
      </div>
    </div>
  );
};

export default Analytics;
