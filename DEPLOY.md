# Quick Deployment Guide for BrightforgeHub

## INSTANT NETLIFY DEPLOY

###  Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit - BrightforgeHub"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/brightforgehub.git
git push -u origin main
```

### Step 2: Deploy to Netlify

1. Go to https://app.netlify.com/
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and select your repository
4. **Build settings** (should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Add environment variable" and add:
   ```
   VITE_SUPABASE_URL = https://knbkzhutzagjwuvsvxie.supabase.co
   VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtuYmt6aHV0emFnand1dnN2eGllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NjY1NjUsImV4cCI6MjA3NTA0MjU2NX0.8EM1NZs4WbxIBEX-zAtUpzlfdRc9u_2IsHT_ZggrHmM
   ```
6. Click "Deploy site"

### ⚡ Step 3: Add Custom Domain

1. After deployment, go to "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter: `bright forgehub.com` or `www.brightforgehub.com`
4. Follow the DNS configuration instructions from your domain registrar

## ✅ What's Already Configured

- Supabase database with all tables
- 100+ character traits
- 100+ character weaknesses  
- Comprehensive genre system
- Authentication system
- OpenAI Edge Function (API key already configured)
- Row Level Security policies

## 🎯 Ready to Use

Once deployed, users can:
1. Register with email/password
2. Create detailed characters
3. Build character groups (up to 5)
4. Define relationships
5. Generate AI-powered backstories

---

**Your application is 100% ready for production deployment!**
