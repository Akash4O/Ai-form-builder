# AI-Generated Survey and Form Builder

A full-stack MERN application that allows users to create intelligent forms and surveys with AI-powered suggestions using Claude API.

![Form Builder](https://img.shields.io/badge/MERN-Stack-green)
![Claude AI](https://img.shields.io/badge/AI-Claude-blue)

## Features

✨ **AI-Powered Form Generation**
- Generate complete forms from a simple purpose description
- AI suggests appropriate field types based on questions
- Improve question phrasing with AI assistance

🎨 **Drag-and-Drop Form Builder**
- Intuitive interface with field palette
- Reorder fields by dragging
- Real-time form preview

📊 **Advanced Analytics Dashboard**
- Visual charts (Bar & Pie charts) for response distribution
- Statistical analysis for numeric fields
- Sample text responses display
- Export-ready data views

🔧 **Multiple Field Types**
- Text Input, Email, Number
- Text Area for long responses
- Dropdown Select
- Radio Buttons
- Checkboxes
- Date Picker
- Star Rating

## Technologies Used

### Frontend
- **React.js** - UI framework
- **React DnD** - Drag-and-drop functionality
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Anthropic SDK** - Claude API integration

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn package manager
- Claude API key from Anthropic

## Installation & Setup

### 1. Clone or Download the Repository

```bash
cd MERNProj
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-form-builder
ANTHROPIC_API_KEY=your_actual_claude_api_key_here
```

**Getting Claude API Key:**
1. Visit https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into your `.env` file

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend

# Install dependencies
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or start manually
mongod --dbpath="C:\data\db"

# macOS/Linux
mongod
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The React app will open automatically at `http://localhost:3000`

## Usage Guide

### Creating a Form with AI

1. **Click "Create New Form"** from the homepage
2. **Enter form details:**
   - Title: e.g., "Customer Feedback Survey"
   - Description: Brief description of the form
   - Purpose: e.g., "Collect customer satisfaction feedback for our product"
3. **Click "✨ Generate with AI"** to auto-generate fields
4. **Customize fields** using the properties panel
5. **Save & Publish** to make the form available

### Manual Form Building

1. Click field types from the **Field Palette** on the left
2. Configure each field in the **Properties Panel** on the right:
   - Change field type
   - Edit label and placeholder
   - Mark as required
   - Add options (for select/radio/checkbox)
   - Use AI to improve questions
3. Drag fields to reorder them
4. Delete unwanted fields with the trash icon

### AI Features

**Generate Full Form:**
- Enter a form purpose and click "Generate with AI"
- Claude will create relevant fields automatically

**Improve Questions:**
- Select a field
- Click "Improve Question" in the properties panel
- AI will suggest better phrasing

**Suggest Field Type:**
- Select a field
- Click "Suggest Field Type"
- AI will recommend the most appropriate field type

### Collecting Responses

1. Publish your form from the form builder
2. Click "Preview" to see the form as users will see it
3. Share the form URL with respondents
4. Responses are automatically saved to MongoDB

### Viewing Analytics

1. From the form list, click "Analytics" on any form
2. View:
   - Total response count
   - Distribution charts for choice fields
   - Statistics for numeric/rating fields
   - Sample text responses

## API Endpoints

### Forms
- `GET /api/forms` - Get all forms
- `GET /api/forms/:id` - Get single form
- `POST /api/forms` - Create new form
- `PUT /api/forms/:id` - Update form
- `DELETE /api/forms/:id` - Delete form
- `POST /api/forms/ai/generate` - Generate fields with AI
- `POST /api/forms/ai/improve-question` - Improve question with AI
- `POST /api/forms/ai/suggest-type` - Suggest field type with AI

### Responses
- `POST /api/responses` - Submit form response
- `GET /api/responses/form/:formId` - Get all responses for a form
- `GET /api/responses/analytics/:formId` - Get analytics for a form
- `DELETE /api/responses/:id` - Delete a response

## Project Structure

```
MERNProj/
├── backend/
│   ├── models/
│   │   ├── Form.js          # Form schema
│   │   └── Response.js      # Response schema
│   ├── routes/
│   │   ├── forms.js         # Form routes
│   │   └── responses.js     # Response routes
│   ├── services/
│   │   └── claudeService.js # Claude API integration
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js     # API client
│   │   ├── components/
│   │   │   ├── FormBuilder.js     # Main form builder
│   │   │   ├── FormList.js        # List all forms
│   │   │   ├── FormPreview.js     # Form submission view
│   │   │   ├── Analytics.js       # Analytics dashboard
│   │   │   ├── FieldPalette.js    # Field type selector
│   │   │   ├── Canvas.js          # Form canvas with DnD
│   │   │   └── PropertiesPanel.js # Field properties editor
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Example Forms

### Example 1: Customer Feedback Survey
**Purpose:** "Collect customer satisfaction feedback for our product"

**AI-Generated Fields:**
- Full Name (text, required)
- Email Address (email, required)
- Product Rating (rating, required)
- Satisfaction Level (radio: Very Satisfied, Satisfied, Neutral, Dissatisfied)
- Features Used (checkbox: Multiple options)
- Additional Comments (textarea)

### Example 2: Event Registration
**Purpose:** "Registration form for tech conference attendees"

**AI-Generated Fields:**
- Full Name (text, required)
- Email (email, required)
- Company (text)
- Job Title (text)
- Attendance Days (checkbox: Day 1, Day 2, Day 3)
- Dietary Restrictions (select)
- T-Shirt Size (radio)
- Special Requirements (textarea)

### Example 3: Job Application
**Purpose:** "Job application form for software developer position"

**AI-Generated Fields:**
- Full Name (text, required)
- Email (email, required)
- Phone Number (text, required)
- Years of Experience (number)
- Skills (checkbox: JavaScript, Python, React, Node.js, etc.)
- Availability Date (date)
- Expected Salary (number)
- Cover Letter (textarea)
- Portfolio URL (text)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify MongoDB is listening on port 27017

### Claude API Errors
- Verify your API key is correct in `.env`
- Check you have API credits available
- Ensure network connectivity to Anthropic API

### Port Already in Use
- Change PORT in backend `.env` file
- Update proxy in frontend `package.json`

### CORS Issues
- Verify backend CORS is properly configured
- Check frontend proxy settings

## Performance Optimization

- Forms and responses are indexed in MongoDB
- API responses are optimized for large datasets
- Analytics calculations are performed on the backend
- Frontend components use React best practices

## Security Considerations

- Input validation on both frontend and backend
- MongoDB injection prevention with Mongoose
- API rate limiting should be implemented for production
- Environment variables for sensitive data
- CORS configured for specific origins in production

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Form templates library
- [ ] Conditional logic (show/hide fields based on answers)
- [ ] File upload field type
- [ ] Email notifications for responses
- [ ] Export responses to CSV/Excel
- [ ] Multi-language support
- [ ] Form themes and styling customization
- [ ] Real-time collaboration
- [ ] Webhook integrations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section
- Review MongoDB and Node.js logs
- Ensure all dependencies are properly installed

## Author

Built with ❤️ using MERN Stack and Claude AI

---

**Happy Form Building! 🚀**
