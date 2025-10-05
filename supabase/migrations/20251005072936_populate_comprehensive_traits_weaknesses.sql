/*
  # Populate Comprehensive Traits and Weaknesses

  1. Changes
    - Adds universal traits/weaknesses (no filtering)
    - Adds Book-specific traits/weaknesses
    - Adds Manga-specific traits/weaknesses
    - Adds genre-specific traits/weaknesses for major genres

  2. Organization
    - NULL media_type_id = universal (shows for all)
    - Set media_type_id = shows only for that media
    - Set genre_id = shows only for that genre within the media
    - Set subgenre_id = shows only for that specific subgenre
*/

DO $$
DECLARE
  book_id uuid;
  manga_id uuid;
  -- Book genres
  fantasy_book_id uuid;
  scifi_book_id uuid;
  horror_book_id uuid;
  mystery_book_id uuid;
  romance_book_id uuid;
  thriller_book_id uuid;
  -- Manga genres
  action_manga_id uuid;
  fantasy_manga_id uuid;
  romance_manga_id uuid;
  slice_life_id uuid;
  sports_manga_id uuid;
BEGIN
  -- Get media type IDs
  SELECT id INTO book_id FROM media_types WHERE name = 'Book';
  SELECT id INTO manga_id FROM media_types WHERE name = 'Manga';
  
  -- Get Book genre IDs
  SELECT id INTO fantasy_book_id FROM genres WHERE name = 'Fantasy' AND media_type_id = book_id;
  SELECT id INTO scifi_book_id FROM genres WHERE name = 'Science Fiction' AND media_type_id = book_id;
  SELECT id INTO horror_book_id FROM genres WHERE name = 'Horror' AND media_type_id = book_id;
  SELECT id INTO mystery_book_id FROM genres WHERE name = 'Mystery' AND media_type_id = book_id;
  SELECT id INTO romance_book_id FROM genres WHERE name = 'Romance' AND media_type_id = book_id;
  SELECT id INTO thriller_book_id FROM genres WHERE name = 'Thriller/Suspense' AND media_type_id = book_id;
  
  -- Get Manga genre IDs
  SELECT id INTO action_manga_id FROM genres WHERE name = 'Action/Adventure' AND media_type_id = manga_id;
  SELECT id INTO fantasy_manga_id FROM genres WHERE name = 'Fantasy' AND media_type_id = manga_id;
  SELECT id INTO romance_manga_id FROM genres WHERE name = 'Romance' AND media_type_id = manga_id;
  SELECT id INTO slice_life_id FROM genres WHERE name = 'Slice of Life' AND media_type_id = manga_id;
  SELECT id INTO sports_manga_id FROM genres WHERE name = 'Sports' AND media_type_id = manga_id;

  -- ===== UNIVERSAL TRAITS (show for all) =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    -- Core personality
    ('Adventurous', 'trait', NULL, NULL, NULL),
    ('Analytical', 'trait', NULL, NULL, NULL),
    ('Brave', 'trait', NULL, NULL, NULL),
    ('Charismatic', 'trait', NULL, NULL, NULL),
    ('Compassionate', 'trait', NULL, NULL, NULL),
    ('Confident', 'trait', NULL, NULL, NULL),
    ('Creative', 'trait', NULL, NULL, NULL),
    ('Determined', 'trait', NULL, NULL, NULL),
    ('Diplomatic', 'trait', NULL, NULL, NULL),
    ('Empathetic', 'trait', NULL, NULL, NULL),
    ('Honest', 'trait', NULL, NULL, NULL),
    ('Humble', 'trait', NULL, NULL, NULL),
    ('Independent', 'trait', NULL, NULL, NULL),
    ('Intelligent', 'trait', NULL, NULL, NULL),
    ('Intuitive', 'trait', NULL, NULL, NULL),
    ('Loyal', 'trait', NULL, NULL, NULL),
    ('Observant', 'trait', NULL, NULL, NULL),
    ('Optimistic', 'trait', NULL, NULL, NULL),
    ('Patient', 'trait', NULL, NULL, NULL),
    ('Protective', 'trait', NULL, NULL, NULL),
    ('Resourceful', 'trait', NULL, NULL, NULL),
    ('Responsible', 'trait', NULL, NULL, NULL),
    ('Strategic', 'trait', NULL, NULL, NULL),
    ('Wise', 'trait', NULL, NULL, NULL),
    ('Witty', 'trait', NULL, NULL, NULL);

  -- ===== UNIVERSAL WEAKNESSES =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Arrogant', 'weakness', NULL, NULL, NULL),
    ('Cowardly', 'weakness', NULL, NULL, NULL),
    ('Cynical', 'weakness', NULL, NULL, NULL),
    ('Deceitful', 'weakness', NULL, NULL, NULL),
    ('Dishonest', 'weakness', NULL, NULL, NULL),
    ('Greedy', 'weakness', NULL, NULL, NULL),
    ('Hot-tempered', 'weakness', NULL, NULL, NULL),
    ('Impulsive', 'weakness', NULL, NULL, NULL),
    ('Indecisive', 'weakness', NULL, NULL, NULL),
    ('Jealous', 'weakness', NULL, NULL, NULL),
    ('Lazy', 'weakness', NULL, NULL, NULL),
    ('Manipulative', 'weakness', NULL, NULL, NULL),
    ('Naive', 'weakness', NULL, NULL, NULL),
    ('Overconfident', 'weakness', NULL, NULL, NULL),
    ('Paranoid', 'weakness', NULL, NULL, NULL),
    ('Pessimistic', 'weakness', NULL, NULL, NULL),
    ('Reckless', 'weakness', NULL, NULL, NULL),
    ('Selfish', 'weakness', NULL, NULL, NULL),
    ('Stubborn', 'weakness', NULL, NULL, NULL),
    ('Suspicious', 'weakness', NULL, NULL, NULL),
    ('Vain', 'weakness', NULL, NULL, NULL),
    ('Vengeful', 'weakness', NULL, NULL, NULL),
    ('Withdrawn', 'weakness', NULL, NULL, NULL);

  -- ===== BOOK-SPECIFIC TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Articulate', 'trait', book_id, NULL, NULL),
    ('Contemplative', 'trait', book_id, NULL, NULL),
    ('Cultured', 'trait', book_id, NULL, NULL),
    ('Eloquent', 'trait', book_id, NULL, NULL),
    ('Introspective', 'trait', book_id, NULL, NULL),
    ('Methodical', 'trait', book_id, NULL, NULL),
    ('Philosophical', 'trait', book_id, NULL, NULL),
    ('Scholarly', 'trait', book_id, NULL, NULL),
    ('Stoic', 'trait', book_id, NULL, NULL),
    ('Worldly', 'trait', book_id, NULL, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Aloof', 'weakness', book_id, NULL, NULL),
    ('Condescending', 'weakness', book_id, NULL, NULL),
    ('Detached', 'weakness', book_id, NULL, NULL),
    ('Elitist', 'weakness', book_id, NULL, NULL),
    ('Overthinking', 'weakness', book_id, NULL, NULL),
    ('Pedantic', 'weakness', book_id, NULL, NULL),
    ('Pretentious', 'weakness', book_id, NULL, NULL);

  -- ===== FANTASY (BOOK) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Attuned to Magic', 'trait', book_id, fantasy_book_id, NULL),
    ('Destined', 'trait', book_id, fantasy_book_id, NULL),
    ('Dragon-bonded', 'trait', book_id, fantasy_book_id, NULL),
    ('Fey-touched', 'trait', book_id, fantasy_book_id, NULL),
    ('Magically Gifted', 'trait', book_id, fantasy_book_id, NULL),
    ('Noble Heritage', 'trait', book_id, fantasy_book_id, NULL),
    ('Prophetic Dreams', 'trait', book_id, fantasy_book_id, NULL),
    ('Rune-marked', 'trait', book_id, fantasy_book_id, NULL),
    ('Spirit-walker', 'trait', book_id, fantasy_book_id, NULL),
    ('Weapon Mastery', 'trait', book_id, fantasy_book_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Cursed', 'weakness', book_id, fantasy_book_id, NULL),
    ('Magic Addiction', 'weakness', book_id, fantasy_book_id, NULL),
    ('Magically Vulnerable', 'weakness', book_id, fantasy_book_id, NULL),
    ('Oath-bound', 'weakness', book_id, fantasy_book_id, NULL),
    ('Prophecy-cursed', 'weakness', book_id, fantasy_book_id, NULL);

  -- ===== SCI-FI (BOOK) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Cybernetically Enhanced', 'trait', book_id, scifi_book_id, NULL),
    ('Genetically Modified', 'trait', book_id, scifi_book_id, NULL),
    ('Hacker Extraordinaire', 'trait', book_id, scifi_book_id, NULL),
    ('Pilot Prodigy', 'trait', book_id, scifi_book_id, NULL),
    ('Psionic', 'trait', book_id, scifi_book_id, NULL),
    ('Tech Savvy', 'trait', book_id, scifi_book_id, NULL),
    ('Xenolinguist', 'trait', book_id, scifi_book_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('AI-Dependent', 'weakness', book_id, scifi_book_id, NULL),
    ('Cyberphobic', 'weakness', book_id, scifi_book_id, NULL),
    ('Glitchy Implants', 'weakness', book_id, scifi_book_id, NULL),
    ('Radiation Sensitivity', 'weakness', book_id, scifi_book_id, NULL),
    ('Tech Illiterate', 'weakness', book_id, scifi_book_id, NULL);

  -- ===== MYSTERY (BOOK) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Deductive', 'trait', book_id, mystery_book_id, NULL),
    ('Detail-oriented', 'trait', book_id, mystery_book_id, NULL),
    ('Forensically Trained', 'trait', book_id, mystery_book_id, NULL),
    ('People Reader', 'trait', book_id, mystery_book_id, NULL),
    ('Pattern Recognition', 'trait', book_id, mystery_book_id, NULL),
    ('Street Smart', 'trait', book_id, mystery_book_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Obsessive', 'weakness', book_id, mystery_book_id, NULL),
    ('Tunnel Vision', 'weakness', book_id, mystery_book_id, NULL),
    ('Too Curious', 'weakness', book_id, mystery_book_id, NULL);

  -- ===== ROMANCE (BOOK) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Affectionate', 'trait', book_id, romance_book_id, NULL),
    ('Emotionally Available', 'trait', book_id, romance_book_id, NULL),
    ('Romantic', 'trait', book_id, romance_book_id, NULL),
    ('Sensitive', 'trait', book_id, romance_book_id, NULL),
    ('Passionate', 'trait', book_id, romance_book_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Commitment-phobic', 'weakness', book_id, romance_book_id, NULL),
    ('Emotionally Guarded', 'weakness', book_id, romance_book_id, NULL),
    ('Hopeless Romantic', 'weakness', book_id, romance_book_id, NULL),
    ('Jealous Partner', 'weakness', book_id, romance_book_id, NULL),
    ('Love-addicted', 'weakness', book_id, romance_book_id, NULL);

  -- ===== MANGA-SPECIFIC TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Battle-Hungry', 'trait', manga_id, NULL, NULL),
    ('Cheerful', 'trait', manga_id, NULL, NULL),
    ('Dramatic', 'trait', manga_id, NULL, NULL),
    ('Energetic', 'trait', manga_id, NULL, NULL),
    ('Food-Motivated', 'trait', manga_id, NULL, NULL),
    ('Goofy', 'trait', manga_id, NULL, NULL),
    ('Hot-Blooded', 'trait', manga_id, NULL, NULL),
    ('Idiot Savant', 'trait', manga_id, NULL, NULL),
    ('Kuudere (Cool/Aloof)', 'trait', manga_id, NULL, NULL),
    ('Overpowered', 'trait', manga_id, NULL, NULL),
    ('Tsundere', 'trait', manga_id, NULL, NULL),
    ('Yandere Tendencies', 'trait', manga_id, NULL, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Battle-Crazy', 'weakness', manga_id, NULL, NULL),
    ('Chuunibyou', 'weakness', manga_id, NULL, NULL),
    ('Dense (Romantically)', 'weakness', manga_id, NULL, NULL),
    ('Easily Flustered', 'weakness', manga_id, NULL, NULL),
    ('Oblivious', 'weakness', manga_id, NULL, NULL),
    ('Overly Dramatic', 'weakness', manga_id, NULL, NULL),
    ('Shonen Protagonist Syndrome', 'weakness', manga_id, NULL, NULL);

  -- ===== ACTION/ADVENTURE (MANGA) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Never Gives Up', 'trait', manga_id, action_manga_id, NULL),
    ('Prodigy Fighter', 'trait', manga_id, action_manga_id, NULL),
    ('Protective Instinct', 'trait', manga_id, action_manga_id, NULL),
    ('Rivalry-Driven', 'trait', manga_id, action_manga_id, NULL),
    ('Techniques Mastery', 'trait', manga_id, action_manga_id, NULL),
    ('Training Fanatic', 'trait', manga_id, action_manga_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Fights First, Thinks Later', 'weakness', manga_id, action_manga_id, NULL),
    ('Power-Hungry', 'weakness', manga_id, action_manga_id, NULL),
    ('Won''t Back Down', 'weakness', manga_id, action_manga_id, NULL);

  -- ===== FANTASY (MANGA) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Cheat Ability', 'trait', manga_id, fantasy_manga_id, NULL),
    ('Game System User', 'trait', manga_id, fantasy_manga_id, NULL),
    ('Leveling Genius', 'trait', manga_id, fantasy_manga_id, NULL),
    ('Reincarnated Knowledge', 'trait', manga_id, fantasy_manga_id, NULL),
    ('Skill Hoarder', 'trait', manga_id, fantasy_manga_id, NULL),
    ('Summon Master', 'trait', manga_id, fantasy_manga_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Broken Ability', 'weakness', manga_id, fantasy_manga_id, NULL),
    ('Level Cap', 'weakness', manga_id, fantasy_manga_id, NULL),
    ('MP Drain', 'weakness', manga_id, fantasy_manga_id, NULL);

  -- ===== SPORTS (MANGA) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Ace Player', 'trait', manga_id, sports_manga_id, NULL),
    ('Clutch Performer', 'trait', manga_id, sports_manga_id, NULL),
    ('Natural Talent', 'trait', manga_id, sports_manga_id, NULL),
    ('Team Player', 'trait', manga_id, sports_manga_id, NULL),
    ('Ultimate Technique', 'trait', manga_id, sports_manga_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Injury-Prone', 'weakness', manga_id, sports_manga_id, NULL),
    ('Performance Anxiety', 'weakness', manga_id, sports_manga_id, NULL),
    ('Solo Player', 'weakness', manga_id, sports_manga_id, NULL);

  -- ===== SLICE OF LIFE (MANGA) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Comforting Presence', 'trait', manga_id, slice_life_id, NULL),
    ('Excellent Cook', 'trait', manga_id, slice_life_id, NULL),
    ('Gentle', 'trait', manga_id, slice_life_id, NULL),
    ('Healing Aura', 'trait', manga_id, slice_life_id, NULL),
    ('Hobby Expert', 'trait', manga_id, slice_life_id, NULL),
    ('Neighborly', 'trait', manga_id, slice_life_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Overly Helpful', 'weakness', manga_id, slice_life_id, NULL),
    ('People Pleaser', 'weakness', manga_id, slice_life_id, NULL),
    ('Too Trusting', 'weakness', manga_id, slice_life_id, NULL);

  -- ===== ROMANCE (MANGA) TRAITS =====
  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Blushy', 'trait', manga_id, romance_manga_id, NULL),
    ('Caring', 'trait', manga_id, romance_manga_id, NULL),
    ('First Love Energy', 'trait', manga_id, romance_manga_id, NULL),
    ('Prince/Princess Type', 'trait', manga_id, romance_manga_id, NULL),
    ('Secretly Affectionate', 'trait', manga_id, romance_manga_id, NULL);

  INSERT INTO traits (name, category, media_type_id, genre_id, subgenre_id) VALUES
    ('Can''t Confess', 'weakness', manga_id, romance_manga_id, NULL),
    ('Misunderstands Everything', 'weakness', manga_id, romance_manga_id, NULL),
    ('Overly Possessive', 'weakness', manga_id, romance_manga_id, NULL);

END $$;
