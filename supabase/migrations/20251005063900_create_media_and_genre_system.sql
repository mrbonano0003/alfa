/*
  # Create Media Type and Genre System

  1. New Tables
    - `media_types` - Stores Book and Manga types
      - `id` (uuid, primary key)
      - `name` (text) - "Book" or "Manga"
      - `created_at` (timestamptz)
    
    - `genres` - Stores genres linked to media types
      - `id` (uuid, primary key)
      - `media_type_id` (uuid, foreign key)
      - `name` (text)
      - `created_at` (timestamptz)
    
    - `subgenres` - Stores subgenres linked to genres
      - `id` (uuid, primary key)
      - `genre_id` (uuid, foreign key)
      - `name` (text)
      - `created_at` (timestamptz)
    
    - `traits` - Stores character traits and weaknesses
      - `id` (uuid, primary key)
      - `name` (text)
      - `category` (text) - "trait" or "weakness"
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (data is reference data)
    - Add policies for authenticated insert for user-generated content

  3. Initial Data
    - Populate media types (Book, Manga)
    - Populate genres for each media type
    - Populate subgenres for each genre
    - Populate traits and weaknesses
*/

-- Create media_types table
CREATE TABLE IF NOT EXISTS media_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE media_types ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view media types"
  ON media_types FOR SELECT
  TO public
  USING (true);

-- Create genres table
CREATE TABLE IF NOT EXISTS genres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  media_type_id uuid REFERENCES media_types(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(media_type_id, name)
);

ALTER TABLE genres ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view genres"
  ON genres FOR SELECT
  TO public
  USING (true);

-- Create subgenres table
CREATE TABLE IF NOT EXISTS subgenres (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  genre_id uuid REFERENCES genres(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(genre_id, name)
);

ALTER TABLE subgenres ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view subgenres"
  ON subgenres FOR SELECT
  TO public
  USING (true);

-- Create traits table
CREATE TABLE IF NOT EXISTS traits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  category text NOT NULL CHECK (category IN ('trait', 'weakness')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE traits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view traits"
  ON traits FOR SELECT
  TO public
  USING (true);

-- Insert media types
INSERT INTO media_types (name) VALUES ('Book'), ('Manga')
ON CONFLICT (name) DO NOTHING;

-- Insert Book genres
DO $$
DECLARE
  book_id uuid;
  fantasy_id uuid;
  scifi_id uuid;
  mystery_id uuid;
  romance_id uuid;
  thriller_id uuid;
  horror_id uuid;
  historical_id uuid;
  contemporary_id uuid;
BEGIN
  SELECT id INTO book_id FROM media_types WHERE name = 'Book';
  
  -- Fantasy
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Fantasy') RETURNING id INTO fantasy_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (fantasy_id, 'High Fantasy'),
    (fantasy_id, 'Urban Fantasy'),
    (fantasy_id, 'Dark Fantasy'),
    (fantasy_id, 'Epic Fantasy'),
    (fantasy_id, 'Sword and Sorcery');
  
  -- Science Fiction
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Science Fiction') RETURNING id INTO scifi_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (scifi_id, 'Space Opera'),
    (scifi_id, 'Cyberpunk'),
    (scifi_id, 'Hard Sci-Fi'),
    (scifi_id, 'Dystopian'),
    (scifi_id, 'Time Travel');
  
  -- Mystery
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Mystery') RETURNING id INTO mystery_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (mystery_id, 'Detective'),
    (mystery_id, 'Crime'),
    (mystery_id, 'Cozy Mystery'),
    (mystery_id, 'Police Procedural'),
    (mystery_id, 'Noir');
  
  -- Romance
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Romance') RETURNING id INTO romance_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (romance_id, 'Contemporary Romance'),
    (romance_id, 'Historical Romance'),
    (romance_id, 'Paranormal Romance'),
    (romance_id, 'Romantic Comedy'),
    (romance_id, 'Romantic Suspense');
  
  -- Thriller
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Thriller') RETURNING id INTO thriller_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (thriller_id, 'Psychological Thriller'),
    (thriller_id, 'Action Thriller'),
    (thriller_id, 'Legal Thriller'),
    (thriller_id, 'Medical Thriller'),
    (thriller_id, 'Techno Thriller');
  
  -- Horror
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Horror') RETURNING id INTO horror_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (horror_id, 'Supernatural Horror'),
    (horror_id, 'Psychological Horror'),
    (horror_id, 'Gothic Horror'),
    (horror_id, 'Body Horror'),
    (horror_id, 'Cosmic Horror');
  
  -- Historical Fiction
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Historical Fiction') RETURNING id INTO historical_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (historical_id, 'Ancient History'),
    (historical_id, 'Medieval'),
    (historical_id, 'Victorian Era'),
    (historical_id, 'World War Era'),
    (historical_id, 'Historical Romance');
  
  -- Contemporary Fiction
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Contemporary Fiction') RETURNING id INTO contemporary_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (contemporary_id, 'Literary Fiction'),
    (contemporary_id, 'Coming of Age'),
    (contemporary_id, 'Family Drama'),
    (contemporary_id, 'Social Commentary'),
    (contemporary_id, 'Slice of Life');
END $$;

-- Insert Manga genres
DO $$
DECLARE
  manga_id uuid;
  shonen_id uuid;
  shojo_id uuid;
  seinen_id uuid;
  josei_id uuid;
  isekai_id uuid;
BEGIN
  SELECT id INTO manga_id FROM media_types WHERE name = 'Manga';
  
  -- Shonen
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Shonen') RETURNING id INTO shonen_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (shonen_id, 'Action'),
    (shonen_id, 'Adventure'),
    (shonen_id, 'Sports'),
    (shonen_id, 'Battle'),
    (shonen_id, 'Supernatural');
  
  -- Shojo
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Shojo') RETURNING id INTO shojo_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (shojo_id, 'Romance'),
    (shojo_id, 'School Life'),
    (shojo_id, 'Magical Girl'),
    (shojo_id, 'Drama'),
    (shojo_id, 'Fantasy');
  
  -- Seinen
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Seinen') RETURNING id INTO seinen_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (seinen_id, 'Psychological'),
    (seinen_id, 'Thriller'),
    (seinen_id, 'Horror'),
    (seinen_id, 'Mature Drama'),
    (seinen_id, 'Action');
  
  -- Josei
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Josei') RETURNING id INTO josei_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (josei_id, 'Romance'),
    (josei_id, 'Slice of Life'),
    (josei_id, 'Drama'),
    (josei_id, 'Workplace'),
    (josei_id, 'Mature Romance');
  
  -- Isekai
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Isekai') RETURNING id INTO isekai_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (isekai_id, 'Reincarnation'),
    (isekai_id, 'Transported'),
    (isekai_id, 'Game World'),
    (isekai_id, 'Reverse Isekai'),
    (isekai_id, 'Otome Game');
END $$;

-- Insert traits
INSERT INTO traits (name, category) VALUES
  ('Brave', 'trait'),
  ('Intelligent', 'trait'),
  ('Charismatic', 'trait'),
  ('Kind', 'trait'),
  ('Loyal', 'trait'),
  ('Creative', 'trait'),
  ('Determined', 'trait'),
  ('Witty', 'trait'),
  ('Compassionate', 'trait'),
  ('Resourceful', 'trait'),
  ('Patient', 'trait'),
  ('Honest', 'trait'),
  ('Confident', 'trait'),
  ('Empathetic', 'trait'),
  ('Optimistic', 'trait'),
  ('Adventurous', 'trait'),
  ('Analytical', 'trait'),
  ('Diplomatic', 'trait'),
  ('Strategic', 'trait'),
  ('Protective', 'trait')
ON CONFLICT (name) DO NOTHING;

-- Insert weaknesses
INSERT INTO traits (name, category) VALUES
  ('Arrogant', 'weakness'),
  ('Impulsive', 'weakness'),
  ('Stubborn', 'weakness'),
  ('Jealous', 'weakness'),
  ('Reckless', 'weakness'),
  ('Naive', 'weakness'),
  ('Cynical', 'weakness'),
  ('Hot-tempered', 'weakness'),
  ('Pessimistic', 'weakness'),
  ('Selfish', 'weakness'),
  ('Cowardly', 'weakness'),
  ('Dishonest', 'weakness'),
  ('Vengeful', 'weakness'),
  ('Greedy', 'weakness'),
  ('Lazy', 'weakness'),
  ('Paranoid', 'weakness'),
  ('Manipulative', 'weakness'),
  ('Indecisive', 'weakness'),
  ('Overconfident', 'weakness'),
  ('Secretive', 'weakness')
ON CONFLICT (name) DO NOTHING;