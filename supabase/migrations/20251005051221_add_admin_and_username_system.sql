/*
  # Add Admin and Username System

  1. Changes
    - Add username column to users table
    - Add is_admin column to users table  
    - Add custom_character_limit column for admin-set limits
    - Add custom_backstory_limit column for admin-set limits
    - Add custom_group_limit column for admin-set limits
    
  2. Purpose
    - Replace invite code system with username/password logins
    - Allow Carlos (admin) to set custom limits for other users
    - Admin has unlimited access (NULL limits mean unlimited)
    
  3. Security
    - RLS policies remain intact
    - Admin status stored in users table
    - Custom limits override default limits from access_keys
*/

-- Add username column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'username'
  ) THEN
    ALTER TABLE users ADD COLUMN username text UNIQUE;
  END IF;
END $$;

-- Add is_admin column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'is_admin'
  ) THEN
    ALTER TABLE users ADD COLUMN is_admin boolean DEFAULT false;
  END IF;
END $$;

-- Add custom limit columns if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'custom_character_limit'
  ) THEN
    ALTER TABLE users ADD COLUMN custom_character_limit integer;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'custom_backstory_limit'
  ) THEN
    ALTER TABLE users ADD COLUMN custom_backstory_limit integer;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'custom_group_limit'
  ) THEN
    ALTER TABLE users ADD COLUMN custom_group_limit integer;
  END IF;
END $$;

-- Update RPC function to check custom limits (if exists)
CREATE OR REPLACE FUNCTION get_user_limits(user_uuid uuid)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result json;
BEGIN
  SELECT json_build_object(
    'character_limit', COALESCE(u.custom_character_limit, ak.character_limit, 10),
    'backstory_limit', COALESCE(u.custom_backstory_limit, ak.backstory_limit, 10),
    'group_limit', COALESCE(u.custom_group_limit, ak.group_limit, 3),
    'characters_used', u.characters_used,
    'backstories_used', u.backstories_used,
    'groups_used', u.groups_used,
    'is_admin', COALESCE(u.is_admin, false)
  )
  INTO result
  FROM users u
  LEFT JOIN access_keys ak ON u.access_key_id = ak.id
  WHERE u.id = user_uuid;
  
  RETURN result;
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION get_user_limits(uuid) TO authenticated;
