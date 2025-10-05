# BrightforgeHub - Character Backstory Generator

AI-powered character backstory generator with comprehensive character creation tools.

## Features

- **Email/Password Authentication** - Manual account creation and login
- **Multi-Step Character Builder** - Create detailed characters with 100+ traits and weaknesses
- **Group Builder** - Create groups of up to 5 characters with relationships
- **AI Backstory Generation** - GPT-4 powered backstory creation
- **Autofill Options** - Quick character generation with manual override capability

## Deploy to Netlify

### Option 1: Quick Deploy (Recommended)

1. **Fork or upload this repository** to GitHub, GitLab, or Bitbucket

2. **Go to Netlify** (https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider and select this repository

3. **Configure Build Settings** (Netlify will auto-detect these):
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Show advanced" and add Environment Variables:

4. **Add Environment Variables** in Netlify:
   ```
   VITE_SUPABASE_URL=https://knbkzhutzagjwuvsvxie.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtuYmt6aHV0emFnand1dnN2eGllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NjY1NjUsImV4cCI6MjA3NTA0MjU2NX0.8EM1NZs4WbxIBEX-zAtUpzlfdRc9u_2IsHT_ZggrHmM
   ```

5. **Configure Custom Domain**:
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter: `brightforgehub.com`
   - Follow DNS configuration instructions

6. **Deploy!** - Click "Deploy site"

### Option 2: Manual Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Supabase Configuration

Your Supabase database is already configured with:
- ✅ Authentication enabled
- ✅ Database tables created with RLS policies
- ✅ 100+ traits and weaknesses populated
- ✅ Comprehensive genre/subgenre system
- ✅ Edge Function deployed for AI generation

The OpenAI API key is already configured in your Supabase Edge Function environment.

## Usage

1. **Register an Account** - Create a new account with email/password
2. **Create Characters** - Use the multi-step builder to create detailed characters
3. **Add to Group** - Build groups of up to 5 characters
4. **Define Relationships** - Connect characters with various relationship types
5. **Generate Backstory** - Use AI to create compelling narratives
6. **Copy/Download** - Save your generated backstories

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: OpenAI GPT-4 via Supabase Edge Functions
- **Icons**: Lucide React

## Local Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Environment Variables

Create a `.env` file with:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Support

For issues or questions, contact your development team.

---

Built with ❤️ for creative writers and storytellers
