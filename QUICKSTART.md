# AI Form Builder - Quick Start Guide

## Installation Steps

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
```bash
# Create .env file from example
copy .env.example .env

# Edit .env and add your Claude API key
```

### 3. Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 4. Start MongoDB
```bash
# Make sure MongoDB is running on localhost:27017
mongod
```

### 5. Start Backend Server
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### 6. Start Frontend (New Terminal)
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

## Testing the Application

### Create Your First Form

1. Navigate to http://localhost:3000
2. Click "Create New Form"
3. Fill in:
   - Title: "Product Feedback Survey"
   - Description: "Help us improve our product"
   - Purpose: "Collect customer feedback on product features and satisfaction"
4. Click "✨ Generate with AI"
5. Review and customize AI-generated fields
6. Click "Save & Publish"

### Submit a Test Response

1. From the form list, click "Preview" on your form
2. Fill out the form
3. Click "Submit"

### View Analytics

1. Click "Analytics" button on your form
2. View charts and statistics

## Example API Test (Optional)

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status":"OK","message":"Server is running"}
```

## Troubleshooting

**Issue:** MongoDB connection error
**Solution:** Make sure MongoDB service is running

**Issue:** Claude API error
**Solution:** Verify your API key in backend/.env file

**Issue:** Port 3000 already in use
**Solution:** The app will prompt to use a different port

## Next Steps

- Explore different field types
- Try AI question improvement
- Create multiple forms
- Test analytics with various response types

Enjoy building forms! 🎉
