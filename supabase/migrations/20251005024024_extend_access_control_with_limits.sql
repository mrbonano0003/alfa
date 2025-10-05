/*
  # Extend Access Control System with Usage Limits

  1. Updates to `access_keys` table
    - Add usage limits (character_limit, backstory_limit, group_limit)
    - Add current usage tracking (max_uses, current_uses)
    
  2. Updates to `users` table  
    - Add usage tracking (characters_used, backstories_used, groups_used)
    - Add subscription status
    
  3. New Tables
    - `groups` (renamed from character_groups for consistency)
    - `group_members` (to track which characters are in which groups)
    - `character_relationships` (to define relationships between characters)
    - `backstories` (to save AI-generated backstories)

  4. Security
    - Maintain RLS on all tables
    - Users can only access their own data
*/

-- Extend access_keys table with usage limits
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'access_keys' AND column_name = 'max_uses') THEN
    ALTER TABLE access_keys ADD COLUMN max_uses int DEFAULT 1;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'access_keys' AND column_name = 'current_uses') THEN
    ALTER TABLE access_keys ADD COLUMN current_uses int DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'access_keys' AND column_name = 'character_limit') THEN
    ALTER TABLE access_keys ADD COLUMN character_limit int DEFAULT 10;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'access_keys' AND column_name = 'backstory_limit') THEN
    ALTER TABLE access_keys ADD COLUMN backstory_limit int DEFAULT 10;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'access_keys' AND column_name = 'group_limit') THEN
    ALTER TABLE access_keys ADD COLUMN group_limit int DEFAULT 3;
  END IF;
END $$;

-- Extend users table with usage tracking
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'characters_used') THEN
    ALTER TABLE users ADD COLUMN characters_used int DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'backstories_used') THEN
    ALTER TABLE users ADD COLUMN backstories_used int DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'groups_used') THEN
    ALTER TABLE users ADD COLUMN groups_used int DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'subscription_status') THEN
    ALTER TABLE users ADD COLUMN subscription_status text DEFAULT 'pending';
  END IF;
END $$;

-- Create groups table (for Group Builder feature)
CREATE TABLE IF NOT EXISTS groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create group_members table
CREATE TABLE IF NOT EXISTS group_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(group_id, character_id)
);

-- Create character_relationships table
CREATE TABLE IF NOT EXISTS character_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid REFERENCES groups(id) ON DELETE CASCADE,
  from_character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  to_character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  relationship_type text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create backstories table (for AI Backstory feature)
CREATE TABLE IF NOT EXISTS backstories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  version int DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on new tables
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE character_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE backstories ENABLE ROW LEVEL SECURITY;

-- RLS Policies for groups
CREATE POLICY "Users can view own groups"
  ON groups FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own groups"
  ON groups FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own groups"
  ON groups FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own groups"
  ON groups FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for group_members
CREATE POLICY "Users can view own group members"
  ON group_members FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = group_members.group_id
      AND groups.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can add own group members"
  ON group_members FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = group_members.group_id
      AND groups.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own group members"
  ON group_members FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = group_members.group_id
      AND groups.user_id = auth.uid()
    )
  );

-- RLS Policies for character_relationships
CREATE POLICY "Users can view own relationships"
  ON character_relationships FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = character_relationships.group_id
      AND groups.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create own relationships"
  ON character_relationships FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = character_relationships.group_id
      AND groups.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own relationships"
  ON character_relationships FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM groups
      WHERE groups.id = character_relationships.group_id
      AND groups.user_id = auth.uid()
    )
  );

-- RLS Policies for backstories
CREATE POLICY "Users can view own backstories"
  ON backstories FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own backstories"
  ON backstories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own backstories"
  ON backstories FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own backstories"
  ON backstories FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Function to validate invite code on signup
CREATE OR REPLACE FUNCTION validate_invite_code(p_code text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_key access_keys;
BEGIN
  SELECT * INTO v_key
  FROM access_keys
  WHERE key_value = p_code
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > now())
    AND current_uses < max_uses
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN json_build_object('valid', false, 'error', 'Invalid or expired invite code');
  END IF;

  UPDATE access_keys
  SET current_uses = current_uses + 1
  WHERE id = v_key.id;

  RETURN json_build_object(
    'valid', true,
    'key_id', v_key.id,
    'limits', json_build_object(
      'characters', v_key.character_limit,
      'backstories', v_key.backstory_limit,
      'groups', v_key.group_limit
    )
  );
END;
$$;

-- Function to check usage limits
CREATE OR REPLACE FUNCTION check_limit(p_user_id uuid, p_type text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user users;
  v_key access_keys;
  v_used int;
  v_limit int;
BEGIN
  SELECT * INTO v_user FROM users WHERE id = p_user_id;
  
  IF NOT FOUND OR v_user.access_key_id IS NULL THEN
    RETURN json_build_object('allowed', false, 'error', 'No access key');
  END IF;
  
  SELECT * INTO v_key FROM access_keys WHERE id = v_user.access_key_id;
  
  CASE p_type
    WHEN 'character' THEN
      v_used := v_user.characters_used;
      v_limit := v_key.character_limit;
    WHEN 'backstory' THEN
      v_used := v_user.backstories_used;
      v_limit := v_key.backstory_limit;
    WHEN 'group' THEN
      v_used := v_user.groups_used;
      v_limit := v_key.group_limit;
    ELSE
      RETURN json_build_object('allowed', false, 'error', 'Invalid type');
  END CASE;

  RETURN json_build_object(
    'allowed', v_used < v_limit,
    'used', v_used,
    'limit', v_limit,
    'remaining', v_limit - v_used
  );
END;
$$;

-- Create default invite codes
INSERT INTO access_keys (key_value, max_uses, character_limit, backstory_limit, group_limit, expires_at, is_active)
VALUES 
  ('FOUNDER-2025', 100, 50, 50, 10, now() + interval '1 year', true),
  ('BETA-ACCESS', 50, 25, 25, 5, now() + interval '6 months', true),
  ('TRIAL-USER', 1000, 5, 5, 2, now() + interval '3 months', true),
  ('FREE-STARTER', 10000, 3, 3, 1, now() + interval '1 year', true)
ON CONFLICT (key_value) DO UPDATE
SET max_uses = EXCLUDED.max_uses,
    character_limit = EXCLUDED.character_limit,
    backstory_limit = EXCLUDED.backstory_limit,
    group_limit = EXCLUDED.group_limit;
