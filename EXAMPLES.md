# Example Forms for Testing

This file contains example form configurations you can use to test the application.

## Example 1: Customer Satisfaction Survey

**Form Details:**
- **Title:** Customer Satisfaction Survey
- **Description:** Help us understand your experience with our product
- **Purpose:** Collect customer feedback on product satisfaction and usage

**Sample Fields (AI-Generated):**

```json
{
  "title": "Customer Satisfaction Survey",
  "description": "Help us understand your experience with our product",
  "purpose": "Collect customer feedback on product satisfaction and usage",
  "fields": [
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "Enter your full name",
      "required": true
    },
    {
      "id": "email",
      "type": "email",
      "label": "Email Address",
      "placeholder": "your.email@example.com",
      "required": true
    },
    {
      "id": "productRating",
      "type": "rating",
      "label": "How would you rate our product overall?",
      "required": true
    },
    {
      "id": "satisfactionLevel",
      "type": "radio",
      "label": "How satisfied are you with our service?",
      "required": true,
      "options": [
        "Very Satisfied",
        "Satisfied",
        "Neutral",
        "Dissatisfied",
        "Very Dissatisfied"
      ]
    },
    {
      "id": "featuresUsed",
      "type": "checkbox",
      "label": "Which features do you use regularly?",
      "options": [
        "Dashboard",
        "Reports",
        "Analytics",
        "Integration",
        "Mobile App",
        "API Access"
      ]
    },
    {
      "id": "recommendationScore",
      "type": "number",
      "label": "On a scale of 0-10, how likely are you to recommend us?",
      "placeholder": "0-10",
      "required": true
    },
    {
      "id": "feedback",
      "type": "textarea",
      "label": "Additional comments or suggestions",
      "placeholder": "Share your thoughts..."
    }
  ]
}
```

## Example 2: Event Registration Form

**Form Details:**
- **Title:** Tech Conference 2026 Registration
- **Description:** Register for the annual tech conference
- **Purpose:** Event registration form for conference attendees

**Sample Fields:**

```json
{
  "title": "Tech Conference 2026 Registration",
  "description": "Register for the annual tech conference",
  "purpose": "Event registration form for conference attendees",
  "fields": [
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "First and Last Name",
      "required": true
    },
    {
      "id": "email",
      "type": "email",
      "label": "Email Address",
      "placeholder": "your.email@company.com",
      "required": true
    },
    {
      "id": "company",
      "type": "text",
      "label": "Company Name",
      "placeholder": "Your company"
    },
    {
      "id": "jobTitle",
      "type": "text",
      "label": "Job Title",
      "placeholder": "Your role"
    },
    {
      "id": "attendanceDays",
      "type": "checkbox",
      "label": "Which days will you attend?",
      "required": true,
      "options": [
        "Day 1 - January 15",
        "Day 2 - January 16",
        "Day 3 - January 17"
      ]
    },
    {
      "id": "workshopInterest",
      "type": "select",
      "label": "Workshop Preference",
      "required": true,
      "options": [
        "AI & Machine Learning",
        "Cloud Architecture",
        "DevOps Best Practices",
        "Web Development",
        "Mobile Development",
        "Cybersecurity"
      ]
    },
    {
      "id": "dietaryRestrictions",
      "type": "select",
      "label": "Dietary Restrictions",
      "options": [
        "None",
        "Vegetarian",
        "Vegan",
        "Gluten-Free",
        "Halal",
        "Kosher",
        "Other"
      ]
    },
    {
      "id": "tshirtSize",
      "type": "radio",
      "label": "T-Shirt Size",
      "options": ["XS", "S", "M", "L", "XL", "XXL"]
    },
    {
      "id": "specialRequirements",
      "type": "textarea",
      "label": "Special Requirements or Accessibility Needs",
      "placeholder": "Let us know if you need any accommodations..."
    }
  ]
}
```

## Example 3: Job Application Form

**Form Details:**
- **Title:** Software Developer Position
- **Description:** Apply for the Software Developer role
- **Purpose:** Job application form for software developer candidates

**Sample Fields:**

```json
{
  "title": "Software Developer Position",
  "description": "Apply for the Software Developer role",
  "purpose": "Job application form for software developer candidates",
  "fields": [
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "First and Last Name",
      "required": true
    },
    {
      "id": "email",
      "type": "email",
      "label": "Email Address",
      "required": true
    },
    {
      "id": "phone",
      "type": "text",
      "label": "Phone Number",
      "placeholder": "+1 (555) 123-4567",
      "required": true
    },
    {
      "id": "linkedIn",
      "type": "text",
      "label": "LinkedIn Profile",
      "placeholder": "https://linkedin.com/in/yourprofile"
    },
    {
      "id": "yearsExperience",
      "type": "number",
      "label": "Years of Professional Experience",
      "required": true
    },
    {
      "id": "skills",
      "type": "checkbox",
      "label": "Technical Skills (Select all that apply)",
      "required": true,
      "options": [
        "JavaScript",
        "TypeScript",
        "Python",
        "Java",
        "React",
        "Node.js",
        "MongoDB",
        "PostgreSQL",
        "AWS",
        "Docker",
        "Kubernetes"
      ]
    },
    {
      "id": "experienceLevel",
      "type": "radio",
      "label": "Experience Level",
      "required": true,
      "options": [
        "Junior (0-2 years)",
        "Mid-level (3-5 years)",
        "Senior (6-10 years)",
        "Lead/Architect (10+ years)"
      ]
    },
    {
      "id": "availabilityDate",
      "type": "date",
      "label": "Earliest Start Date",
      "required": true
    },
    {
      "id": "expectedSalary",
      "type": "number",
      "label": "Expected Salary (USD)",
      "placeholder": "Annual salary expectation"
    },
    {
      "id": "portfolio",
      "type": "text",
      "label": "Portfolio/GitHub URL",
      "placeholder": "https://github.com/yourusername"
    },
    {
      "id": "coverLetter",
      "type": "textarea",
      "label": "Cover Letter",
      "placeholder": "Tell us why you're interested in this position...",
      "required": true
    }
  ]
}
```

## Example 4: Contact Form

**Purpose:** "Simple contact form for website visitors"

```json
{
  "title": "Contact Us",
  "description": "Get in touch with our team",
  "purpose": "Simple contact form for website visitors",
  "fields": [
    {
      "id": "name",
      "type": "text",
      "label": "Your Name",
      "required": true
    },
    {
      "id": "email",
      "type": "email",
      "label": "Email Address",
      "required": true
    },
    {
      "id": "subject",
      "type": "select",
      "label": "Subject",
      "required": true,
      "options": [
        "General Inquiry",
        "Technical Support",
        "Sales",
        "Partnership",
        "Other"
      ]
    },
    {
      "id": "message",
      "type": "textarea",
      "label": "Message",
      "placeholder": "How can we help you?",
      "required": true
    }
  ]
}
```

## How to Use These Examples

### Method 1: Using AI Generation
1. Create a new form
2. Enter the "Purpose" from any example above
3. Click "Generate with AI"
4. Claude will create similar fields automatically

### Method 2: Manual Creation
1. Create a new form
2. Add fields one by one from the Field Palette
3. Configure each field according to the JSON examples
4. Adjust labels, placeholders, and options as needed

## Testing Tips

1. **Test Different Field Types:** Use various examples to test all field types
2. **Submit Sample Responses:** Fill out forms with different data patterns
3. **View Analytics:** Check how different field types display in analytics
4. **AI Features:** Try improving questions and suggesting field types
5. **Validation:** Test required fields and form validation

## Sample Test Data for Responses

### Customer Survey Response:
- Name: John Doe
- Email: john.doe@email.com
- Rating: 5 stars
- Satisfaction: Very Satisfied
- Features: Dashboard, Analytics, Mobile App
- Recommendation: 9
- Feedback: "Great product, very intuitive!"

### Event Registration Response:
- Name: Jane Smith
- Email: jane.smith@company.com
- Company: Tech Solutions Inc
- Job Title: Senior Developer
- Days: All three days
- Workshop: AI & Machine Learning
- Dietary: Vegetarian
- T-Shirt: M
- Requirements: "None"

### Job Application Response:
- Name: Alex Johnson
- Email: alex.johnson@email.com
- Phone: +1 (555) 123-4567
- Experience: 5 years
- Skills: JavaScript, React, Node.js, MongoDB
- Level: Mid-level
- Start Date: 2026-02-01
- Salary: 90000
- Portfolio: https://github.com/alexjohnson

Happy Testing! 🚀
