import React, { useState } from 'react';
import { formAPI } from '../api';

const PropertiesPanel = ({ field, onUpdateField }) => {
  const [improving, setImproving] = useState(false);
  const [suggestingType, setSuggestingType] = useState(false);

  if (!field) {
    return (
      <div className="properties-panel">
        <h3>Properties</h3>
        <p style={{ color: '#999', fontSize: '14px' }}>
          Select a field to edit its properties
        </p>
      </div>
    );
  }

  const handleImproveQuestion = async () => {
    setImproving(true);
    try {
      const response = await formAPI.improveQuestion(field.label, field.type);
      onUpdateField(field.id, { label: response.data.improvedQuestion });
    } catch (error) {
      console.error('Error improving question:', error);
      alert('Failed to improve question');
    } finally {
      setImproving(false);
    }
  };

  const handleSuggestType = async () => {
    setSuggestingType(true);
    try {
      const response = await formAPI.suggestFieldType(field.label);
      onUpdateField(field.id, { type: response.data.fieldType });
    } catch (error) {
      console.error('Error suggesting type:', error);
      alert('Failed to suggest field type');
    } finally {
      setSuggestingType(false);
    }
  };

  const handleAddOption = () => {
    const options = field.options || [];
    onUpdateField(field.id, { options: [...options, `Option ${options.length + 1}`] });
  };

  const handleUpdateOption = (index, value) => {
    const newOptions = [...(field.options || [])];
    newOptions[index] = value;
    onUpdateField(field.id, { options: newOptions });
  };

  const handleRemoveOption = (index) => {
    const newOptions = [...(field.options || [])];
    newOptions.splice(index, 1);
    onUpdateField(field.id, { options: newOptions });
  };

  const needsOptions = ['select', 'radio', 'checkbox'].includes(field.type);

  return (
    <div className="properties-panel">
      <h3>Field Properties</h3>

      <div className="ai-section">
        <h4>✨ AI Assistant</h4>
        <button
          className="btn btn-primary"
          onClick={handleImproveQuestion}
          disabled={improving}
          style={{ width: '100%', marginBottom: '10px' }}
        >
          {improving ? 'Improving...' : 'Improve Question'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleSuggestType}
          disabled={suggestingType}
          style={{ width: '100%' }}
        >
          {suggestingType ? 'Suggesting...' : 'Suggest Field Type'}
        </button>
      </div>

      <div className="form-group">
        <label>Field Type</label>
        <select
          className="form-control"
          value={field.type}
          onChange={(e) => onUpdateField(field.id, { type: e.target.value })}
        >
          <option value="text">Text Input</option>
          <option value="email">Email</option>
          <option value="number">Number</option>
          <option value="textarea">Text Area</option>
          <option value="select">Dropdown</option>
          <option value="radio">Radio Buttons</option>
          <option value="checkbox">Checkboxes</option>
          <option value="date">Date</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      <div className="form-group">
        <label>Label</label>
        <input
          type="text"
          className="form-control"
          value={field.label}
          onChange={(e) => onUpdateField(field.id, { label: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Placeholder</label>
        <input
          type="text"
          className="form-control"
          value={field.placeholder || ''}
          onChange={(e) => onUpdateField(field.id, { placeholder: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>
          <input
            type="checkbox"
            checked={field.required || false}
            onChange={(e) => onUpdateField(field.id, { required: e.target.checked })}
          />
          Required field
        </label>
      </div>

      {needsOptions && (
        <div className="form-group">
          <label>Options</label>
          {(field.options || []).map((option, index) => (
            <div key={index} style={{ display: 'flex', gap: '5px', marginBottom: '5px' }}>
              <input
                type="text"
                className="form-control"
                value={option}
                onChange={(e) => handleUpdateOption(index, e.target.value)}
              />
              <button
                className="btn btn-danger"
                onClick={() => handleRemoveOption(index)}
              >
                ✕
              </button>
            </div>
          ))}
          <button className="btn btn-secondary" onClick={handleAddOption}>
            + Add Option
          </button>
        </div>
      )}
    </div>
  );
};

export default PropertiesPanel;
