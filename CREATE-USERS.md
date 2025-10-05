# Creating the 5 User Accounts

## Users to Create
1. **papas** - Regular user
2. **kristi** - Regular user
3. **khloe** - Regular user
4. **angel** - Regular user
5. **carlos** - Admin user (unlimited access)

## Password
All users share the same password: `Skull12`

## How to Create Users

### Option 1: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Users
3. Click "Add user" and create each user with:
   - Email: `[username]@brightforge.local` (e.g., `papas@brightforge.local`)
   - Password: `Skull12`
   - Confirm password: `Skull12`

### Option 2: Using SQL (Recommended)
Run this SQL in the Supabase SQL Editor:

```sql
-- Insert auth users (replace YOUR-PROJECT-ID with actual project ID from Supabase)
-- Note: Supabase handles password hashing automatically through their API
-- You'll need to create these through the Supabase Dashboard or API

-- After creating auth users, insert into public.users table:
INSERT INTO public.users (id, first_name, last_name, username, is_admin, subscription_status)
SELECT
  au.id,
  CASE
    WHEN au.email = 'papas@brightforge.local' THEN 'Papas'
    WHEN au.email = 'kristi@brightforge.local' THEN 'Kristi'
    WHEN au.email = 'khloe@brightforge.local' THEN 'Khloe'
    WHEN au.email = 'angel@brightforge.local' THEN 'Angel'
    WHEN au.email = 'carlos@brightforge.local' THEN 'Carlos'
  END,
  'User',
  CASE
    WHEN au.email = 'papas@brightforge.local' THEN 'papas'
    WHEN au.email = 'kristi@brightforge.local' THEN 'kristi'
    WHEN au.email = 'khloe@brightforge.local' THEN 'khloe'
    WHEN au.email = 'angel@brightforge.local' THEN 'angel'
    WHEN au.email = 'carlos@brightforge.local' THEN 'carlos'
  END,
  CASE
    WHEN au.email = 'carlos@brightforge.local' THEN true
    ELSE false
  END,
  'active'
FROM auth.users au
WHERE au.email IN (
  'papas@brightforge.local',
  'kristi@brightforge.local',
  'khloe@brightforge.local',
  'angel@brightforge.local',
  'carlos@brightforge.local'
)
ON CONFLICT (id) DO NOTHING;
```

## Carlos Admin Features
Carlos has:
- Unlimited character creation
- Unlimited backstory generation
- Unlimited group creation
- Ability to set custom limits for other users through the Admin Panel

## Other Users Default Limits
- 10 characters
- 10 backstories
- 3 groups

Carlos can adjust these limits for individual users through the Admin Panel.
