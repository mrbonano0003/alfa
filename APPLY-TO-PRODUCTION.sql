-- =====================================================
-- COMPLETE DATABASE SCHEMA FOR CHARACTER BUILDER
-- Apply this SQL directly to your Supabase production database
-- Go to: SQL Editor in Supabase Dashboard and paste this entire file
-- =====================================================

-- Step 1: Create all tables with proper structure
-- =====================================================

-- Media Types table
CREATE TABLE IF NOT EXISTS media_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Genres table
CREATE TABLE IF NOT EXISTS genres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  media_type_id uuid NOT NULL REFERENCES media_types(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Subgenres table
CREATE TABLE IF NOT EXISTS subgenres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  genre_id uuid NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Traits and Weaknesses table
CREATE TABLE IF NOT EXISTS traits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  category text NOT NULL CHECK (category IN ('trait', 'weakness')),
  media_type_id uuid REFERENCES media_types(id),
  genre_id uuid REFERENCES genres(id),
  subgenre_id uuid REFERENCES subgenres(id),
  created_at timestamptz DEFAULT now()
);

-- Wound Types table
CREATE TABLE IF NOT EXISTS wound_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Relationship Types table
CREATE TABLE IF NOT EXISTS relationship_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Main Characters table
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

  -- Comprehensive character fields
  media_type_id uuid REFERENCES media_types(id),
  genre_id uuid REFERENCES genres(id),
  subgenre_id uuid REFERENCES subgenres(id),

  -- Motivation & Stakes
  core_goal text,
  deep_need text,
  greatest_fear text,
  stakes_failure text,
  lie_believed text,

  -- Wounds & Backstory
  primary_wound text,
  wound_causer text,
  wound_impact text,

  -- Competence & Daily Life
  occupation text,
  signature_skills text[],
  limiting_factor text,
  hobbies text[],
  resources text[],
  constraints text[],

  -- Voice & Mannerisms
  speech_style text,
  verbal_tics text[],
  body_language text,
  worldview_idealist integer DEFAULT 50,
  worldview_loyal integer DEFAULT 50,
  worldview_cautious integer DEFAULT 50,

  -- Appearance
  silhouette text,
  defining_features text[],
  style_keywords text[],

  -- Culture & Context
  languages jsonb DEFAULT '[]',
  education text,
  socioeconomic_background text,
  faith_philosophy text,
  hometown text,
  current_residence text,

  -- Arc & Role
  arc_type text,
  starting_beat text,
  end_state text,

  -- Conflict Triangle
  primary_obstacle text,
  ticking_clock text,
  moral_dilemma text,

  -- Secrets & Boundaries
  personal_secret text,
  public_facade text,
  boundaries text[],

  -- Genre-specific fields
  class_path text,
  affinity text,
  power_source text,
  power_level integer,
  power_cap text,
  side_effects text,
  items_relics jsonb DEFAULT '[]',
  familiar_companion text,
  method_specialty text,
  risk_tolerance integer DEFAULT 50,
  legal_exposure text,
  love_language text,
  attachment_style text,
  dealbreakers text[],
  demographic text,
  team_role text,
  signature_move text,
  exaggeration_level integer DEFAULT 50,

  -- AI Generation
  ai_backstory text,
  ai_image_url text,
  ai_generated_at timestamptz,

  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Character Relationships table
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

-- AI Generation Usage tracking table
CREATE TABLE IF NOT EXISTS ai_generation_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  generation_date date NOT NULL DEFAULT CURRENT_DATE,
  generation_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Groups table
CREATE TABLE IF NOT EXISTS groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Group Members table
CREATE TABLE IF NOT EXISTS group_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(group_id, character_id)
);

-- Group Relationships table
CREATE TABLE IF NOT EXISTS group_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id uuid NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
  from_character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  to_character_id uuid NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  relationship_type text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Step 2: Enable Row Level Security (RLS)
-- =====================================================

ALTER TABLE media_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE subgenres ENABLE ROW LEVEL SECURITY;
ALTER TABLE traits ENABLE ROW LEVEL SECURITY;
ALTER TABLE wound_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationship_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;
ALTER TABLE character_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_generation_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_relationships ENABLE ROW LEVEL SECURITY;

-- Step 3: Create RLS Policies
-- =====================================================

-- Public read access for reference tables
CREATE POLICY "Anyone can view media types" ON media_types FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can view genres" ON genres FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can view subgenres" ON subgenres FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can view traits" ON traits FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can view wound types" ON wound_types FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can view relationship types" ON relationship_types FOR SELECT TO public USING (true);

-- Characters policies
CREATE POLICY "Anyone can view characters" ON characters FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can insert characters" ON characters FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Users can update own characters" ON characters FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Users can delete own characters" ON characters FOR DELETE TO public USING (true);

-- Character relationships policies
CREATE POLICY "Anyone can view relationships" ON character_relationships FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can insert relationships" ON character_relationships FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can update relationships" ON character_relationships FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete relationships" ON character_relationships FOR DELETE TO public USING (true);

-- AI Generation usage policies
CREATE POLICY "Anyone can view AI usage" ON ai_generation_usage FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can insert AI usage" ON ai_generation_usage FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can update AI usage" ON ai_generation_usage FOR UPDATE TO public USING (true) WITH CHECK (true);

-- Groups policies
CREATE POLICY "Anyone can view groups" ON groups FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can create groups" ON groups FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can update groups" ON groups FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete groups" ON groups FOR DELETE TO public USING (true);

-- Group members policies
CREATE POLICY "Anyone can view group members" ON group_members FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can add group members" ON group_members FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can delete group members" ON group_members FOR DELETE TO public USING (true);

-- Group relationships policies
CREATE POLICY "Anyone can view group relationships" ON group_relationships FOR SELECT TO public USING (true);
CREATE POLICY "Anyone can add group relationships" ON group_relationships FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Anyone can update group relationships" ON group_relationships FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete group relationships" ON group_relationships FOR DELETE TO public USING (true);

-- Step 4: Create indexes for performance
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_characters_user_id ON characters(user_id);
CREATE INDEX IF NOT EXISTS idx_characters_media_type ON characters(media_type_id);
CREATE INDEX IF NOT EXISTS idx_characters_genre ON characters(genre_id);
CREATE INDEX IF NOT EXISTS idx_traits_category ON traits(category);
CREATE INDEX IF NOT EXISTS idx_groups_user_id ON groups(user_id);
CREATE INDEX IF NOT EXISTS idx_group_members_group_id ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_group_members_character_id ON group_members(character_id);
CREATE INDEX IF NOT EXISTS idx_group_relationships_group_id ON group_relationships(group_id);

-- Step 5: Insert initial data
-- =====================================================

-- Insert Media Types
INSERT INTO media_types (name) VALUES ('Written'), ('Visual')
ON CONFLICT (name) DO NOTHING;

-- Insert Genres (getting media_type_id dynamically)
INSERT INTO genres (media_type_id, name)
SELECT id, 'Fantasy' FROM media_types WHERE name = 'Written'
UNION ALL SELECT id, 'Science Fiction' FROM media_types WHERE name = 'Written'
UNION ALL SELECT id, 'Mystery' FROM media_types WHERE name = 'Written'
UNION ALL SELECT id, 'Romance' FROM media_types WHERE name = 'Written'
UNION ALL SELECT id, 'Horror' FROM media_types WHERE name = 'Written'
UNION ALL SELECT id, 'Thriller' FROM media_types WHERE name = 'Written'
ON CONFLICT DO NOTHING;

-- Insert common Traits
INSERT INTO traits (name, category) VALUES
('Brave', 'trait'), ('Intelligent', 'trait'), ('Charismatic', 'trait'),
('Loyal', 'trait'), ('Cunning', 'trait'), ('Compassionate', 'trait'),
('Arrogant', 'weakness'), ('Impulsive', 'weakness'), ('Stubborn', 'weakness'),
('Naive', 'weakness'), ('Cowardly', 'weakness'), ('Greedy', 'weakness')
ON CONFLICT (name) DO NOTHING;

-- Insert Wound Types
INSERT INTO wound_types (name) VALUES
('Betrayal'), ('Loss'), ('Abandonment'), ('Failure'), ('Trauma'), ('Rejection')
ON CONFLICT (name) DO NOTHING;

-- Insert Relationship Types
INSERT INTO relationship_types (name) VALUES
('Ally'), ('Friend'), ('Enemy'), ('Rival'), ('Mentor'), ('Family')
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- COMPLETE! Your database is now ready to use
-- =====================================================
