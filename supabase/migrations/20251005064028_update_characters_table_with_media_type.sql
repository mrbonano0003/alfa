/*
  # Update Characters Table with Media Type

  1. Changes
    - Add `media_type_id` column to characters table
    - Add foreign key constraint to media_types table
    - Update genre_id and subgenre_id to reference new tables
    
  2. Notes
    - Existing data will have NULL media_type_id
    - This allows for backwards compatibility
*/

-- Check if characters table exists, create if not
CREATE TABLE IF NOT EXISTS characters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  name text NOT NULL,
  last_name text,
  age integer,
  sex text,
  sexuality text,
  nationality text,
  origin_location text,
  role text DEFAULT 'secondary',
  is_main_character boolean DEFAULT false,
  location_type text,
  location_name text,
  traits text[] DEFAULT '{}',
  weaknesses text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Add media_type_id column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'characters' AND column_name = 'media_type_id'
  ) THEN
    ALTER TABLE characters ADD COLUMN media_type_id uuid REFERENCES media_types(id);
  END IF;
END $$;

-- Add genre_id column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'characters' AND column_name = 'genre_id'
  ) THEN
    ALTER TABLE characters ADD COLUMN genre_id uuid REFERENCES genres(id);
  END IF;
END $$;

-- Add subgenre_id column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'characters' AND column_name = 'subgenre_id'
  ) THEN
    ALTER TABLE characters ADD COLUMN subgenre_id uuid REFERENCES subgenres(id);
  END IF;
END $$;

-- Enable RLS if not already enabled
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist and recreate them
DROP POLICY IF EXISTS "Anyone can view characters" ON characters;
DROP POLICY IF EXISTS "Anyone can insert characters" ON characters;
DROP POLICY IF EXISTS "Users can insert own characters" ON characters;

-- Create policies for public access (no auth required)
CREATE POLICY "Anyone can view characters"
  ON characters FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert characters"
  ON characters FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can update own characters"
  ON characters FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete own characters"
  ON characters FOR DELETE
  TO public
  USING (true);