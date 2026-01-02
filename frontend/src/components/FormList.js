import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formAPI } from '../api';

const FormList = () => {
  const navigate = useNavigate();
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = async () => {
    try {
      const response = await formAPI.getAllForms();
      setForms(response.data);
    } catch (error) {
      console.error('Error loading forms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this form?')) {
      try {
        await formAPI.deleteForm(id);
        loadForms();
      } catch (error) {
        console.error('Error deleting form:', error);
        alert('Failed to delete form');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>My Forms</h2>
        <p>Manage your forms and view responses</p>
      </div>

      <button className="btn btn-primary" onClick={() => navigate('/create')}>
        + Create New Form
      </button>

      {forms.length === 0 ? (
        <div className="empty-state">
          <h3>No forms yet</h3>
          <p>Create your first form to get started</p>
        </div>
      ) : (
        <div className="form-list">
          {forms.map((form) => (
            <div
              key={form._id}
              className="form-card"
              onClick={() => navigate(`/edit/${form._id}`)}
            >
              <h3>{form.title}</h3>
              <p>{form.description || 'No description'}</p>
              {form.purpose && (
                <p style={{ fontSize: '12px', color: '#888', fontStyle: 'italic' }}>
                  Purpose: {form.purpose}
                </p>
              )}
              <div className="form-card-footer">
                <div>
                  <span className={`badge ${form.isPublished ? 'badge-success' : 'badge-warning'}`}>
                    {form.isPublished ? 'Published' : 'Draft'}
                  </span>
                  <span style={{ marginLeft: '10px', fontSize: '14px', color: '#666' }}>
                    {form.fields?.length || 0} fields
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/preview/${form._id}`);
                    }}
                  >
                    Preview
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/analytics/${form._id}`);
                    }}
                  >
                    Analytics
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={(e) => handleDelete(form._id, e)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormList;
