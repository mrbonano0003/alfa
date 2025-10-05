export const motivationOptions = {
  coreGoals: [
    'Seek revenge for a past wrong',
    'Protect loved ones at all costs',
    'Discover the truth about their origins',
    'Prove their worth to society',
    'Gain power or influence',
    'Find redemption for past mistakes',
    'Save their world from destruction',
    'Master a particular skill or craft',
    'Build a legacy',
    'Break free from oppression',
  ],
  deepNeeds: [
    'To be loved and accepted',
    'To feel safe and secure',
    'To prove their competence',
    'To belong to something greater',
    'To have control over their life',
    'To be recognized for their talents',
    'To make a meaningful difference',
    'To understand their purpose',
  ],
  greatestFears: [
    'Being abandoned by those they love',
    'Losing control of their life',
    'Failing those who depend on them',
    'Being exposed as a fraud',
    'Repeating their past mistakes',
    'Becoming like their antagonist',
    'Losing their identity',
    'Dying without making an impact',
  ],
  stakesFailure: [
    'Their loved ones will die',
    'Their world will fall into chaos',
    'They will become the villain they feared',
    'Everything they built will crumble',
    'An innocent will suffer',
    'The truth will remain hidden forever',
    'Evil will triumph permanently',
  ],
};

export const woundOptions = {
  primaryWounds: [
    'Betrayed by a trusted mentor',
    'Witnessed a tragic death',
    'Abandoned by family',
    'Failed to save someone important',
    'Falsely accused and punished',
    'Lost everything in a disaster',
    'Betrayed someone they loved',
    'Forced to make an impossible choice',
  ],
  woundCausers: [
    'A parent or guardian',
    'A close friend',
    'A romantic partner',
    'A mentor or teacher',
    'A rival or enemy',
    'Society or government',
    'Themselves',
    'A natural disaster',
  ],
};

export const occupations = [
  'Detective', 'Doctor', 'Engineer', 'Teacher', 'Artist', 'Soldier',
  'Scientist', 'Merchant', 'Politician', 'Craftsperson', 'Scholar',
  'Athlete', 'Pilot', 'Hacker', 'Spy', 'Assassin', 'Thief', 'Guard',
  'Farmer', 'Chef', 'Musician', 'Writer', 'Explorer', 'Bounty Hunter',
];

export const signatureSkills = [
  'Hand-to-hand combat', 'Marksmanship', 'Hacking', 'Persuasion',
  'Stealth', 'Investigation', 'Medicine', 'Engineering', 'Magic',
  'Strategy', 'Diplomacy', 'Intimidation', 'Survival', 'Piloting',
  'Forgery', 'Lock-picking', 'Tracking', 'Alchemy', 'Performance',
];

export const hobbies = [
  'Reading', 'Gaming', 'Collecting', 'Cooking', 'Gardening', 'Sports',
  'Music', 'Art', 'Writing', 'Hiking', 'Photography', 'Crafting',
  'Meditation', 'Dancing', 'Martial arts', 'Chess', 'Stargazing',
];

export const speechStyles = [
  'Formal and precise',
  'Casual and relaxed',
  'Cryptic and mysterious',
  'Blunt and direct',
  'Sarcastic and witty',
  'Poetic and flowery',
  'Technical and analytical',
  'Warm and encouraging',
  'Cold and detached',
  'Humorous and lighthearted',
];

export const verbalTics = [
  'Clears throat often',
  'Says "you know" frequently',
  'Ends sentences with "yeah?"',
  'Hums while thinking',
  'Repeats last word',
  'Uses elaborate metaphors',
  'Quotes literature',
  'Switches languages mid-sentence',
  'Long pauses before speaking',
  'Laughs nervously',
];

export const bodyLanguageOptions = [
  'Stands with arms crossed',
  'Makes intense eye contact',
  'Avoids eye contact',
  'Fidgets with hands',
  'Perfectly still and composed',
  'Gestures wildly while talking',
  'Touches face when nervous',
  'Paces when thinking',
  'Leans in when interested',
  'Maintains distance from others',
];

export const silhouettes = [
  'Tall and imposing',
  'Short and stocky',
  'Lean and athletic',
  'Thin and wiry',
  'Broad-shouldered',
  'Curvy and graceful',
  'Muscular and powerful',
  'Slender and elegant',
  'Average and unremarkable',
  'Distinctive and memorable',
];

export const definingFeatures = [
  'Piercing eyes',
  'Strong jawline',
  'Distinctive scar',
  'Unusual hair color',
  'Prominent tattoos',
  'Striking height',
  'Unique birthmark',
  'Mechanical augmentation',
  'Expressive eyebrows',
  'Graceful movements',
  'Calloused hands',
  'Weathered skin',
];

export const styleKeywords = [
  'Practical', 'Elegant', 'Rugged', 'Minimal', 'Flashy', 'Dark',
  'Colorful', 'Professional', 'Casual', 'Eccentric', 'Military',
  'Traditional', 'Modern', 'Punk', 'Gothic', 'Athletic',
];

export const educationLevels = [
  'No formal education',
  'Basic education',
  'High school equivalent',
  'Technical training',
  'College education',
  'Advanced degree',
  'Self-taught expert',
  'Elite private education',
  'Military academy',
  'Apprenticeship',
];

export const socioeconomicBackgrounds = [
  'Extreme poverty',
  'Working class',
  'Middle class',
  'Upper middle class',
  'Wealthy elite',
  'Old money aristocracy',
  'New money',
  'Fallen from wealth',
  'Rising in status',
];

export const arcTypes = [
  'Redemption Arc',
  'Corruption Arc',
  'Coming of Age',
  'Fall from Grace',
  'Rise to Power',
  'Self-Discovery',
  'Revenge to Forgiveness',
  'Isolation to Connection',
  'Coward to Hero',
  'Static Character',
];

export const conflictTypes = [
  'A powerful enemy',
  'A corrupt organization',
  'Internal demons',
  'Societal prejudice',
  'Natural disaster',
  'Technological threat',
  'Supernatural force',
  'Political intrigue',
  'Criminal underworld',
  'Personal rivalry',
];

export function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function getRandomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
