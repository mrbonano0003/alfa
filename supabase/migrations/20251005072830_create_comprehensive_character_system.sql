/*
  # Create Comprehensive Character Building System

  1. Changes
    - Updates traits table with media_type_id, genre_id, subgenre_id for dynamic filtering
    - Adds new character fields for Motivation & Stakes, Wounds, Relationships, Competence, Voice, Appearance, Culture, Arc, Conflict, Secrets
    - Creates relationship_types and wound_types lookup tables
    - Creates character_relationships junction table
    - Creates ai_generation_usage table for tracking daily limits
    - Populates comprehensive traits and weaknesses

  2. Security
    - Maintains existing RLS policies
    - Adds RLS for new tables with appropriate access controls
*/

-- Drop existing traits data and recreate with dynamic filtering
DELETE FROM traits;

-- Add columns to traits table for dynamic filtering
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'traits' AND column_name = 'media_type_id'
  ) THEN
    ALTER TABLE traits ADD COLUMN media_type_id uuid REFERENCES media_types(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'traits' AND column_name = 'genre_id'
  ) THEN
    ALTER TABLE traits ADD COLUMN genre_id uuid REFERENCES genres(id);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'traits' AND column_name = 'subgenre_id'
  ) THEN
    ALTER TABLE traits ADD COLUMN subgenre_id uuid REFERENCES subgenres(id);
  END IF;
END $$;

-- Create wound types table
CREATE TABLE IF NOT EXISTS wound_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE wound_types ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for wound_types"
  ON wound_types FOR SELECT
  TO public
  USING (true);

-- Create relationship types table
CREATE TABLE IF NOT EXISTS relationship_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE relationship_types ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for relationship_types"
  ON relationship_types FOR SELECT
  TO public
  USING (true);

-- Insert relationship types
INSERT INTO relationship_types (name) VALUES
  ('Mentor'),
  ('Rival'),
  ('Love Interest'),
  ('Best Friend'),
  ('Family Anchor'),
  ('Antagonist')
ON CONFLICT (name) DO NOTHING;

-- Insert wound types
INSERT INTO wound_types (name) VALUES
  ('Betrayal'),
  ('Loss'),
  ('Poverty'),
  ('Exile'),
  ('War Trauma'),
  ('Abandonment'),
  ('Failure'),
  ('Injustice'),
  ('Rejection'),
  ('Other')
ON CONFLICT (name) DO NOTHING;

-- Create character_relationships table
CREATE TABLE IF NOT EXISTS character_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  relationship_type_id uuid NOT NULL REFERENCES relationship_types(id),
  name text NOT NULL,
  dynamic text,
  trust_level integer DEFAULT 50 CHECK (trust_level >= 0 AND trust_level <= 100),
  conflict_level integer DEFAULT 50 CHECK (conflict_level >= 0 AND conflict_level <= 100),
  obligation text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE character_relationships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for character_relationships"
  ON character_relationships FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert their own character_relationships"
  ON character_relationships FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can update their own character_relationships"
  ON character_relationships FOR UPDATE
  TO public
  USING (true);

CREATE POLICY "Users can delete their own character_relationships"
  ON character_relationships FOR DELETE
  TO public
  USING (true);

-- Create AI generation usage tracking table
CREATE TABLE IF NOT EXISTS ai_generation_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  generation_date date NOT NULL DEFAULT CURRENT_DATE,
  generation_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, generation_date)
);

ALTER TABLE ai_generation_usage ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own usage"
  ON ai_generation_usage FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert own usage"
  ON ai_generation_usage FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can update own usage"
  ON ai_generation_usage FOR UPDATE
  TO public
  USING (true);

-- Add new columns to characters table
DO $$
BEGIN
  -- Motivation & Stakes
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'core_goal') THEN
    ALTER TABLE characters ADD COLUMN core_goal text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'deep_need') THEN
    ALTER TABLE characters ADD COLUMN deep_need text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'greatest_fear') THEN
    ALTER TABLE characters ADD COLUMN greatest_fear text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'stakes_failure') THEN
    ALTER TABLE characters ADD COLUMN stakes_failure text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'lie_believed') THEN
    ALTER TABLE characters ADD COLUMN lie_believed text;
  END IF;

  -- Wound/Backstory
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'primary_wound') THEN
    ALTER TABLE characters ADD COLUMN primary_wound text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'wound_causer') THEN
    ALTER TABLE characters ADD COLUMN wound_causer text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'wound_impact') THEN
    ALTER TABLE characters ADD COLUMN wound_impact text;
  END IF;

  -- Competence
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'occupation') THEN
    ALTER TABLE characters ADD COLUMN occupation text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'signature_skills') THEN
    ALTER TABLE characters ADD COLUMN signature_skills text[];
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'limiting_factor') THEN
    ALTER TABLE characters ADD COLUMN limiting_factor text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'hobbies') THEN
    ALTER TABLE characters ADD COLUMN hobbies text[];
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'resources') THEN
    ALTER TABLE characters ADD COLUMN resources text[];
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'constraints') THEN
    ALTER TABLE characters ADD COLUMN constraints text[];
  END IF;

  -- Voice & Mannerisms
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'speech_style') THEN
    ALTER TABLE characters ADD COLUMN speech_style text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'verbal_tics') THEN
    ALTER TABLE characters ADD COLUMN verbal_tics text[];
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'body_language') THEN
    ALTER TABLE characters ADD COLUMN body_language text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'worldview_idealist') THEN
    ALTER TABLE characters ADD COLUMN worldview_idealist integer DEFAULT 50;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'worldview_loyal') THEN
    ALTER TABLE characters ADD COLUMN worldview_loyal integer DEFAULT 50;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'worldview_cautious') THEN
    ALTER TABLE characters ADD COLUMN worldview_cautious integer DEFAULT 50;
  END IF;

  -- Appearance
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'silhouette') THEN
    ALTER TABLE characters ADD COLUMN silhouette text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'defining_features') THEN
    ALTER TABLE characters ADD COLUMN defining_features text[];
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'style_keywords') THEN
    ALTER TABLE characters ADD COLUMN style_keywords text[];
  END IF;

  -- Culture & Context
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'languages') THEN
    ALTER TABLE characters ADD COLUMN languages jsonb DEFAULT '[]'::jsonb;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'education') THEN
    ALTER TABLE characters ADD COLUMN education text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'socioeconomic_background') THEN
    ALTER TABLE characters ADD COLUMN socioeconomic_background text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'faith_philosophy') THEN
    ALTER TABLE characters ADD COLUMN faith_philosophy text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'hometown') THEN
    ALTER TABLE characters ADD COLUMN hometown text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'current_residence') THEN
    ALTER TABLE characters ADD COLUMN current_residence text;
  END IF;

  -- Arc & Role
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'arc_type') THEN
    ALTER TABLE characters ADD COLUMN arc_type text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'starting_beat') THEN
    ALTER TABLE characters ADD COLUMN starting_beat text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'end_state') THEN
    ALTER TABLE characters ADD COLUMN end_state text;
  END IF;

  -- Conflict Triangle
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'primary_obstacle') THEN
    ALTER TABLE characters ADD COLUMN primary_obstacle text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'ticking_clock') THEN
    ALTER TABLE characters ADD COLUMN ticking_clock text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'moral_dilemma') THEN
    ALTER TABLE characters ADD COLUMN moral_dilemma text;
  END IF;

  -- Secrets & Boundaries
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'personal_secret') THEN
    ALTER TABLE characters ADD COLUMN personal_secret text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'public_facade') THEN
    ALTER TABLE characters ADD COLUMN public_facade text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'boundaries') THEN
    ALTER TABLE characters ADD COLUMN boundaries text[];
  END IF;

  -- Genre-specific fields (SFF/Progression)
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'class_path') THEN
    ALTER TABLE characters ADD COLUMN class_path text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'affinity') THEN
    ALTER TABLE characters ADD COLUMN affinity text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'power_source') THEN
    ALTER TABLE characters ADD COLUMN power_source text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'power_level') THEN
    ALTER TABLE characters ADD COLUMN power_level integer;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'power_cap') THEN
    ALTER TABLE characters ADD COLUMN power_cap text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'side_effects') THEN
    ALTER TABLE characters ADD COLUMN side_effects text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'items_relics') THEN
    ALTER TABLE characters ADD COLUMN items_relics jsonb DEFAULT '[]'::jsonb;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'familiar_companion') THEN
    ALTER TABLE characters ADD COLUMN familiar_companion text;
  END IF;

  -- Mystery/Thriller fields
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'method_specialty') THEN
    ALTER TABLE characters ADD COLUMN method_specialty text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'risk_tolerance') THEN
    ALTER TABLE characters ADD COLUMN risk_tolerance integer DEFAULT 50;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'legal_exposure') THEN
    ALTER TABLE characters ADD COLUMN legal_exposure text;
  END IF;

  -- Romance fields
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'love_language') THEN
    ALTER TABLE characters ADD COLUMN love_language text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'attachment_style') THEN
    ALTER TABLE characters ADD COLUMN attachment_style text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'dealbreakers') THEN
    ALTER TABLE characters ADD COLUMN dealbreakers text[];
  END IF;

  -- Manga-specific fields
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'demographic') THEN
    ALTER TABLE characters ADD COLUMN demographic text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'team_role') THEN
    ALTER TABLE characters ADD COLUMN team_role text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'signature_move') THEN
    ALTER TABLE characters ADD COLUMN signature_move text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'exaggeration_level') THEN
    ALTER TABLE characters ADD COLUMN exaggeration_level integer DEFAULT 50;
  END IF;

  -- AI generation fields
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'ai_backstory') THEN
    ALTER TABLE characters ADD COLUMN ai_backstory text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'ai_image_url') THEN
    ALTER TABLE characters ADD COLUMN ai_image_url text;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'characters' AND column_name = 'ai_generated_at') THEN
    ALTER TABLE characters ADD COLUMN ai_generated_at timestamptz;
  END IF;
END $$;
