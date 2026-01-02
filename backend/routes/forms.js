const express = require('express');
const router = express.Router();
const Form = require('../models/Form');
const groqService = require('../services/groqService');

// Get all forms
router.get('/', async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single form
router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    res.json(form);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new form
router.post('/', async (req, res) => {
  const form = new Form({
    title: req.body.title,
    description: req.body.description,
    purpose: req.body.purpose,
    fields: req.body.fields || []
  });

  try {
    const newForm = await form.save();
    res.status(201).json(newForm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update form
router.put('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    if (req.body.title) form.title = req.body.title;
    if (req.body.description) form.description = req.body.description;
    if (req.body.purpose) form.purpose = req.body.purpose;
    if (req.body.fields) form.fields = req.body.fields;
    if (req.body.isPublished !== undefined) form.isPublished = req.body.isPublished;

    const updatedForm = await form.save();
    res.json(updatedForm);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete form
router.delete('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    await form.deleteOne();
    res.json({ message: 'Form deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// AI: Generate form fields based on purpose
router.post('/ai/generate', async (req, res) => {
  try {
    const { purpose } = req.body;
    if (!purpose) {
      return res.status(400).json({ message: 'Purpose is required' });
    }

    const fields = await groqService.suggestFormFields(purpose);
    res.json({ fields });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// AI: Improve question text
router.post('/ai/improve-question', async (req, res) => {
  try {
    const { question, fieldType } = req.body;
    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const improvedQuestion = await groqService.improveQuestion(question, fieldType || 'text');
    res.json({ improvedQuestion });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// AI: Suggest field type
router.post('/ai/suggest-type', async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const fieldType = await groqService.suggestFieldType(question);
    res.json({ fieldType });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
