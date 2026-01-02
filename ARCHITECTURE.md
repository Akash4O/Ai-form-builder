# Application Architecture & Data Flow

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          USER INTERFACE                              │
│                     (React Frontend - Port 3000)                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ Form Builder │  │  Form List   │  │  Analytics   │              │
│  │              │  │              │  │              │              │
│  │ • AI Generate│  │ • View Forms │  │ • Charts     │              │
│  │ • Drag/Drop  │  │ • Edit/Delete│  │ • Statistics │              │
│  │ • Properties │  │ • Publish    │  │ • Reports    │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                  │                  │                       │
│         └──────────────────┴──────────────────┘                       │
│                            │                                          │
│                    ┌───────▼────────┐                                │
│                    │   API Client   │                                │
│                    │    (Axios)     │                                │
│                    └───────┬────────┘                                │
└────────────────────────────┼──────────────────────────────────────────┘
                             │
                             │ HTTP/REST
                             │
┌────────────────────────────▼──────────────────────────────────────────┐
│                      EXPRESS SERVER                                   │
│                   (Node.js - Port 5000)                              │
├───────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                      MIDDLEWARE LAYER                         │    │
│  │  • CORS  • Body Parser  • Error Handler  • Logger           │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                       │
│  ┌──────────────────┐                  ┌──────────────────┐         │
│  │  Forms Routes    │                  │ Responses Routes │         │
│  │                  │                  │                  │         │
│  │ • CRUD Ops       │                  │ • Submit         │         │
│  │ • AI Generate    │                  │ • Analytics      │         │
│  │ • Improve Q      │                  │ • List           │         │
│  │ • Suggest Type   │                  │ • Delete         │         │
│  └────────┬─────────┘                  └────────┬─────────┘         │
│           │                                      │                    │
│           ├──────────────┬───────────────────────┘                    │
│           │              │                                            │
│  ┌────────▼─────┐  ┌────▼──────────┐                                │
│  │ Form Model   │  │ Response Model │                                │
│  │  (Mongoose)  │  │   (Mongoose)   │                                │
│  └────────┬─────┘  └────┬───────────┘                                │
│           │              │                                            │
│  ┌────────▼──────────────▼───────┐     ┌──────────────────┐         │
│  │    Claude Service              │     │  Other Services  │         │
│  │  • AI Field Generation        │     │  (Future)        │         │
│  │  • Question Improvement       │     │                  │         │
│  │  • Type Suggestion            │     │                  │         │
│  └────────┬───────────────────────┘     └──────────────────┘         │
│           │                                                           │
└───────────┼───────────────────────────────────────────────────────────┘
            │
            │ API Call
            │
┌───────────▼──────────┐       ┌──────────────────────────────────┐
│   Claude API         │       │        MongoDB Database          │
│  (Anthropic Cloud)   │       │      (Port 27017 / Atlas)       │
│                      │       │                                  │
│ • Claude 3.5 Sonnet  │       │  ┌─────────────────────────┐    │
│ • GPT-4 Level AI     │       │  │   Forms Collection      │    │
│ • JSON Responses     │       │  │  • _id, title, fields   │    │
└──────────────────────┘       │  └─────────────────────────┘    │
                               │                                  │
                               │  ┌─────────────────────────┐    │
                               │  │  Responses Collection   │    │
                               │  │  • formId, responses    │    │
                               │  └─────────────────────────┘    │
                               └──────────────────────────────────┘
```

---

## Data Flow Diagrams

### 1. Form Creation Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Enter form purpose
     ▼
┌─────────────────┐
│  FormBuilder    │
└────┬────────────┘
     │
     │ 2. Click "Generate with AI"
     ▼
┌──────────────────┐
│  API: POST       │
│  /forms/ai/gen   │
└────┬─────────────┘
     │
     │ 3. Send purpose text
     ▼
┌──────────────────┐
│  Forms Route     │
└────┬─────────────┘
     │
     │ 4. Call Claude Service
     ▼
┌──────────────────┐
│  Claude Service  │
└────┬─────────────┘
     │
     │ 5. API Request
     ▼
┌──────────────────┐
│  Claude API      │
│  (Anthropic)     │
└────┬─────────────┘
     │
     │ 6. AI-generated fields (JSON)
     ▼
┌──────────────────┐
│  Forms Route     │
└────┬─────────────┘
     │
     │ 7. Return fields
     ▼
┌──────────────────┐
│  FormBuilder     │
└────┬─────────────┘
     │
     │ 8. Display fields in canvas
     │ 9. User customizes
     │ 10. Click "Save & Publish"
     ▼
┌──────────────────┐
│  API: POST       │
│  /forms          │
└────┬─────────────┘
     │
     │ 11. Save to database
     ▼
┌──────────────────┐
│  MongoDB         │
│  Forms Collection│
└──────────────────┘
```

### 2. Form Submission Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Opens form URL
     ▼
┌─────────────────┐
│  FormPreview    │
└────┬────────────┘
     │
     │ 2. API: GET /forms/:id
     ▼
┌──────────────────┐
│  MongoDB         │
└────┬─────────────┘
     │
     │ 3. Return form data
     ▼
┌──────────────────┐
│  FormPreview     │
└────┬─────────────┘
     │
     │ 4. Render form fields
     │ 5. User fills form
     │ 6. Click "Submit"
     ▼
┌──────────────────┐
│  Validation      │
│  (Frontend)      │
└────┬─────────────┘
     │
     │ 7. If valid
     ▼
┌──────────────────┐
│  API: POST       │
│  /responses      │
└────┬─────────────┘
     │
     │ 8. Save response
     ▼
┌──────────────────┐
│  MongoDB         │
│  Responses Coll. │
└────┬─────────────┘
     │
     │ 9. Success
     ▼
┌──────────────────┐
│  Success Page    │
└──────────────────┘
```

### 3. Analytics Generation Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Click "Analytics"
     ▼
┌─────────────────┐
│  Analytics Comp │
└────┬────────────┘
     │
     │ 2. API: GET /responses/analytics/:id
     ▼
┌──────────────────┐
│  Responses Route │
└────┬─────────────┘
     │
     │ 3. Fetch form
     ▼
┌──────────────────┐
│  MongoDB         │
│  Forms           │
└────┬─────────────┘
     │
     │ 4. Return form
     │
     ▼
┌──────────────────┐
│  Responses Route │
└────┬─────────────┘
     │
     │ 5. Fetch all responses
     ▼
┌──────────────────┐
│  MongoDB         │
│  Responses       │
└────┬─────────────┘
     │
     │ 6. Return responses
     ▼
┌──────────────────┐
│  Responses Route │
│  • Calculate     │
│  • Aggregate     │
│  • Analyze       │
└────┬─────────────┘
     │
     │ 7. Return analytics data
     ▼
┌──────────────────┐
│  Analytics Comp  │
│  • Render charts │
│  • Show stats    │
└──────────────────┘
```

---

## Component Communication

### Frontend Component Hierarchy

```
App
├── Navigation Bar
└── Routes
    ├── FormList
    │   └── Form Cards
    │       ├── Preview Button → FormPreview
    │       ├── Edit Button → FormBuilder
    │       └── Analytics Button → Analytics
    │
    ├── FormBuilder
    │   ├── FieldPalette (left)
    │   ├── Canvas (center)
    │   │   └── DraggableField[]
    │   └── PropertiesPanel (right)
    │
    ├── FormPreview
    │   └── Form Fields (dynamic)
    │
    └── Analytics
        ├── Overview Stats
        └── Field Analytics[]
            ├── Bar Chart
            ├── Pie Chart
            └── Data Table
```

### State Management Flow

```
FormBuilder Component State:
{
  formData: {
    title: string,
    description: string,
    purpose: string,
    fields: [
      {
        id: string,
        type: string,
        label: string,
        placeholder: string,
        required: boolean,
        options: string[]
      }
    ]
  },
  selectedField: object | null,
  saving: boolean,
  generating: boolean
}

Props Flow:
FormBuilder
  → Canvas (fields, onSelectField, onDeleteField)
      → DraggableField (field, onSelect, onDelete)
  → PropertiesPanel (field, onUpdateField)
```

---

## API Request/Response Format

### Create Form
```
Request:
POST /api/forms
{
  "title": "Customer Survey",
  "description": "Feedback form",
  "purpose": "collect feedback",
  "fields": [...]
}

Response:
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Customer Survey",
  "fields": [...],
  "isPublished": false,
  "createdAt": "2026-01-02T10:00:00.000Z"
}
```

### AI Generate Fields
```
Request:
POST /api/forms/ai/generate
{
  "purpose": "customer satisfaction survey"
}

Response:
{
  "fields": [
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "Enter your name",
      "required": true
    },
    ...
  ]
}
```

### Submit Response
```
Request:
POST /api/responses
{
  "formId": "507f1f77bcf86cd799439011",
  "responses": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "rating": 5
  }
}

Response:
{
  "_id": "507f191e810c19729de860ea",
  "formId": "507f1f77bcf86cd799439011",
  "responses": {...},
  "submittedAt": "2026-01-02T10:30:00.000Z"
}
```

### Get Analytics
```
Request:
GET /api/responses/analytics/507f1f77bcf86cd799439011

Response:
{
  "totalResponses": 42,
  "formTitle": "Customer Survey",
  "fieldAnalytics": [
    {
      "fieldId": "satisfaction",
      "label": "How satisfied are you?",
      "type": "radio",
      "distribution": {
        "Very Satisfied": 20,
        "Satisfied": 15,
        "Neutral": 5,
        "Dissatisfied": 2
      }
    },
    {
      "fieldId": "rating",
      "label": "Overall Rating",
      "type": "rating",
      "stats": {
        "average": 4.2,
        "min": 2,
        "max": 5,
        "count": 42
      }
    }
  ]
}
```

---

## Database Schema

### Forms Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  purpose: String,
  fields: [
    {
      id: String,
      type: String,  // text, email, number, etc.
      label: String,
      placeholder: String,
      required: Boolean,
      options: [String],  // for select, radio, checkbox
      validation: {
        min: Number,
        max: Number,
        pattern: String
      }
    }
  ],
  isPublished: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Responses Collection
```javascript
{
  _id: ObjectId,
  formId: ObjectId,  // Reference to Forms
  responses: Map,    // Flexible key-value pairs
  submittedAt: Date,
  ipAddress: String,
  userAgent: String
}
```

---

## Technology Integration Points

```
┌─────────────────────────────────────────────────────────┐
│                  Integration Layer                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  React ◄──────► Express ◄──────► MongoDB               │
│         HTTP/REST         Mongoose                      │
│                                                          │
│  React DnD ◄──────► HTML5 Backend                       │
│              Drag Events                                │
│                                                          │
│  Recharts ◄──────► Analytics Data                       │
│            JSON Format                                  │
│                                                          │
│  Express ◄──────► Claude API                            │
│         HTTPS/JSON                                      │
│                                                          │
│  Axios ◄──────► Express                                 │
│       HTTP Interceptors                                 │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

This architecture provides a clean separation of concerns, scalable design, and efficient data flow throughout the application.
