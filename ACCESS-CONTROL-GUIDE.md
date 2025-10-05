# BrightforgeHub - Access Control & Token System

## Complete Access Control System

Your application now has a **full invite-code based access control system** with usage limits!

---

## Features

### 1. Invite Code System
- Users **MUST** have an invite code to sign up
- Each code has configurable limits:
  - Max uses (how many people can use it)
  - Character limit per user
  - Backstory limit per user
  - Group limit per user
  - Expiration date
- Codes can be activated/deactivated anytime

### 2. Default Invite Codes

Your database has 4 pre-created codes:

| Code | Max Uses | Characters | Backstories | Groups | Expires |
|------|----------|------------|-------------|---------|---------|
| `FOUNDER-2025` | 100 | 50 | 50 | 10 | 1 year |
| `BETA-ACCESS` | 50 | 25 | 25 | 5 | 6 months |
| `TRIAL-USER` | 1000 | 5 | 5 | 2 | 3 months |
| `FREE-STARTER` | 10000 | 3 | 3 | 1 | 1 year |

### 3. Admin Panel

Click the **"Admin"** button in the navigation to access the admin panel where you can:

- View all invite codes
- See usage statistics (X / Y uses)
- Create new invite codes with custom limits
- Activate/deactivate codes
- See expiration status

### 4. Usage Tracking

On the dashboard, users see their current usage:
- Characters: X / Y remaining
- Backstories: X / Y remaining
- Groups: X / Y remaining

Beautiful color-coded cards show limits in real-time.

---

## How It Works

### Sign Up Flow

1. User visits signup page
2. Enters:
   - First Name
   - Last Name
   - **Invite Code** (REQUIRED)
   - Email
   - Password
3. System validates invite code:
   - Is it active?
   - Has it expired?
   - Are there remaining uses?
4. If valid:
   - Creates auth user
   - Creates user record with access key
   - Increments code usage count
   - User gets access with specified limits

### Usage Enforcement

The system tracks usage in the `users` table:
- `characters_used`
- `backstories_used`
- `groups_used`

Each time a user creates something, you increment the counter.

---

## Database Structure

### Tables

**`access_keys`** (Invite Codes)
- `key_value` - The actual code (e.g., "FOUNDER-2025")
- `max_uses` - Maximum number of people who can use it
- `current_uses` - How many have used it so far
- `character_limit` - Characters per user
- `backstory_limit` - Backstories per user
- `group_limit` - Groups per user
- `expires_at` - Expiration date
- `is_active` - Can be toggled on/off

**`users`** (Your Users)
- `id` - Links to auth.users
- `first_name`, `last_name`
- `access_key_id` - Which invite code they used
- `characters_used` - Current character count
- `backstories_used` - Current backstory count
- `groups_used` - Current group count
- `subscription_status` - For future payment integration

### Functions

**`validate_invite_code(p_code text)`**
- Checks if code is valid
- Returns limits and key_id
- Increments usage count

**`check_limit(p_user_id uuid, p_type text)`**
- Checks if user can create more
- Returns allowed, used, limit, remaining

---

## Future: Payment Integration

The system is **ready for Stripe integration**:

1. **Free Tier** - Use invite codes (current system)
2. **Paid Tier** - Stripe subscription:
   - Monthly membership
   - Higher limits or unlimited
   - Update `subscription_status` to 'paid'
   - Set higher limits

### Payment Flow (Future)

```
User signs up with FREE-STARTER
  ↓
Gets 3 characters, 3 backstories, 1 group
  ↓
Hits limit → "Upgrade to Pro" button
  ↓
Stripe checkout
  ↓
Webhook updates subscription_status = 'paid'
  ↓
Increase limits or make unlimited
```

---

## Managing Access

### Create New Invite Code

1. Click **"Admin"** button
2. Click **"Create New Code"**
3. Fill in:
   - Code name (e.g., `PREMIUM-2025`)
   - Max uses
   - Character limit
   - Backstory limit
   - Group limit
   - Expires in X days
4. Click **"Create Code"**

### Give Out Codes

Share codes with:
- Beta testers → `BETA-ACCESS`
- Founders → `FOUNDER-2025`
- Free trials → `TRIAL-USER`
- General users → `FREE-STARTER`

Or create custom codes for:
- Influencers
- Partners
- Promo campaigns
- Special events

### Deactivate Codes

If a code is being abused or you want to stop new signups:
1. Open Admin Panel
2. Find the code
3. Click **"Deactivate"**
- Existing users keep their access
- New users can't use the code

---

## Security

- ✅ Row Level Security (RLS) enabled on all tables
- ✅ Users can only access their own data
- ✅ Admin functions are server-side
- ✅ Invite codes are validated before signup
- ✅ Usage limits enforced at database level

---

## What You Control

You decide:
- Who gets access (via codes)
- How much they can create (limits)
- How long access lasts (expiration)
- If access continues (active/inactive)

Perfect for:
- **Limited beta** → Small max_uses, high limits
- **Public launch** → High max_uses, low limits
- **Premium tier** → High limits, paid status
- **Promo campaigns** → Time-limited codes

---

## Next Steps

### To Add Payment:

1. Install Stripe: `npm install @stripe/stripe-js`
2. Create Stripe products/prices
3. Add "Upgrade" button when user hits limits
4. Create Stripe checkout session
5. Handle webhook to update `subscription_status`
6. Show different limits based on subscription

The database is already set up for this!

---

## Summary

✅ Invite code required for signup  
✅ Configurable limits per code  
✅ Admin panel to manage everything  
✅ Usage tracking and display  
✅ Ready for payment integration  
✅ Fully secure with RLS  

**You have complete control over who accesses your platform and what they can do!**
