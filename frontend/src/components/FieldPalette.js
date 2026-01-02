import React from 'react';

const fieldTypes = [
  { type: 'text', label: 'Text Input', icon: '📝' },
  { type: 'email', label: 'Email', icon: '📧' },
  { type: 'number', label: 'Number', icon: '🔢' },
  { type: 'textarea', label: 'Text Area', icon: '📄' },
  { type: 'select', label: 'Dropdown', icon: '⬇️' },
  { type: 'radio', label: 'Radio Buttons', icon: '🔘' },
  { type: 'checkbox', label: 'Checkboxes', icon: '☑️' },
  { type: 'date', label: 'Date', icon: '📅' },
  { type: 'rating', label: 'Rating', icon: '⭐' }
];

const FieldPalette = ({ onAddField }) => {
  return (
    <div className="field-palette">
      <h3>Field Types</h3>
      <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
        Click to add fields
      </p>
      {fieldTypes.map(({ type, label, icon }) => (
        <div
          key={type}
          className="field-item"
          onClick={() => onAddField(type)}
          style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <span style={{ fontSize: '20px' }}>{icon}</span>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

export default FieldPalette;
