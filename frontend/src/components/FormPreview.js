import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { formAPI, responseAPI } from '../api';

const FormPreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadForm();
  }, [id]);

  const loadForm = async () => {
    try {
      const response = await formAPI.getForm(id);
      setForm(response.data);
      
      // Initialize responses
      const initialResponses = {};
      response.data.fields.forEach(field => {
        if (field.type === 'checkbox') {
          initialResponses[field.id] = [];
        } else {
          initialResponses[field.id] = '';
        }
      });
      setResponses(initialResponses);
    } catch (error) {
      console.error('Error loading form:', error);
      alert('Failed to load form');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (fieldId, value) => {
    setResponses({ ...responses, [fieldId]: value });
  };

  const handleCheckboxChange = (fieldId, option, checked) => {
    const current = responses[fieldId] || [];
    if (checked) {
      setResponses({ ...responses, [fieldId]: [...current, option] });
    } else {
      setResponses({ ...responses, [fieldId]: current.filter(o => o !== option) });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    const missingFields = form.fields
      .filter(field => field.required)
      .filter(field => {
        const response = responses[field.id];
        if (Array.isArray(response)) {
          return response.length === 0;
        }
        return !response || response.trim() === '';
      });

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.map(f => f.label).join(', ')}`);
      return;
    }

    setSubmitting(true);
    try {
      await responseAPI.submitResponse({
        formId: id,
        responses: responses
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form');
    } finally {
      setSubmitting(false);
    }
  };

  const renderField = (field) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
      case 'date':
        return (
          <input
            type={field.type}
            className="form-control"
            placeholder={field.placeholder}
            value={responses[field.id] || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          />
        );
      case 'textarea':
        return (
          <textarea
            className="form-control"
            placeholder={field.placeholder}
            value={responses[field.id] || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            rows="4"
            required={field.required}
          />
        );
      case 'select':
        return (
          <select
            className="form-control"
            value={responses[field.id] || ''}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          >
            <option value="">Select an option</option>
            {field.options?.map((opt, i) => (
              <option key={i} value={opt}>{opt}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div>
            {field.options?.map((opt, i) => (
              <div key={i} style={{ marginBottom: '8px' }}>
                <input
                  type="radio"
                  name={field.id}
                  value={opt}
                  checked={responses[field.id] === opt}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                />
                <label style={{ marginLeft: '8px' }}>{opt}</label>
              </div>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div>
            {field.options?.map((opt, i) => (
              <div key={i} style={{ marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  checked={(responses[field.id] || []).includes(opt)}
                  onChange={(e) => handleCheckboxChange(field.id, opt, e.target.checked)}
                />
                <label style={{ marginLeft: '8px' }}>{opt}</label>
              </div>
            ))}
          </div>
        );
      case 'rating':
        return (
          <div style={{ fontSize: '32px' }}>
            {[1, 2, 3, 4, 5].map(rating => (
              <span
                key={rating}
                style={{
                  cursor: 'pointer',
                  color: responses[field.id] >= rating ? '#FFD700' : '#ddd',
                  marginRight: '5px'
                }}
                onClick={() => handleInputChange(field.id, rating)}
              >
                ★
              </span>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!form) {
    return <div>Form not found</div>;
  }

  if (submitted) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <h2 style={{ color: '#28a745', marginBottom: '20px' }}>✓ Thank You!</h2>
        <p style={{ marginBottom: '20px' }}>Your response has been submitted successfully.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Forms
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>{form.title}</h2>
        {form.description && <p>{form.description}</p>}
      </div>

      {!form.isPublished && (
        <div className="card" style={{ background: '#fff3cd', borderLeft: '4px solid #ffc107' }}>
          <strong>⚠️ Preview Mode</strong>
          <p style={{ marginTop: '5px' }}>This form is not published yet. Only you can see this preview.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="card">
          {form.fields.map((field) => (
            <div key={field.id} className="form-group">
              <label>
                {field.label}
                {field.required && <span style={{ color: 'red' }}> *</span>}
              </label>
              {renderField(field)}
            </div>
          ))}

          <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default FormPreview;
