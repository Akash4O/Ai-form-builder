# Deployment Guide

This guide covers deploying the AI Form Builder to various cloud platforms.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [MongoDB Atlas Setup](#mongodb-atlas-setup)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Environment Variables](#environment-variables)

---

## Prerequisites

- Git repository with your code
- Claude API key from Anthropic
- Account on chosen deployment platform
- MongoDB Atlas account (free tier available)

---

## MongoDB Atlas Setup

### 1. Create Account
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (free M0 tier)

### 2. Configure Database
1. Choose cloud provider and region
2. Create cluster (takes 1-3 minutes)
3. Create database user:
   - Username: `formbuilder`
   - Password: Generate strong password
   - Save credentials securely

### 3. Network Access
1. Go to Network Access tab
2. Add IP Address
3. Choose "Allow Access from Anywhere" (0.0.0.0/0) for testing
4. For production: Add specific IPs

### 4. Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your database password
5. Replace `<dbname>` with `ai-form-builder`

Example: `mongodb+srv://formbuilder:<password>@cluster0.xxxxx.mongodb.net/ai-form-builder?retryWrites=true&w=majority`

---

## Backend Deployment

### Option 1: Heroku

#### Step 1: Install Heroku CLI
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use npm
npm install -g heroku
```

#### Step 2: Login and Create App
```bash
heroku login
cd backend
heroku create your-app-name-backend
```

#### Step 3: Set Environment Variables
```bash
heroku config:set MONGODB_URI="your_mongodb_atlas_connection_string"
heroku config:set ANTHROPIC_API_KEY="your_claude_api_key"
heroku config:set NODE_ENV=production
```

#### Step 4: Deploy
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

#### Step 5: Verify
```bash
heroku logs --tail
heroku open
```

---

### Option 2: Railway

#### Step 1: Setup
1. Visit [Railway.app](https://railway.app/)
2. Sign up with GitHub
3. Click "New Project"
4. Choose "Deploy from GitHub repo"

#### Step 2: Configure
1. Select your repository
2. Choose backend directory
3. Add environment variables:
   - `MONGODB_URI`
   - `ANTHROPIC_API_KEY`
   - `PORT` (Railway sets this automatically)

#### Step 3: Deploy
- Railway automatically deploys on git push
- Get your backend URL from Railway dashboard

---

### Option 3: Render

#### Step 1: Create Web Service
1. Visit [Render.com](https://render.com/)
2. Sign up and connect GitHub
3. Create New → Web Service
4. Select your repository

#### Step 2: Configure
- **Build Command**: `cd backend && npm install`
- **Start Command**: `cd backend && npm start`
- **Environment**: Node

#### Step 3: Environment Variables
Add in Render dashboard:
```
MONGODB_URI=your_mongodb_connection_string
ANTHROPIC_API_KEY=your_claude_api_key
PORT=5000
```

#### Step 4: Deploy
- Render auto-deploys on push to main branch

---

## Frontend Deployment

### Option 1: Vercel (Recommended for React)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Deploy
```bash
cd frontend
vercel
```

#### Step 3: Configure
1. Set build command: `npm run build`
2. Set output directory: `build`
3. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend-url.com`

#### Step 4: Update API URL
Create `frontend/.env.production`:
```env
REACT_APP_API_URL=https://your-backend-url.com
```

Update `frontend/src/api/index.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
```

---

### Option 2: Netlify

#### Step 1: Build Settings
1. Visit [Netlify.com](https://netlify.com)
2. Connect GitHub repository
3. Set build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/build`

#### Step 2: Environment Variables
Add in Netlify dashboard:
```
REACT_APP_API_URL=https://your-backend-url.com
```

#### Step 3: Deploy
- Automatic deployment on git push

---

### Option 3: GitHub Pages

#### Step 1: Update package.json
Add to `frontend/package.json`:
```json
{
  "homepage": "https://yourusername.github.io/ai-form-builder",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

#### Step 2: Install gh-pages
```bash
cd frontend
npm install --save-dev gh-pages
```

#### Step 3: Deploy
```bash
npm run deploy
```

---

## Environment Variables

### Backend (.env)
```env
# Required
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-form-builder
ANTHROPIC_API_KEY=sk-ant-xxxxx

# Optional
PORT=5000
NODE_ENV=production
```

### Frontend (.env.production)
```env
REACT_APP_API_URL=https://your-backend-url.com
```

---

## Post-Deployment Configuration

### 1. Update CORS
In `backend/server.js`, update CORS settings:
```javascript
app.use(cors({
  origin: [
    'https://your-frontend-url.com',
    'http://localhost:3000' // for local development
  ],
  credentials: true
}));
```

### 2. Test API Connection
```bash
curl https://your-backend-url.com/api/health
```

Expected response:
```json
{"status":"OK","message":"Server is running"}
```

### 3. Test Frontend
1. Visit your frontend URL
2. Try creating a form
3. Test AI generation
4. Submit a response
5. View analytics

---

## Troubleshooting

### Backend Issues

**Problem**: MongoDB connection error
**Solution**: 
- Verify connection string
- Check network access settings in Atlas
- Ensure password is URL-encoded

**Problem**: Claude API errors
**Solution**:
- Verify API key is correct
- Check API credits/quota
- Review error logs

### Frontend Issues

**Problem**: Can't connect to backend
**Solution**:
- Verify CORS settings
- Check API URL in environment variables
- Ensure backend is running

**Problem**: Build fails
**Solution**:
- Run `npm install` to ensure all dependencies
- Check Node version compatibility
- Review build logs

---

## Performance Optimization

### Backend
1. Enable compression:
```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

2. Add rate limiting:
```bash
npm install express-rate-limit
```

### Frontend
1. Code splitting already enabled with React
2. Use production build: `npm run build`
3. Enable CDN caching

---

## Monitoring

### Backend Monitoring
- Use platform logs (Heroku logs, Railway logs)
- Set up alerts for errors
- Monitor API response times

### Frontend Monitoring
- Use browser console for errors
- Set up error tracking (Sentry)
- Monitor bundle size

---

## Security Checklist

- [ ] Environment variables not in code
- [ ] MongoDB network access restricted
- [ ] CORS properly configured
- [ ] API rate limiting enabled
- [ ] HTTPS enabled (automatic on most platforms)
- [ ] Dependencies up to date
- [ ] Strong database passwords

---

## Scaling Considerations

### When to Scale
- More than 1000 forms
- More than 10,000 responses/day
- Multiple concurrent users

### How to Scale
1. **Database**: Upgrade MongoDB Atlas tier
2. **Backend**: Enable auto-scaling on platform
3. **Frontend**: Use CDN (Cloudflare, AWS CloudFront)
4. **Caching**: Add Redis for frequently accessed data

---

## Cost Estimates (Monthly)

### Free Tier Setup
- MongoDB Atlas: Free (M0)
- Backend: Free (Render/Railway free tier)
- Frontend: Free (Vercel/Netlify)
- **Total: $0/month** (with usage limits)

### Production Setup
- MongoDB Atlas: $0-$57 (M2-M10)
- Backend: $7-$25 (Render/Heroku)
- Frontend: $0-$20 (Vercel Pro)
- Claude API: Pay-per-use (~$0.01-$0.10 per form generation)
- **Total: ~$10-$100/month** depending on usage

---

## Backup Strategy

### Database Backups
1. MongoDB Atlas automatic backups (included)
2. Manual export: `mongodump`
3. Scheduled backups via Atlas

### Code Backups
1. GitHub repository (version controlled)
2. Regular commits
3. Tag releases

---

## Support

For deployment issues:
1. Check platform documentation
2. Review application logs
3. Test locally first
4. Verify environment variables

Happy Deploying! 🚀
