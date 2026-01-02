# Groq API Setup Guide

## What Changed

The application now uses **Groq API** instead of Claude API for AI-powered features.

### Key Changes:
- ✅ Switched from Anthropic SDK to Groq SDK
- ✅ Using **Llama 3.3 70B** model (fast and powerful)
- ✅ Updated environment variables
- ✅ All AI features work the same way

---

## Getting Your Groq API Key

1. **Visit Groq Console**: https://console.groq.com/

2. **Sign up or Log in**

3. **Generate API Key**:
   - Go to "API Keys" section
   - Click "Create API Key"
   - Give it a name (e.g., "AI Form Builder")
   - Copy the key (starts with `gsk_`)

4. **Save it securely** - you won't see it again!

---

## Setup Instructions

### 1. Update Environment File

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-connection-string
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
```

⚠️ **Important**: Replace `gsk_your_actual_groq_api_key_here` with your real Groq API key!

### 2. Dependencies Already Installed

The Groq SDK is already installed. If you need to reinstall:

```bash
cd backend
npm install
```

### 3. Restart Backend

```bash
cd backend
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB connected successfully
```

---

## Testing Groq Integration

### 1. Create a Form with AI

1. Open http://localhost:3000
2. Click "Create New Form"
3. Enter:
   - Title: "Test Survey"
   - Purpose: "Customer satisfaction survey"
4. Click "✨ Generate with AI"
5. Wait 2-3 seconds
6. AI generates fields!

### 2. Test AI Features

**Improve Question:**
- Select a field
- Click "Improve Question" in properties panel
- See improved text instantly

**Suggest Field Type:**
- Select a field
- Click "Suggest Field Type"
- AI suggests appropriate type

---

## Groq vs Claude

### Why Groq?

✅ **Faster**: Up to 10x faster inference  
✅ **Free Tier**: Generous free API calls  
✅ **Open Models**: Uses Llama 3.3 70B  
✅ **Same Quality**: Excellent AI responses  
✅ **Easy Integration**: Simple API  

### Model Used

**Llama 3.3 70B Versatile**
- Excellent instruction following
- Fast response times (<1 second)
- Great for form generation
- JSON output support

---

## API Rate Limits (Free Tier)

- **30 requests per minute**
- **6,000 tokens per minute**
- More than enough for form building!

For higher limits, check: https://console.groq.com/settings/limits

---

## Troubleshooting

### Issue: "API Key not found"

**Solution:**
```bash
# Check .env file exists
cd backend
cat .env  # Mac/Linux
type .env  # Windows

# Make sure GROQ_API_KEY is set correctly
GROQ_API_KEY=gsk_your_key_here
```

### Issue: "Rate limit exceeded"

**Solution:**
- Wait 60 seconds
- Free tier: 30 requests/minute
- Upgrade at console.groq.com if needed

### Issue: "Model not found"

**Solution:**
The code uses `llama-3.3-70b-versatile` which is available on all accounts.

### Issue: API errors in logs

**Solution:**
```bash
# Check logs
cd backend
npm run dev

# Look for "Groq API Error" messages
# Verify API key is correct
# Check network connection
```

---

## Example API Response Time

```
Form Generation: ~2-3 seconds
Question Improvement: ~1 second  
Field Type Suggestion: <1 second
```

Much faster than Claude! ⚡

---

## Features Still Work

All AI features work exactly the same:

✅ Generate entire forms from descriptions  
✅ Improve question phrasing  
✅ Suggest appropriate field types  
✅ Same quality responses  
✅ Faster performance  

---

## Cost Comparison

| Provider | Free Tier | Speed | Quality |
|----------|-----------|-------|---------|
| **Groq** | 30 req/min | ⚡⚡⚡ | ⭐⭐⭐⭐⭐ |
| Claude | Limited | ⚡⚡ | ⭐⭐⭐⭐⭐ |

---

## Additional Resources

- **Groq Documentation**: https://console.groq.com/docs
- **API Reference**: https://console.groq.com/docs/api-reference
- **Models**: https://console.groq.com/docs/models
- **Rate Limits**: https://console.groq.com/settings/limits

---

## Quick Reference

```bash
# Start backend
cd backend
npm run dev

# Environment variable
GROQ_API_KEY=gsk_your_key_here

# Model being used
llama-3.3-70b-versatile

# Test endpoint
http://localhost:5000/api/health
```

---

**You're all set with Groq! Enjoy faster AI-powered form building! 🚀⚡**
