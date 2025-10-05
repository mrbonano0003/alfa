import { useState } from 'react';
import { User } from '@supabase/supabase-js';
import { Save, Loader, Upload } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { MotivationStakes } from './MotivationStakes';
import { WoundsBackstory } from './WoundsBackstory';
import { RelationshipsWeb } from './RelationshipsWeb';
import { CompetenceDaily } from './CompetenceDaily';
import { VoiceMannerisms } from './VoiceMannerisms';
import { Appearance } from './Appearance';
import { CultureContext } from './CultureContext';
import { ArcRole } from './ArcRole';
import { ConflictTriangle } from './ConflictTriangle';
import { SecretsBoundaries } from './SecretsBoundaries';
import { GenrePacks } from './GenrePacks';
import { AIGeneration } from './AIGeneration';
import { CharacterImportModal } from '../CharacterImportModal';
import { mergeCharacterData } from '../../utils/characterImportExport';

interface CharacterFormProps {
  user?: User;
  onComplete?: () => void;
  initialData?: any;
}

export function CharacterForm({ user, onComplete, initialData }: CharacterFormProps) {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    last_name: '',
    age: 25,
    sex: 'Male',
    traits: [],
    weaknesses: [],
    worldview_idealist: 50,
    worldview_loyal: 50,
    worldview_cautious: 50,
    power_level: 1,
    risk_tolerance: 50,
    exaggeration_level: 50,
    languages: [],
  });

  const [relationships, setRelationships] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importedFields, setImportedFields] = useState<string[]>([]);

  const handleSave = async () => {
    if (!formData.name || !formData.last_name) {
      setError('First name and last name are required');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const characterData = {
        ...formData,
        user_id: user?.id || '00000000-0000-0000-0000-000000000000',
      };

      const { data: savedCharacter, error: saveError } = await supabase
        .from('characters')
        .insert(characterData)
        .select()
        .single();

      if (saveError) throw saveError;

      if (savedCharacter && relationships.length > 0) {
        const relationshipsToSave = relationships.map(rel => ({
          ...rel,
          character_id: savedCharacter.id,
        }));

        await supabase
          .from('character_relationships')
          .insert(relationshipsToSave);
      }

      setSuccess(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to save character');
    } finally {
      setSaving(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleImport = (importedData: any) => {
    const merged = mergeCharacterData(formData, importedData);
    setFormData(merged);
    setImportedFields(Object.keys(importedData).filter(key => importedData[key] !== undefined && importedData[key] !== null));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {showImportModal && (
        <CharacterImportModal
          onImport={handleImport}
          onClose={() => setShowImportModal(false)}
        />
      )}

      <div className="bg-white rounded-xl shadow-lg">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 rounded-t-xl">
          <div className="px-8 py-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Comprehensive Character Builder</h2>
                <p className="text-gray-600 mt-1">Build a deeply detailed character with AI assistance</p>
              </div>
              <button
                onClick={() => setShowImportModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg font-medium hover:from-green-700 hover:to-teal-700 flex items-center gap-2 shadow-lg"
              >
                <Upload className="w-4 h-4" />
                Import Character
              </button>
            </div>

            {importedFields.length > 0 && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800 font-medium">
                  Character imported! {importedFields.length} fields pre-filled
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
              <button type="button" onClick={() => scrollToSection('motivation')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Motivation
              </button>
              <button type="button" onClick={() => scrollToSection('wounds')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Wounds
              </button>
              <button type="button" onClick={() => scrollToSection('relationships')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Relationships
              </button>
              <button type="button" onClick={() => scrollToSection('competence')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Competence
              </button>
              <button type="button" onClick={() => scrollToSection('voice')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Voice
              </button>
              <button type="button" onClick={() => scrollToSection('appearance')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Appearance
              </button>
              <button type="button" onClick={() => scrollToSection('culture')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Culture
              </button>
              <button type="button" onClick={() => scrollToSection('arc')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Arc
              </button>
              <button type="button" onClick={() => scrollToSection('conflict')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Conflict
              </button>
              <button type="button" onClick={() => scrollToSection('secrets')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Secrets
              </button>
              <button type="button" onClick={() => scrollToSection('genre')} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full">
                Genre Packs
              </button>
              <button type="button" onClick={() => scrollToSection('ai')} className="px-3 py-1 text-xs bg-gradient-to-r from-purple-100 to-blue-100 hover:from-purple-200 hover:to-blue-200 rounded-full font-medium">
                AI Generation
              </button>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-800 font-medium">Character saved successfully!</p>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Character's first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Character's last name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sex</label>
                <select
                  value={formData.sex}
                  onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>
          </div>

          <div id="motivation">
            <MotivationStakes formData={formData} setFormData={setFormData} />
          </div>

          <div id="wounds">
            <WoundsBackstory formData={formData} setFormData={setFormData} />
          </div>

          <div id="relationships">
            <RelationshipsWeb relationships={relationships} setRelationships={setRelationships} />
          </div>

          <div id="competence">
            <CompetenceDaily formData={formData} setFormData={setFormData} />
          </div>

          <div id="voice">
            <VoiceMannerisms formData={formData} setFormData={setFormData} />
          </div>

          <div id="appearance">
            <Appearance formData={formData} setFormData={setFormData} />
          </div>

          <div id="culture">
            <CultureContext formData={formData} setFormData={setFormData} />
          </div>

          <div id="arc">
            <ArcRole formData={formData} setFormData={setFormData} />
          </div>

          <div id="conflict">
            <ConflictTriangle formData={formData} setFormData={setFormData} />
          </div>

          <div id="secrets">
            <SecretsBoundaries formData={formData} setFormData={setFormData} />
          </div>

          <div id="genre">
            <GenrePacks formData={formData} setFormData={setFormData} />
          </div>

          <div id="ai">
            <AIGeneration formData={formData} setFormData={setFormData} userId={user?.id} />
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 mt-6">
            <button
              onClick={handleSave}
              disabled={saving || success}
              className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
            >
              {saving ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  Saving Character...
                </>
              ) : success ? (
                <>
                  <Save className="w-6 h-6" />
                  Character Saved!
                </>
              ) : (
                <>
                  <Save className="w-6 h-6" />
                  Save Character
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
