import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import FieldPalette from './FieldPalette';
import Canvas from './Canvas';
import PropertiesPanel from './PropertiesPanel';
import { formAPI } from '../api';

const FormBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: 'Untitled Form',
    description: '',
    purpose: '',
    fields: []
  });
  const [selectedField, setSelectedField] = useState(null);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (id) {
      loadForm();
    }
  }, [id]);

  const loadForm = async () => {
    try {
      const response = await formAPI.getForm(id);
      setFormData(response.data);
    } catch (error) {
      console.error('Error loading form:', error);
      alert('Failed to load form');
    }
  };

  const handleGenerateFields = async () => {
    if (!formData.purpose.trim()) {
      alert('Please enter a form purpose first');
      return;
    }

    setGenerating(true);
    try {
      const response = await formAPI.generateFields(formData.purpose);
      const generatedFields = response.data.fields.map((field, index) => ({
        ...field,
        id: field.id || `field_${Date.now()}_${index}`
      }));
      setFormData({ ...formData, fields: generatedFields });
      alert('Fields generated successfully!');
    } catch (error) {
      console.error('Error generating fields:', error);
      alert('Failed to generate fields. Make sure Claude API key is configured.');
    } finally {
      setGenerating(false);
    }
  };

  const handleAddField = (fieldType) => {
    const newField = {
      id: `field_${Date.now()}`,
      type: fieldType,
      label: `New ${fieldType} field`,
      placeholder: '',
      required: false,
      options: fieldType === 'select' || fieldType === 'radio' || fieldType === 'checkbox' 
        ? ['Option 1', 'Option 2'] 
        : undefined
    };
    setFormData({ ...formData, fields: [...formData.fields, newField] });
    setSelectedField(newField);
  };

  const handleUpdateField = (fieldId, updates) => {
    const updatedFields = formData.fields.map(field =>
      field.id === fieldId ? { ...field, ...updates } : field
    );
    setFormData({ ...formData, fields: updatedFields });
    if (selectedField && selectedField.id === fieldId) {
      setSelectedField({ ...selectedField, ...updates });
    }
  };

  const handleDeleteField = (fieldId) => {
    setFormData({
      ...formData,
      fields: formData.fields.filter(f => f.id !== fieldId)
    });
    if (selectedField && selectedField.id === fieldId) {
      setSelectedField(null);
    }
  };

  const handleReorderFields = (dragIndex, hoverIndex) => {
    const newFields = [...formData.fields];
    const [removed] = newFields.splice(dragIndex, 1);
    newFields.splice(hoverIndex, 0, removed);
    setFormData({ ...formData, fields: newFields });
  };

  const handleSave = async (publish = false) => {
    setSaving(true);
    try {
      const dataToSave = { ...formData, isPublished: publish };
      if (id) {
        await formAPI.updateForm(id, dataToSave);
        alert('Form updated successfully!');
      } else {
        const response = await formAPI.createForm(dataToSave);
        alert('Form created successfully!');
        navigate(`/edit/${response.data._id}`);
      }
    } catch (error) {
      console.error('Error saving form:', error);
      alert('Failed to save form');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="page-header">
        <h2>{id ? 'Edit Form' : 'Create New Form'}</h2>
        <p>Design your form using drag-and-drop or AI suggestions</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label>Form Title</label>
          <input
            type="text"
            className="form-control"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-control"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="2"
          />
        </div>
        <div className="form-group">
          <label>Form Purpose (for AI suggestions)</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              className="form-control"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              placeholder="e.g., Customer feedback survey, Event registration, Contact form"
            />
            <button
              className="btn btn-primary"
              onClick={handleGenerateFields}
              disabled={generating}
              style={{ whiteSpace: 'nowrap' }}
            >
              {generating ? 'Generating...' : '✨ Generate with AI'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-builder-container">
        <FieldPalette onAddField={handleAddField} />
        
        <Canvas
          fields={formData.fields}
          selectedField={selectedField}
          onSelectField={setSelectedField}
          onDeleteField={handleDeleteField}
          onReorderFields={handleReorderFields}
        />
        
        <PropertiesPanel
          field={selectedField}
          onUpdateField={handleUpdateField}
        />
      </div>

      <div className="action-buttons">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Cancel
        </button>
        <button
          className="btn btn-primary"
          onClick={() => handleSave(false)}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Draft'}
        </button>
        <button
          className="btn btn-success"
          onClick={() => handleSave(true)}
          disabled={saving}
        >
          Save & Publish
        </button>
        {id && (
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/preview/${id}`)}
          >
            Preview
          </button>
        )}
      </div>
    </DndProvider>
  );
};

export default FormBuilder;
