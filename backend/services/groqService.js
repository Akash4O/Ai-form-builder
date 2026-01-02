const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

class GroqService {
  async suggestFormFields(purpose) {
    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a form design expert. Respond only with valid JSON, no additional text.'
          },
          {
            role: 'user',
            content: `Based on the following form purpose, suggest appropriate form fields with proper labels, types, and whether they should be required.

Form Purpose: ${purpose}

Please provide a JSON response with an array of fields. Each field should have:
- id: unique identifier (use camelCase)
- type: one of (text, email, number, textarea, select, radio, checkbox, date, rating)
- label: user-friendly label
- placeholder: helpful placeholder text
- required: boolean
- options: array of options (only for select, radio, checkbox)

Respond ONLY with valid JSON in this format:
{
  "fields": [
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "Enter your full name",
      "required": true
    }
  ]
}`
          }
        ],
        temperature: 0.7,
        max_tokens: 2048,
      });

      const content = completion.choices[0]?.message?.content;
      const parsed = JSON.parse(content);
      return parsed.fields || [];
    } catch (error) {
      console.error('Groq API Error:', error);
      throw new Error('Failed to generate form suggestions');
    }
  }

  async improveQuestion(originalQuestion, fieldType) {
    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a form design expert. Respond only with the improved question text, nothing else.'
          },
          {
            role: 'user',
            content: `Improve the following form question to be more clear, professional, and user-friendly. The field type is "${fieldType}".

Original question: ${originalQuestion}

Respond with ONLY the improved question text, nothing else.`
          }
        ],
        temperature: 0.7,
        max_tokens: 256,
      });

      return completion.choices[0]?.message?.content.trim();
    } catch (error) {
      console.error('Groq API Error:', error);
      throw new Error('Failed to improve question');
    }
  }

  async suggestFieldType(questionText) {
    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a form design expert. Respond only with one field type, nothing else.'
          },
          {
            role: 'user',
            content: `Based on this form question, suggest the most appropriate field type. Choose from: text, email, number, textarea, select, radio, checkbox, date, rating.

Question: ${questionText}

Respond with ONLY the field type, nothing else.`
          }
        ],
        temperature: 0.5,
        max_tokens: 128,
      });

      const suggestedType = completion.choices[0]?.message?.content.trim().toLowerCase();
      const validTypes = ['text', 'email', 'number', 'textarea', 'select', 'radio', 'checkbox', 'date', 'rating'];
      
      return validTypes.includes(suggestedType) ? suggestedType : 'text';
    } catch (error) {
      console.error('Groq API Error:', error);
      return 'text'; // Fallback to text type
    }
  }
}

module.exports = new GroqService();
