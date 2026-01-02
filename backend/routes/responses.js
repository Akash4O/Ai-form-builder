const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const Form = require('../models/Form');

// Submit form response
router.post('/', async (req, res) => {
  try {
    const { formId, responses } = req.body;

    // Verify form exists
    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    if (!form.isPublished) {
      return res.status(400).json({ message: 'Form is not published' });
    }

    const response = new Response({
      formId,
      responses,
      ipAddress: req.ip,
      userAgent: req.get('user-agent')
    });

    const savedResponse = await response.save();
    res.status(201).json(savedResponse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all responses for a form
router.get('/form/:formId', async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId })
      .sort({ submittedAt: -1 });
    res.json(responses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get analytics for a form
router.get('/analytics/:formId', async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    const responses = await Response.find({ formId: req.params.formId });
    
    // Calculate analytics
    const totalResponses = responses.length;
    const analytics = {
      totalResponses,
      formTitle: form.title,
      fieldAnalytics: []
    };

    // Analyze each field
    form.fields.forEach(field => {
      const fieldData = {
        fieldId: field.id,
        label: field.label,
        type: field.type,
        responses: []
      };

      // Collect all responses for this field
      const fieldResponses = responses
        .map(r => r.responses.get(field.id))
        .filter(val => val !== undefined && val !== null && val !== '');

      if (field.type === 'select' || field.type === 'radio') {
        // Count occurrences for single-choice fields
        const counts = {};
        fieldResponses.forEach(val => {
          counts[val] = (counts[val] || 0) + 1;
        });
        fieldData.distribution = counts;
      } else if (field.type === 'checkbox') {
        // Count occurrences for multi-choice fields
        const counts = {};
        fieldResponses.forEach(val => {
          if (Array.isArray(val)) {
            val.forEach(v => {
              counts[v] = (counts[v] || 0) + 1;
            });
          }
        });
        fieldData.distribution = counts;
      } else if (field.type === 'number' || field.type === 'rating') {
        // Calculate statistics for numeric fields
        const numbers = fieldResponses.map(Number).filter(n => !isNaN(n));
        if (numbers.length > 0) {
          fieldData.stats = {
            average: numbers.reduce((a, b) => a + b, 0) / numbers.length,
            min: Math.min(...numbers),
            max: Math.max(...numbers),
            count: numbers.length
          };
        }
      } else {
        // For text fields, just show sample responses
        fieldData.sampleResponses = fieldResponses.slice(0, 10);
        fieldData.responseCount = fieldResponses.length;
      }

      analytics.fieldAnalytics.push(fieldData);
    });

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a response
router.delete('/:id', async (req, res) => {
  try {
    const response = await Response.findById(req.params.id);
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }
    await response.deleteOne();
    res.json({ message: 'Response deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
