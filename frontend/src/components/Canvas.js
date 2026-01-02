import React, { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';

const DraggableField = ({ field, index, onSelect, onDelete, onReorder, isSelected }) => {
  const ref = useRef(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'FIELD',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  });

  const [, drop] = useDrop({
    accept: 'FIELD',
    hover: (item) => {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      onReorder(dragIndex, hoverIndex);
      item.index = hoverIndex;
    }
  });

  drag(drop(ref));

  const renderFieldPreview = () => {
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
            disabled
          />
        );
      case 'textarea':
        return (
          <textarea
            className="form-control"
            placeholder={field.placeholder}
            rows="3"
            disabled
          />
        );
      case 'select':
        return (
          <select className="form-control" disabled>
            <option>Select an option</option>
            {field.options?.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div>
            {field.options?.map((opt, i) => (
              <div key={i} style={{ marginBottom: '5px' }}>
                <input type="radio" name={field.id} disabled />
                <label style={{ marginLeft: '5px' }}>{opt}</label>
              </div>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div>
            {field.options?.map((opt, i) => (
              <div key={i} style={{ marginBottom: '5px' }}>
                <input type="checkbox" disabled />
                <label style={{ marginLeft: '5px' }}>{opt}</label>
              </div>
            ))}
          </div>
        );
      case 'rating':
        return (
          <div style={{ fontSize: '24px' }}>
            {[1, 2, 3, 4, 5].map(i => (
              <span key={i} style={{ cursor: 'pointer', color: '#ddd' }}>★</span>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={ref}
      className={`dropped-field ${isDragging ? 'dragging' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(field)}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
        border: isSelected ? '2px solid #007bff' : '1px solid #ddd'
      }}
    >
      <div className="field-header">
        <div>
          <strong>{field.label}</strong>
          {field.required && <span style={{ color: 'red' }}> *</span>}
          <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
            {field.type}
          </div>
        </div>
        <div className="field-actions">
          <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onDelete(field.id); }}>
            🗑️
          </button>
        </div>
      </div>
      {renderFieldPreview()}
    </div>
  );
};

const Canvas = ({ fields, selectedField, onSelectField, onDeleteField, onReorderFields }) => {
  return (
    <div className="canvas">
      <h3 style={{ marginBottom: '20px' }}>Form Canvas</h3>
      {fields.length === 0 ? (
        <div className="empty-state">
          <p>No fields yet. Click on field types to add them to your form.</p>
        </div>
      ) : (
        fields.map((field, index) => (
          <DraggableField
            key={field.id}
            field={field}
            index={index}
            onSelect={onSelectField}
            onDelete={onDeleteField}
            onReorder={onReorderFields}
            isSelected={selectedField?.id === field.id}
          />
        ))
      )}
    </div>
  );
};

export default Canvas;
