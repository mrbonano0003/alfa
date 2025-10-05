export interface Character {
  id?: string;
  user_id?: string;
  name: string;
  last_name?: string;
  age?: number;
  sex?: string;
  sexuality?: string;
  nationality?: string;
  origin_location?: string;
  role?: string;
  is_main_character?: boolean;
  location_type?: string;
  location_name?: string;
  traits: string[];
  weaknesses: string[];
  media_type_id?: string;
  genre_id?: string;
  subgenre_id?: string;

  // Motivation & Stakes
  core_goal?: string;
  deep_need?: string;
  greatest_fear?: string;
  stakes_failure?: string;
  lie_believed?: string;

  // Wound/Backstory
  primary_wound?: string;
  wound_causer?: string;
  wound_impact?: string;

  // Competence
  occupation?: string;
  signature_skills?: string[];
  limiting_factor?: string;
  hobbies?: string[];
  resources?: string[];
  constraints?: string[];

  // Voice & Mannerisms
  speech_style?: string;
  verbal_tics?: string[];
  body_language?: string;
  worldview_idealist?: number;
  worldview_loyal?: number;
  worldview_cautious?: number;

  // Appearance
  silhouette?: string;
  defining_features?: string[];
  style_keywords?: string[];

  // Culture & Context
  languages?: Array<{language: string; fluency: string}>;
  education?: string;
  socioeconomic_background?: string;
  faith_philosophy?: string;
  hometown?: string;
  current_residence?: string;

  // Arc & Role
  arc_type?: string;
  starting_beat?: string;
  end_state?: string;

  // Conflict Triangle
  primary_obstacle?: string;
  ticking_clock?: string;
  moral_dilemma?: string;

  // Secrets & Boundaries
  personal_secret?: string;
  public_facade?: string;
  boundaries?: string[];

  // Genre-specific (SFF/Progression)
  class_path?: string;
  affinity?: string;
  power_source?: string;
  power_level?: number;
  power_cap?: string;
  side_effects?: string;
  items_relics?: Array<{name: string; tier: string; drawback: string}>;
  familiar_companion?: string;

  // Mystery/Thriller
  method_specialty?: string;
  risk_tolerance?: number;
  legal_exposure?: string;

  // Romance
  love_language?: string;
  attachment_style?: string;
  dealbreakers?: string[];

  // Manga-specific
  demographic?: string;
  team_role?: string;
  signature_move?: string;
  exaggeration_level?: number;

  // AI Generation
  ai_backstory?: string;
  ai_image_url?: string;
  ai_generated_at?: string;

  created_at?: string;
  updated_at?: string;
}

export interface CharacterRelationship {
  id?: string;
  character_id: string;
  relationship_type_id: string;
  name: string;
  dynamic?: string;
  trust_level?: number;
  conflict_level?: number;
  obligation?: string;
}
