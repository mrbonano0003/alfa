# Setup Your Production Supabase Database

## The Problem
Your app is pointing to production Supabase at `knbkzhutzagjwuvsvxie.supabase.co`, but that database has **no tables** yet. All the tables need to be created.

## Quick Setup Steps

### Step 1: Open SQL Editor
1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: **mrbonano0003's Project**
3. Click on **SQL Editor** in the left sidebar

### Step 2: Apply the Complete Schema
1. Open the file `APPLY-TO-PRODUCTION.sql` (in your project root)
2. Copy **ALL** the SQL code
3. Paste it into the SQL Editor in Supabase
4. Click **Run** (or press Ctrl+Enter / Cmd+Enter)

### Step 3: Verify Tables Were Created
1. Go to **Database** → **Tables** in the left sidebar
2. You should now see these tables:
   - `characters`
   - `groups`
   - `group_members`
   - `group_relationships`
   - `traits`
   - `media_types`
   - `genres`
   - `subgenres`
   - `wound_types`
   - `relationship_types`
   - `character_relationships`
   - `ai_generation_usage`

### Step 4: Test the App
1. Refresh your web app
2. Try creating a character
3. Try creating a group with existing characters
4. Check Supabase Dashboard → Tables to see your data

## What This SQL File Does

1. **Creates all tables** with proper structure and relationships
2. **Enables Row Level Security (RLS)** to protect your data
3. **Sets up policies** allowing guest users to create/read/update/delete (you can tighten this later)
4. **Adds indexes** for better performance
5. **Inserts initial data** (media types, genres, traits, etc.)

## Troubleshooting

### If you get "table already exists" errors
That's fine! The SQL uses `IF NOT EXISTS` so it won't break if some tables already exist.

### If you want to start fresh
Go to SQL Editor and run:
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;
```
Then apply `APPLY-TO-PRODUCTION.sql` again.

### If characters still don't save
1. Check browser console for errors (F12 → Console tab)
2. Verify your `.env` file has the correct Supabase URL and key
3. Make sure the Supabase anon key matches your production project

## After Setup

Once the database is set up, all these features will work:

✅ **Character Creation** - Comprehensive character builder with all fields
✅ **Character Export/Import** - Download and import characters as JSON
✅ **Group Builder** - Create groups from existing characters
✅ **Relationship Mapping** - Define how characters relate to each other
✅ **AI Backstory Generation** - Generate backstories (requires additional setup)

Your data will be saved to your production Supabase database!
