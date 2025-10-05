/*
  # Update Complete Genre System for Books and Manga

  1. Changes
    - Clears existing genres and subgenres
    - Adds comprehensive Fiction genres (Literary, Fantasy, Sci-Fi, Horror, Mystery, Thriller, Crime, Romance, Historical, Action/Adventure, Western, War/Military, Magical Realism, Speculative, Dystopian, Humor/Satire, Religious, LGBTQ+, YA, Middle Grade)
    - Adds comprehensive Nonfiction genres (Memoir, Biography, History, Politics, True Crime, Science, Technology, Business, Finance, Self-Help, Health, Psychology, Philosophy, Religion, Education, Writing, Travel, Nature, Food, Arts, Sports, Home/DIY, Humor/Essays, Music/Film, Law)
    - Adds comprehensive Manga genres (Action/Adventure, Fantasy, Sci-Fi, Horror, Mystery, Thriller, Romance, Slice of Life, Comedy, School & Youth, Sports, Historical, Supernatural, Magical Girl, Music/Idol, Cooking, Workplace, Military, Ecchi, Seinen/Josei Drama)
    - Adds detailed subgenres for each genre category

  2. Security
    - All operations maintain existing RLS policies
*/

-- Get media type IDs
DO $$
DECLARE
  book_id uuid;
  manga_id uuid;
  -- Fiction genres
  literary_id uuid;
  fantasy_id uuid;
  scifi_id uuid;
  horror_id uuid;
  mystery_id uuid;
  thriller_id uuid;
  crime_id uuid;
  romance_id uuid;
  historical_id uuid;
  action_id uuid;
  western_id uuid;
  war_id uuid;
  magical_realism_id uuid;
  speculative_id uuid;
  dystopian_id uuid;
  humor_id uuid;
  religious_id uuid;
  lgbtq_id uuid;
  ya_id uuid;
  mg_id uuid;
  -- Nonfiction genres
  memoir_id uuid;
  biography_id uuid;
  history_id uuid;
  politics_id uuid;
  true_crime_id uuid;
  science_id uuid;
  technology_id uuid;
  business_id uuid;
  finance_id uuid;
  selfhelp_id uuid;
  health_id uuid;
  psychology_id uuid;
  philosophy_id uuid;
  religion_id uuid;
  education_id uuid;
  writing_id uuid;
  travel_id uuid;
  nature_id uuid;
  food_id uuid;
  arts_id uuid;
  sports_book_id uuid;
  home_id uuid;
  essays_id uuid;
  music_id uuid;
  law_id uuid;
  -- Manga genres
  manga_action_id uuid;
  manga_fantasy_id uuid;
  manga_scifi_id uuid;
  manga_horror_id uuid;
  manga_mystery_id uuid;
  manga_thriller_id uuid;
  manga_romance_id uuid;
  slice_of_life_id uuid;
  comedy_id uuid;
  school_id uuid;
  sports_manga_id uuid;
  manga_historical_id uuid;
  supernatural_id uuid;
  magical_girl_id uuid;
  music_manga_id uuid;
  cooking_id uuid;
  workplace_id uuid;
  military_id uuid;
  ecchi_id uuid;
  seinen_drama_id uuid;
BEGIN
  -- Get media type IDs
  SELECT id INTO book_id FROM media_types WHERE name = 'Book';
  SELECT id INTO manga_id FROM media_types WHERE name = 'Manga';

  -- Clear existing data
  DELETE FROM subgenres;
  DELETE FROM genres;

  -- ===== BOOKS: FICTION =====
  
  -- Literary Fiction
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Literary Fiction') RETURNING id INTO literary_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (literary_id, 'Contemporary Literary'),
    (literary_id, 'Historical Literary'),
    (literary_id, 'Experimental'),
    (literary_id, 'Metafiction'),
    (literary_id, 'Stream-of-Consciousness'),
    (literary_id, 'Bildungsroman'),
    (literary_id, 'Campus'),
    (literary_id, 'Domestic'),
    (literary_id, 'Social/Issue-Driven');

  -- Fantasy
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Fantasy') RETURNING id INTO fantasy_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (fantasy_id, 'Epic/High Fantasy'),
    (fantasy_id, 'Low Fantasy'),
    (fantasy_id, 'Urban Fantasy'),
    (fantasy_id, 'Contemporary/Modern Fantasy'),
    (fantasy_id, 'Portal Fantasy'),
    (fantasy_id, 'Isekai'),
    (fantasy_id, 'Progression/Cultivation'),
    (fantasy_id, 'Grimdark'),
    (fantasy_id, 'Sword & Sorcery'),
    (fantasy_id, 'Historical Fantasy'),
    (fantasy_id, 'Noblebright/Hopepunk'),
    (fantasy_id, 'Fairy-tale/Folkloric'),
    (fantasy_id, 'Gaslamp Fantasy'),
    (fantasy_id, 'Arcanepunk/Magepunk'),
    (fantasy_id, 'Mythic Fantasy'),
    (fantasy_id, 'Romantic Fantasy'),
    (fantasy_id, 'Dark Fantasy'),
    (fantasy_id, 'Cozy Fantasy');

  -- Science Fiction
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Science Fiction') RETURNING id INTO scifi_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (scifi_id, 'Hard SF'),
    (scifi_id, 'Soft/Sociological SF'),
    (scifi_id, 'Space Opera'),
    (scifi_id, 'Military SF'),
    (scifi_id, 'Cyberpunk'),
    (scifi_id, 'Biopunk'),
    (scifi_id, 'Solarpunk'),
    (scifi_id, 'Steampunk'),
    (scifi_id, 'Dieselpunk'),
    (scifi_id, 'Clockpunk'),
    (scifi_id, 'Atompunk'),
    (scifi_id, 'Climate/Cli-Fi'),
    (scifi_id, 'Time Travel'),
    (scifi_id, 'Alternate History'),
    (scifi_id, 'First Contact'),
    (scifi_id, 'AI/Robotics'),
    (scifi_id, 'Post-Human/Transhuman'),
    (scifi_id, 'Near-Future/Techno-Thriller'),
    (scifi_id, 'Planetary Romance'),
    (scifi_id, 'Dystopian SF'),
    (scifi_id, 'Post-Apocalyptic SF');

  -- Horror
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Horror') RETURNING id INTO horror_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (horror_id, 'Gothic Horror'),
    (horror_id, 'Cosmic/Eldritch Horror'),
    (horror_id, 'Psychological Horror'),
    (horror_id, 'Supernatural/Paranormal'),
    (horror_id, 'Occult'),
    (horror_id, 'Folk Horror'),
    (horror_id, 'Body Horror'),
    (horror_id, 'Splatterpunk'),
    (horror_id, 'Haunted/Ghost'),
    (horror_id, 'Vampire/Werewolf/Monster'),
    (horror_id, 'Survival Horror'),
    (horror_id, 'Domestic/Quiet Horror'),
    (horror_id, 'Horror-Comedy');

  -- Mystery
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Mystery') RETURNING id INTO mystery_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (mystery_id, 'Whodunit'),
    (mystery_id, 'Cozy Mystery'),
    (mystery_id, 'Amateur Sleuth'),
    (mystery_id, 'Detective/Classic'),
    (mystery_id, 'Police Procedural'),
    (mystery_id, 'Forensic'),
    (mystery_id, 'Legal Mystery'),
    (mystery_id, 'Historical Mystery'),
    (mystery_id, 'Noir/Neo-Noir'),
    (mystery_id, 'Hardboiled'),
    (mystery_id, 'Caper/Heist'),
    (mystery_id, 'Locked-Room'),
    (mystery_id, 'Spy/Espionage');

  -- Thriller/Suspense
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Thriller/Suspense') RETURNING id INTO thriller_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (thriller_id, 'Psychological Thriller'),
    (thriller_id, 'Domestic Thriller'),
    (thriller_id, 'Techno-Thriller'),
    (thriller_id, 'Legal Thriller'),
    (thriller_id, 'Medical Thriller'),
    (thriller_id, 'Financial/Corporate Thriller'),
    (thriller_id, 'Conspiracy Thriller'),
    (thriller_id, 'Political Thriller'),
    (thriller_id, 'Espionage Thriller'),
    (thriller_id, 'Action Thriller'),
    (thriller_id, 'Disaster Thriller'),
    (thriller_id, 'Survival Thriller'),
    (thriller_id, 'Eco-Thriller'),
    (thriller_id, 'Crime Thriller');

  -- Crime
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Crime') RETURNING id INTO crime_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (crime_id, 'Gangster'),
    (crime_id, 'Organized Crime'),
    (crime_id, 'Caper'),
    (crime_id, 'Heist'),
    (crime_id, 'Procedural'),
    (crime_id, 'Noir'),
    (crime_id, 'True-to-Life Crime Fiction');

  -- Romance
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Romance') RETURNING id INTO romance_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (romance_id, 'Contemporary Romance'),
    (romance_id, 'Rom-Com'),
    (romance_id, 'Small-Town Romance'),
    (romance_id, 'Workplace Romance'),
    (romance_id, 'Billionaire Romance'),
    (romance_id, 'Sports Romance'),
    (romance_id, 'Military Romance'),
    (romance_id, 'Romantic Suspense'),
    (romance_id, 'Historical Romance'),
    (romance_id, 'Regency Romance'),
    (romance_id, 'Victorian Romance'),
    (romance_id, 'Medieval Romance'),
    (romance_id, 'Western Romance'),
    (romance_id, 'Paranormal Romance'),
    (romance_id, 'Fantasy Romance'),
    (romance_id, 'Sci-Fi Romance'),
    (romance_id, 'Inspirational/Clean Romance'),
    (romance_id, 'LGBTQ+ Romance'),
    (romance_id, 'New Adult Romance'),
    (romance_id, 'YA Romance'),
    (romance_id, 'Second-Chance Romance'),
    (romance_id, 'Enemies-to-Lovers'),
    (romance_id, 'Fake Dating'),
    (romance_id, 'Forbidden Romance'),
    (romance_id, 'Slow Burn'),
    (romance_id, 'Dark/Mafia Romance'),
    (romance_id, 'Erotic Romance');

  -- Historical
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Historical') RETURNING id INTO historical_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (historical_id, 'Family Saga'),
    (historical_id, 'Biographical Historical'),
    (historical_id, 'Military/War Historical'),
    (historical_id, 'Literary Historical'),
    (historical_id, 'Historical Mystery'),
    (historical_id, 'Historical Romance'),
    (historical_id, 'Historical Adventure'),
    (historical_id, 'Alternate History');

  -- Action/Adventure
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Action/Adventure') RETURNING id INTO action_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (action_id, 'Survival'),
    (action_id, 'Expedition'),
    (action_id, 'Sea/Naval'),
    (action_id, 'Pirate/Swashbuckler'),
    (action_id, 'Treasure Hunt'),
    (action_id, 'Lost World'),
    (action_id, 'Pulp Adventure');

  -- Western
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Western') RETURNING id INTO western_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (western_id, 'Classic Western'),
    (western_id, 'Revisionist Western'),
    (western_id, 'Frontier/Settler'),
    (western_id, 'Cattle-Drive'),
    (western_id, 'Outlaw'),
    (western_id, 'Weird Western'),
    (western_id, 'Romance Western');

  -- War/Military
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'War/Military') RETURNING id INTO war_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (war_id, 'Battlefield'),
    (war_id, 'Special Ops'),
    (war_id, 'Naval/Air War'),
    (war_id, 'Home Front'),
    (war_id, 'POW/Escape'),
    (war_id, 'Alternate-History War');

  -- Magical Realism
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Magical Realism & Slipstream') RETURNING id INTO magical_realism_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (magical_realism_id, 'Fabulist'),
    (magical_realism_id, 'Surreal'),
    (magical_realism_id, 'Liminal/Strange');

  -- Speculative
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Speculative') RETURNING id INTO speculative_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (speculative_id, 'Cross-Genre Speculative'),
    (speculative_id, 'Speculative Blends');

  -- Dystopian/Apocalyptic
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Dystopian/Apocalyptic/Post-Apocalyptic') RETURNING id INTO dystopian_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (dystopian_id, 'Plague/Pandemic'),
    (dystopian_id, 'Climate Collapse'),
    (dystopian_id, 'Nuclear'),
    (dystopian_id, 'Techno-Authoritarian'),
    (dystopian_id, 'Social Breakdown'),
    (dystopian_id, 'Survival Rebuilding');

  -- Humor/Satire
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Humor/Satire') RETURNING id INTO humor_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (humor_id, 'Comic Novels'),
    (humor_id, 'Farce'),
    (humor_id, 'Parody'),
    (humor_id, 'Social Satire');

  -- Religious/Inspirational
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Religious/Inspirational') RETURNING id INTO religious_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (religious_id, 'Christian Fiction'),
    (religious_id, 'Faith-Based Romance'),
    (religious_id, 'Allegory');

  -- LGBTQ+
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'LGBTQ+') RETURNING id INTO lgbtq_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (lgbtq_id, 'LGBTQ+ Romance'),
    (lgbtq_id, 'LGBTQ+ Literary'),
    (lgbtq_id, 'LGBTQ+ SFF'),
    (lgbtq_id, 'LGBTQ+ Mystery'),
    (lgbtq_id, 'LGBTQ+ Contemporary');

  -- Young Adult
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Young Adult (YA)') RETURNING id INTO ya_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (ya_id, 'YA Fantasy'),
    (ya_id, 'YA Sci-Fi'),
    (ya_id, 'YA Romance'),
    (ya_id, 'YA Mystery/Thriller'),
    (ya_id, 'YA Contemporary'),
    (ya_id, 'YA Dystopian');

  -- Middle Grade & Children's
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Middle Grade & Children''s') RETURNING id INTO mg_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (mg_id, 'MG Adventure'),
    (mg_id, 'MG Mystery'),
    (mg_id, 'MG Fantasy'),
    (mg_id, 'MG Humorous'),
    (mg_id, 'School Stories'),
    (mg_id, 'Animal Stories'),
    (mg_id, 'Verse Novels'),
    (mg_id, 'Picture Books'),
    (mg_id, 'Early Readers'),
    (mg_id, 'Chapter Books');

  -- ===== BOOKS: NONFICTION =====

  -- Memoir & Autobiography
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Memoir & Autobiography') RETURNING id INTO memoir_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (memoir_id, 'Coming-of-Age Memoir'),
    (memoir_id, 'Celebrity/Artist Memoir'),
    (memoir_id, 'Travel Memoir'),
    (memoir_id, 'Illness/Recovery'),
    (memoir_id, 'Grief Memoir'),
    (memoir_id, 'Addiction Memoir'),
    (memoir_id, 'Creative Life'),
    (memoir_id, 'Hybrid/Lyric Memoir');

  -- Biography
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Biography') RETURNING id INTO biography_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (biography_id, 'Political Biography'),
    (biography_id, 'Historical Figures'),
    (biography_id, 'Arts & Entertainment'),
    (biography_id, 'Business Leaders'),
    (biography_id, 'Sports Biography');

  -- History
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'History') RETURNING id INTO history_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (history_id, 'Ancient History'),
    (history_id, 'Medieval History'),
    (history_id, 'Early Modern'),
    (history_id, 'Modern History'),
    (history_id, 'Microhistory'),
    (history_id, 'Military History'),
    (history_id, 'Cultural History'),
    (history_id, 'Social History'),
    (history_id, 'Economic History'),
    (history_id, 'Regional/National History'),
    (history_id, 'Historiography');

  -- Politics & Current Affairs
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Politics & Current Affairs') RETURNING id INTO politics_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (politics_id, 'Policy'),
    (politics_id, 'International Relations'),
    (politics_id, 'Political Thought'),
    (politics_id, 'Reportage');

  -- True Crime
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'True Crime') RETURNING id INTO true_crime_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (true_crime_id, 'Investigative'),
    (true_crime_id, 'Courtroom/Legal'),
    (true_crime_id, 'Historical Cases'),
    (true_crime_id, 'Forensic');

  -- Science
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Science (Popular Science)') RETURNING id INTO science_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (science_id, 'Physics'),
    (science_id, 'Astronomy'),
    (science_id, 'Biology'),
    (science_id, 'Genetics'),
    (science_id, 'Ecology'),
    (science_id, 'Mathematics'),
    (science_id, 'Computing/AI'),
    (science_id, 'Neuroscience'),
    (science_id, 'Climate Science');

  -- Technology
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Technology') RETURNING id INTO technology_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (technology_id, 'Internet Culture'),
    (technology_id, 'Programming/Engineering'),
    (technology_id, 'Cybersecurity'),
    (technology_id, 'AI/Ethics'),
    (technology_id, 'Gadget History');

  -- Business & Economics
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Business & Economics') RETURNING id INTO business_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (business_id, 'Startups'),
    (business_id, 'Leadership/Management'),
    (business_id, 'Strategy'),
    (business_id, 'Economics/Pop-Econ'),
    (business_id, 'Entrepreneurship'),
    (business_id, 'Marketing'),
    (business_id, 'Productivity/Operations'),
    (business_id, 'Negotiation');

  -- Personal Finance
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Personal Finance') RETURNING id INTO finance_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (finance_id, 'Budgeting'),
    (finance_id, 'Investing'),
    (finance_id, 'FIRE'),
    (finance_id, 'Real Estate'),
    (finance_id, 'Retirement'),
    (finance_id, 'Cryptocurrency');

  -- Self-Help
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Self-Help/Personal Development') RETURNING id INTO selfhelp_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (selfhelp_id, 'Habits'),
    (selfhelp_id, 'Creativity'),
    (selfhelp_id, 'Productivity'),
    (selfhelp_id, 'Relationships'),
    (selfhelp_id, 'Communication'),
    (selfhelp_id, 'Happiness'),
    (selfhelp_id, 'Mindfulness'),
    (selfhelp_id, 'Spirituality (Non-Religious)'),
    (selfhelp_id, 'Confidence');

  -- Health & Fitness
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Health & Fitness') RETURNING id INTO health_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (health_id, 'Nutrition/Diets'),
    (health_id, 'Exercise/Sports Performance'),
    (health_id, 'Sleep'),
    (health_id, 'Mental Health'),
    (health_id, 'Medical Guides');

  -- Psychology
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Psychology') RETURNING id INTO psychology_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (psychology_id, 'Cognitive Psychology'),
    (psychology_id, 'Social Psychology'),
    (psychology_id, 'Behavioral Psychology'),
    (psychology_id, 'Psychotherapy'),
    (psychology_id, 'Pop-Psychology');

  -- Philosophy
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Philosophy') RETURNING id INTO philosophy_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (philosophy_id, 'History of Philosophy'),
    (philosophy_id, 'Applied Ethics'),
    (philosophy_id, 'Logic'),
    (philosophy_id, 'Metaphysics/Epistemology'),
    (philosophy_id, 'Eastern Philosophies'),
    (philosophy_id, 'Popular Philosophy');

  -- Religion & Spirituality
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Religion & Spirituality') RETURNING id INTO religion_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (religion_id, 'Comparative Religion'),
    (religion_id, 'Theology'),
    (religion_id, 'Devotional'),
    (religion_id, 'Inspirational'),
    (religion_id, 'Occult/Esoterica');

  -- Education & Reference
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Education & Reference') RETURNING id INTO education_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (education_id, 'Study Guides'),
    (education_id, 'Test Prep'),
    (education_id, 'Style Manuals'),
    (education_id, 'Writing Craft'),
    (education_id, 'Dictionaries/Encyclopedias');

  -- Writing & Creativity
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Writing & Creativity (Craft)') RETURNING id INTO writing_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (writing_id, 'Fiction Craft'),
    (writing_id, 'Screenwriting'),
    (writing_id, 'Poetry Craft'),
    (writing_id, 'Creativity Process');

  -- Travel
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Travel') RETURNING id INTO travel_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (travel_id, 'Narrative Travelogues'),
    (travel_id, 'Destination Guides'),
    (travel_id, 'Adventure Travel');

  -- Nature & Environment
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Nature & Environment') RETURNING id INTO nature_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (nature_id, 'Nature Writing'),
    (nature_id, 'Conservation'),
    (nature_id, 'Climate'),
    (nature_id, 'Outdoors');

  -- Food & Drink
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Food & Drink') RETURNING id INTO food_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (food_id, 'Cookbooks'),
    (food_id, 'Regional Cuisine'),
    (food_id, 'Technique/Baking'),
    (food_id, 'Food Writing'),
    (food_id, 'Wine/Beer/Spirits');

  -- Arts & Photography
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Arts & Photography') RETURNING id INTO arts_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (arts_id, 'Art History'),
    (arts_id, 'Artist Monographs'),
    (arts_id, 'Design'),
    (arts_id, 'Architecture'),
    (arts_id, 'Photography Collections');

  -- Sports
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Sports') RETURNING id INTO sports_book_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (sports_book_id, 'Athlete Memoir'),
    (sports_book_id, 'History of Sport'),
    (sports_book_id, 'Coaching/How-To'),
    (sports_book_id, 'Analytics');

  -- Home & DIY
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Home & DIY') RETURNING id INTO home_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (home_id, 'Gardening'),
    (home_id, 'Woodworking'),
    (home_id, 'Crafts'),
    (home_id, 'Interior Design');

  -- Humor & Essays
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Humor & Essays') RETURNING id INTO essays_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (essays_id, 'Personal Essays'),
    (essays_id, 'Cultural Criticism'),
    (essays_id, 'Humor Collections');

  -- Music & Film
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Music & Film') RETURNING id INTO music_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (music_id, 'Criticism'),
    (music_id, 'Scene Histories'),
    (music_id, 'Making-Of');

  -- Law & Criminology
  INSERT INTO genres (media_type_id, name) VALUES (book_id, 'Law & Criminology') RETURNING id INTO law_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (law_id, 'Legal Guides'),
    (law_id, 'Policy Analysis'),
    (law_id, 'Criminology');

  -- ===== MANGA =====

  -- Action/Adventure
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Action/Adventure') RETURNING id INTO manga_action_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_action_id, 'Battle Shōnen'),
    (manga_action_id, 'Martial Arts'),
    (manga_action_id, 'Samurai/Chanbara'),
    (manga_action_id, 'Ninja'),
    (manga_action_id, 'Delinquent (Yankii)'),
    (manga_action_id, 'Yakuza'),
    (manga_action_id, 'Heist/Caper');

  -- Fantasy
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Fantasy') RETURNING id INTO manga_fantasy_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_fantasy_id, 'High/Low Fantasy'),
    (manga_fantasy_id, 'Dark Fantasy'),
    (manga_fantasy_id, 'Isekai'),
    (manga_fantasy_id, 'Reincarnation'),
    (manga_fantasy_id, 'Summoned/Transported'),
    (manga_fantasy_id, 'Villainess Route'),
    (manga_fantasy_id, 'Game-System'),
    (manga_fantasy_id, 'Slow-Life Fantasy'),
    (manga_fantasy_id, 'Progression/Cultivation'),
    (manga_fantasy_id, 'Myth/Youkai/Folklore'),
    (manga_fantasy_id, 'Magic School'),
    (manga_fantasy_id, 'Dungeon Crawl'),
    (manga_fantasy_id, 'Monster-Tamer');

  -- Science Fiction
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Science Fiction') RETURNING id INTO manga_scifi_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_scifi_id, 'Mecha/Giant Robot'),
    (manga_scifi_id, 'Real-Robot'),
    (manga_scifi_id, 'Super-Robot'),
    (manga_scifi_id, 'Cyberpunk'),
    (manga_scifi_id, 'Space Opera'),
    (manga_scifi_id, 'Post-Apocalyptic'),
    (manga_scifi_id, 'Time Travel'),
    (manga_scifi_id, 'AI/Android'),
    (manga_scifi_id, 'VRMMO/Game-World'),
    (manga_scifi_id, 'Biopunk');

  -- Horror
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Horror') RETURNING id INTO manga_horror_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_horror_id, 'Psychological Horror'),
    (manga_horror_id, 'Supernatural/Occult'),
    (manga_horror_id, 'Yokai/Urban Legend'),
    (manga_horror_id, 'Body/Guro'),
    (manga_horror_id, 'Cosmic Horror'),
    (manga_horror_id, 'Survival Horror'),
    (manga_horror_id, 'Ghost/Haunted');

  -- Mystery/Detective
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Mystery/Detective') RETURNING id INTO manga_mystery_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_mystery_id, 'Whodunit'),
    (manga_mystery_id, 'School Mystery Club'),
    (manga_mystery_id, 'Thriller/Suspense'),
    (manga_mystery_id, 'Crime Procedural');

  -- Thriller
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Thriller') RETURNING id INTO manga_thriller_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_thriller_id, 'Death Games/Battle Royale'),
    (manga_thriller_id, 'Conspiracy'),
    (manga_thriller_id, 'Spy/Espionage'),
    (manga_thriller_id, 'Political Thriller'),
    (manga_thriller_id, 'Techno-Thriller'),
    (manga_thriller_id, 'Survival');

  -- Romance
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Romance') RETURNING id INTO manga_romance_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_romance_id, 'Rom-Com'),
    (manga_romance_id, 'School Romance'),
    (manga_romance_id, 'Workplace Romance'),
    (manga_romance_id, 'Historical Romance'),
    (manga_romance_id, 'Fantasy Romance'),
    (manga_romance_id, 'Sci-Fi Romance'),
    (manga_romance_id, 'Second-Chance'),
    (manga_romance_id, 'Enemies-to-Lovers'),
    (manga_romance_id, 'Slow Burn'),
    (manga_romance_id, 'Harem'),
    (manga_romance_id, 'Reverse Harem'),
    (manga_romance_id, 'BL/Yaoi'),
    (manga_romance_id, 'GL/Yuri'),
    (manga_romance_id, 'Shōjo-ai/Shōnen-ai'),
    (manga_romance_id, 'Josei Romance');

  -- Slice of Life
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Slice of Life') RETURNING id INTO slice_of_life_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (slice_of_life_id, 'School Life'),
    (slice_of_life_id, 'Club Life'),
    (slice_of_life_id, 'Family/Parenting'),
    (slice_of_life_id, 'Workplace'),
    (slice_of_life_id, 'Neighborhood'),
    (slice_of_life_id, 'Commuting'),
    (slice_of_life_id, 'Pet/Animal'),
    (slice_of_life_id, 'Iyashikei (Healing/Soothing)'),
    (slice_of_life_id, 'Hobby-Centric');

  -- Comedy/Gag
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Comedy/Gag') RETURNING id INTO comedy_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (comedy_id, '4-Koma (Four-Panel)'),
    (comedy_id, 'Parody'),
    (comedy_id, 'Absurdist'),
    (comedy_id, 'Satire'),
    (comedy_id, 'Chibi');

  -- School & Youth
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'School & Youth') RETURNING id INTO school_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (school_id, 'Coming-of-Age'),
    (school_id, 'Delinquents'),
    (school_id, 'Cultural/Sports Festivals'),
    (school_id, 'Student Council'),
    (school_id, 'Dorm Life');

  -- Sports
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Sports') RETURNING id INTO sports_manga_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (sports_manga_id, 'Baseball'),
    (sports_manga_id, 'Soccer/Football'),
    (sports_manga_id, 'Basketball'),
    (sports_manga_id, 'Volleyball'),
    (sports_manga_id, 'Tennis'),
    (sports_manga_id, 'Rugby'),
    (sports_manga_id, 'Swimming'),
    (sports_manga_id, 'Track & Field'),
    (sports_manga_id, 'Boxing'),
    (sports_manga_id, 'MMA/Judo/Karate'),
    (sports_manga_id, 'Cycling'),
    (sports_manga_id, 'Skating'),
    (sports_manga_id, 'E-Sports');

  -- Historical
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Historical') RETURNING id INTO manga_historical_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (manga_historical_id, 'Samurai/Edo'),
    (manga_historical_id, 'Sengoku'),
    (manga_historical_id, 'Bakumatsu/Meiji'),
    (manga_historical_id, 'Taishō/Showa'),
    (manga_historical_id, 'Chinese/Korean Settings'),
    (manga_historical_id, 'Alt-History');

  -- Supernatural/Occult
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Supernatural/Occult') RETURNING id INTO supernatural_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (supernatural_id, 'Exorcists/Onmyōji'),
    (supernatural_id, 'Shrine Maidens'),
    (supernatural_id, 'Yokai Partners'),
    (supernatural_id, 'Grim Reapers'),
    (supernatural_id, 'Occult Detectives');

  -- Magical Girl
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Magical Girl (Mahō Shōjo)') RETURNING id INTO magical_girl_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (magical_girl_id, 'Classic Transformation Teams'),
    (magical_girl_id, 'Dark/Mature Deconstructions'),
    (magical_girl_id, 'Magical Boy Variants');

  -- Music/Idol
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Music/Idol') RETURNING id INTO music_manga_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (music_manga_id, 'Idol Groups'),
    (music_manga_id, 'Bands'),
    (music_manga_id, 'Solo Artists'),
    (music_manga_id, 'Songwriting/Production');

  -- Cooking/Gourmet
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Cooking/Gourmet') RETURNING id INTO cooking_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (cooking_id, 'Restaurant Dramas'),
    (cooking_id, 'Competitive Cooking'),
    (cooking_id, 'Food Truck'),
    (cooking_id, 'Food Science');

  -- Workplace/Profession
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Workplace/Profession') RETURNING id INTO workplace_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (workplace_id, 'Office'),
    (workplace_id, 'Editors/Mangaka'),
    (workplace_id, 'Café/Bar'),
    (workplace_id, 'Crafts'),
    (workplace_id, 'Artisanal Trades'),
    (workplace_id, 'Medicine'),
    (workplace_id, 'Police/Firefighter'),
    (workplace_id, 'Law');

  -- Military/War
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Military/War') RETURNING id INTO military_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (military_id, 'Realistic Campaigns'),
    (military_id, 'Fantastical Campaigns'),
    (military_id, 'Mecha Warfare'),
    (military_id, 'Tactics/Strategy');

  -- Ecchi/Fanservice
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Ecchi/Fanservice') RETURNING id INTO ecchi_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (ecchi_id, 'Rom-Com Ecchi'),
    (ecchi_id, 'Harem Ecchi'),
    (ecchi_id, 'School Life Ecchi');

  -- Seinen/Josei Drama
  INSERT INTO genres (media_type_id, name) VALUES (manga_id, 'Seinen/Josei Drama') RETURNING id INTO seinen_drama_id;
  INSERT INTO subgenres (genre_id, name) VALUES
    (seinen_drama_id, 'Adult Relationships'),
    (seinen_drama_id, 'Career Realism'),
    (seinen_drama_id, 'Psychological Realism');

END $$;
