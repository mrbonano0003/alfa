import type { Character } from '../types/character';

export interface CharacterExportData {
  version: string;
  exportedAt: string;
  character: Partial<Character>;
}

export function exportCharacterToJSON(character: Partial<Character>): void {
  const exportData: CharacterExportData = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    character: {
      ...character,
      id: undefined,
      user_id: undefined,
      created_at: undefined,
      updated_at: undefined,
    }
  };

  const jsonString = JSON.stringify(exportData, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${character.name}_${character.last_name}_character.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function validateCharacterImport(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data) {
    errors.push('No data provided');
    return { valid: false, errors };
  }

  if (data.version && typeof data.version !== 'string') {
    errors.push('Invalid version format');
  }

  if (!data.character) {
    errors.push('No character data found');
    return { valid: false, errors };
  }

  const character = data.character;

  if (!character.name || typeof character.name !== 'string') {
    errors.push('Character name is required and must be a string');
  }

  if (character.age !== undefined && typeof character.age !== 'number') {
    errors.push('Age must be a number');
  }

  if (character.traits !== undefined && !Array.isArray(character.traits)) {
    errors.push('Traits must be an array');
  }

  if (character.weaknesses !== undefined && !Array.isArray(character.weaknesses)) {
    errors.push('Weaknesses must be an array');
  }

  return { valid: errors.length === 0, errors };
}

export async function parseCharacterFile(file: File): Promise<{ data: CharacterExportData | null; error: string | null }> {
  try {
    const text = await file.text();
    const data = JSON.parse(text);

    const validation = validateCharacterImport(data);
    if (!validation.valid) {
      return { data: null, error: validation.errors.join(', ') };
    }

    return { data, error: null };
  } catch (error) {
    return { data: null, error: 'Failed to parse JSON file. Please ensure the file is a valid character export.' };
  }
}

export function mergeCharacterData(existing: any, imported: Partial<Character>): any {
  const merged = { ...existing };

  Object.keys(imported).forEach(key => {
    const value = imported[key as keyof Character];
    if (value !== undefined && value !== null) {
      if (Array.isArray(value) && value.length > 0) {
        merged[key] = value;
      } else if (typeof value === 'string' && value.trim() !== '') {
        merged[key] = value;
      } else if (typeof value === 'number') {
        merged[key] = value;
      } else if (typeof value === 'object' && !Array.isArray(value)) {
        merged[key] = value;
      }
    }
  });

  return merged;
}

export function getImportedFieldsList(imported: Partial<Character>): string[] {
  const fields: string[] = [];

  Object.keys(imported).forEach(key => {
    const value = imported[key as keyof Character];
    if (value !== undefined && value !== null) {
      if (Array.isArray(value) && value.length > 0) {
        fields.push(key);
      } else if (typeof value === 'string' && value.trim() !== '') {
        fields.push(key);
      } else if (typeof value === 'number') {
        fields.push(key);
      } else if (typeof value === 'object' && !Array.isArray(value)) {
        fields.push(key);
      }
    }
  });

  return fields;
}
