# Troubleshooting Guide

Common issues and solutions for the AI Form Builder application.

## Table of Contents
- [Installation Issues](#installation-issues)
- [Backend Issues](#backend-issues)
- [Frontend Issues](#frontend-issues)
- [Database Issues](#database-issues)
- [Claude API Issues](#claude-api-issues)
- [General Issues](#general-issues)

---

## Installation Issues

### Issue: npm install fails

**Symptoms:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
```bash
# Try clearing npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
npm install

# Use legacy peer deps flag
npm install --legacy-peer-deps

# Update npm
npm install -g npm@latest
```

### Issue: Node version incompatibility

**Symptoms:**
```
Error: The engine "node" is incompatible with this module
```

**Solution:**
```bash
# Check your Node version
node --version

# Required: Node 16 or higher
# Install latest LTS from https://nodejs.org/

# Or use nvm (Node Version Manager)
nvm install 18
nvm use 18
```

---

## Backend Issues

### Issue: Server won't start

**Symptoms:**
```
Error: Cannot find module 'express'
```

**Solution:**
```bash
cd backend
npm install
```

### Issue: Port already in use

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

**Windows:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change port in .env
PORT=5001
```

**Mac/Linux:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9

# Or change port
PORT=5001
```

### Issue: Environment variables not loading

**Symptoms:**
```
ANTHROPIC_API_KEY is undefined
```

**Solution:**
```bash
# Make sure .env file exists
cd backend
ls -la

# If not, create from example
copy .env.example .env   # Windows
cp .env.example .env     # Mac/Linux

# Edit .env with actual values
# Make sure no spaces around = sign
MONGODB_URI=mongodb://localhost:27017/ai-form-builder
ANTHROPIC_API_KEY=sk-ant-xxxxx
```

### Issue: CORS errors in browser console

**Symptoms:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

Edit `backend/server.js`:
```javascript
const cors = require('cors');

// Allow your frontend URL
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
```

---

## Frontend Issues

### Issue: Cannot connect to backend

**Symptoms:**
```
Network Error
or
Error: Request failed with status code 404
```

**Solutions:**

1. **Check backend is running:**
```bash
curl http://localhost:5000/api/health
```

2. **Check proxy in package.json:**
```json
{
  "proxy": "http://localhost:5000"
}
```

3. **Check API base URL:**
Edit `frontend/src/api/index.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Issue: React app won't start

**Symptoms:**
```
Error: Something is already running on port 3000
```

**Solution:**

**Windows:**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

Or use a different port:
```bash
PORT=3001 npm start
```

### Issue: Blank page after npm start

**Solutions:**

1. **Check browser console for errors**
   - Press F12 in browser
   - Look for error messages

2. **Clear browser cache**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

3. **Delete build folder**
```bash
rm -rf build
npm start
```

### Issue: Drag and drop not working

**Symptoms:**
Fields can't be dragged or reordered

**Solution:**

Check that react-dnd packages are installed:
```bash
cd frontend
npm install react-dnd react-dnd-html5-backend
```

---

## Database Issues

### Issue: MongoDB connection refused

**Symptoms:**
```
MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

1. **Start MongoDB:**

**Windows:**
```powershell
# If installed as service
net start MongoDB

# Or manually
mongod --dbpath="C:\data\db"
```

**Mac:**
```bash
brew services start mongodb-community
# Or
mongod --config /usr/local/etc/mongod.conf
```

**Linux:**
```bash
sudo systemctl start mongod
# Or
sudo service mongod start
```

2. **Check MongoDB is running:**
```bash
mongo --version
mongosh  # Connect to MongoDB shell
```

### Issue: Authentication failed

**Symptoms:**
```
MongoError: Authentication failed
```

**Solution:**

Check connection string in `.env`:
```env
# For local MongoDB (no auth)
MONGODB_URI=mongodb://localhost:27017/ai-form-builder

# For MongoDB with auth
MONGODB_URI=mongodb://username:password@localhost:27017/ai-form-builder

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ai-form-builder
```

### Issue: Database not created

**Solution:**

MongoDB creates database on first write operation. Just use the app:
1. Create a form
2. Database will be created automatically
3. Verify in MongoDB shell:
```bash
mongosh
show dbs
use ai-form-builder
show collections
```

---

## Claude API Issues

### Issue: Claude API key not working

**Symptoms:**
```
Error: Invalid API key
or
401 Unauthorized
```

**Solutions:**

1. **Verify API key:**
   - Log in to https://console.anthropic.com/
   - Check API Keys section
   - Generate new key if needed

2. **Check .env file:**
```env
# Make sure key starts with sk-ant-
ANTHROPIC_API_KEY=sk-ant-api03-xxxxx
```

3. **Restart backend:**
```bash
# Stop server (Ctrl+C)
# Start again
npm run dev
```

### Issue: Rate limit exceeded

**Symptoms:**
```
Error: Rate limit exceeded
or
429 Too Many Requests
```

**Solution:**

1. **Wait before retrying** (usually 1 minute)
2. **Check your API quota** at console.anthropic.com
3. **Implement rate limiting** in code:

```javascript
// In backend/routes/forms.js
const rateLimit = require('express-rate-limit');

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5 // 5 requests per minute
});

router.post('/ai/generate', aiLimiter, async (req, res) => {
  // ... existing code
});
```

### Issue: AI generation taking too long

**Symptoms:**
Request times out or takes more than 30 seconds

**Solutions:**

1. **Check internet connection**
2. **Simplify the purpose text** (shorter descriptions)
3. **Check Claude API status**: https://status.anthropic.com/

---

## General Issues

### Issue: Forms not saving

**Symptoms:**
Form created but not visible in list

**Solutions:**

1. **Check browser console** for errors
2. **Check backend logs** for database errors
3. **Verify MongoDB is running**
4. **Test API directly:**
```bash
curl -X GET http://localhost:5000/api/forms
```

### Issue: Analytics not loading

**Symptoms:**
Blank analytics page or loading spinner forever

**Solutions:**

1. **Submit at least one response** to the form
2. **Check browser console** for errors
3. **Verify form has responses:**
```bash
curl http://localhost:5000/api/responses/form/<FORM_ID>
```

### Issue: Styles not loading

**Symptoms:**
Unstyled page, broken layout

**Solutions:**

1. **Clear browser cache**
2. **Check CSS files exist:**
```bash
ls frontend/src/*.css
```

3. **Verify imports in components**:
```javascript
import './App.css';
```

### Issue: Build fails for production

**Symptoms:**
```
npm run build
// Fails with errors
```

**Solutions:**

1. **Check for TypeScript errors** (if any .ts files)
2. **Fix ESLint warnings:**
```bash
npm run build -- --no-lint
```

3. **Clear cache and rebuild:**
```bash
rm -rf node_modules build
npm install
npm run build
```

---

## Debug Mode

### Enable Debug Logging

**Backend:**

Add to `backend/server.js`:
```javascript
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });
}
```

**Frontend:**

Add to `frontend/src/api/index.js`:
```javascript
api.interceptors.request.use(request => {
  console.log('Request:', request);
  return request;
});

api.interceptors.response.use(response => {
  console.log('Response:', response);
  return response;
});
```

---

## Getting Help

### Before Asking for Help

1. Check error messages carefully
2. Review relevant documentation
3. Search this troubleshooting guide
4. Check browser console (F12)
5. Check backend terminal logs

### Provide This Information

When asking for help, include:
- Operating system and version
- Node.js version (`node --version`)
- npm version (`npm --version`)
- MongoDB version
- Error message (full text)
- Steps to reproduce
- What you've already tried

### Useful Commands for Debugging

```bash
# Check versions
node --version
npm --version
mongod --version

# Check running processes
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :5000
lsof -i :3000

# View logs
# Backend
cd backend
npm run dev   # Watch for errors

# Frontend
cd frontend
npm start     # Watch for errors

# MongoDB logs
# Windows
C:\Program Files\MongoDB\Server\5.0\log\mongod.log

# Mac
/usr/local/var/log/mongodb/mongo.log

# Linux
/var/log/mongodb/mongod.log

# Test connectivity
curl http://localhost:5000/api/health
curl http://localhost:3000
```

---

## Reset Everything

If all else fails, complete reset:

```bash
# Stop all services
# Ctrl+C in all terminals

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
# Edit .env with correct values
npm run dev

# Frontend (new terminal)
cd frontend
rm -rf node_modules package-lock.json build
npm install
npm start

# MongoDB
# Restart MongoDB service
# Or drop and recreate database
mongosh
use ai-form-builder
db.dropDatabase()
```

---

**Still having issues?** Double-check your setup matches the README.md instructions exactly. Most issues come from skipped steps or incorrect configuration.

Good luck! 🍀
