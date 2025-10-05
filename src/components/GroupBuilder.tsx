import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { Users, Plus, X, Link2, Save, Loader, Search, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface GroupBuilderProps {
  user?: User;
  onComplete?: () => void;
}

interface Character {
  id: string;
  name: string;
  last_name: string;
  age: number;
  sex: string;
  traits: string[];
  role: string;
}

interface GroupMember {
  character: Character;
  role?: string;
}

interface Relationship {
  from_character_id: string;
  to_character_id: string;
  relationship_type: string;
  description: string;
}

const relationshipTypes = [
  'Ally', 'Friend', 'Close Friend', 'Family', 'Sibling', 'Parent-Child',
  'Romantic Interest', 'Lover', 'Spouse', 'Mentor', 'Student', 'Rival',
  'Enemy', 'Nemesis', 'Acquaintance', 'Colleague', 'Superior', 'Subordinate'
];

export function GroupBuilder({ user, onComplete }: GroupBuilderProps) {
  const [step, setStep] = useState<'details' | 'members' | 'relationships'>('details');
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [selectedMembers, setSelectedMembers] = useState<GroupMember[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCharacters();
  }, [user]);

  const loadCharacters = async () => {
    setLoading(true);
    const query = supabase
      .from('characters')
      .select('id, name, last_name, age, sex, traits, role')
      .order('created_at', { ascending: false });

    if (user) {
      query.eq('user_id', user.id);
    }

    const { data } = await query;
    if (data) setAllCharacters(data);
    setLoading(false);
  };

  const toggleMember = (character: Character) => {
    const exists = selectedMembers.find(m => m.character.id === character.id);
    if (exists) {
      setSelectedMembers(selectedMembers.filter(m => m.character.id !== character.id));
      setRelationships(relationships.filter(
        r => r.from_character_id !== character.id && r.to_character_id !== character.id
      ));
    } else {
      setSelectedMembers([...selectedMembers, { character }]);
    }
  };

  const updateRelationship = (fromId: string, toId: string, type: string, description: string) => {
    const existing = relationships.find(
      r => r.from_character_id === fromId && r.to_character_id === toId
    );

    if (existing) {
      setRelationships(relationships.map(r =>
        r.from_character_id === fromId && r.to_character_id === toId
          ? { ...r, relationship_type: type, description }
          : r
      ));
    } else {
      setRelationships([...relationships, {
        from_character_id: fromId,
        to_character_id: toId,
        relationship_type: type,
        description
      }]);
    }
  };

  const handleSave = async () => {
    if (!groupName.trim()) {
      setError('Group name is required');
      return;
    }

    if (selectedMembers.length < 2) {
      setError('Please add at least 2 characters to the group');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const { data: group, error: groupError } = await supabase
        .from('groups')
        .insert({
          name: groupName,
          description: groupDescription,
          user_id: user?.id || '00000000-0000-0000-0000-000000000000'
        })
        .select()
        .single();

      if (groupError) throw groupError;

      const memberInserts = selectedMembers.map(m => ({
        group_id: group.id,
        character_id: m.character.id
      }));

      const { error: membersError } = await supabase
        .from('group_members')
        .insert(memberInserts);

      if (membersError) throw membersError;

      if (relationships.length > 0) {
        const relationshipInserts = relationships.map(r => ({
          group_id: group.id,
          from_character_id: r.from_character_id,
          to_character_id: r.to_character_id,
          relationship_type: r.relationship_type,
          description: r.description
        }));

        const { error: relError } = await supabase
          .from('group_relationships')
          .insert(relationshipInserts);

        if (relError) throw relError;
      }

      alert('Group saved successfully!');
      if (onComplete) onComplete();
    } catch (err: any) {
      setError(err.message || 'Failed to save group');
    } finally {
      setSaving(false);
    }
  };

  const filteredCharacters = allCharacters.filter(char =>
    `${char.name} ${char.last_name}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRelationship = (fromId: string, toId: string) => {
    return relationships.find(r => r.from_character_id === fromId && r.to_character_id === toId);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8" />
            <h2 className="text-3xl font-bold">Group Builder</h2>
          </div>
          <p className="text-amber-50">Create character groups and define their relationships</p>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={() => setStep('details')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                step === 'details'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm">1</span>
              Details
            </button>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <button
              onClick={() => setStep('members')}
              disabled={!groupName}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                step === 'members'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm">2</span>
              Members
            </button>
            <ArrowRight className="w-5 h-5 text-gray-400" />
            <button
              onClick={() => setStep('relationships')}
              disabled={selectedMembers.length < 2}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                step === 'relationships'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm">3</span>
              Relationships
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {step === 'details' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="e.g., The Fellowship, Avengers, Study Group"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={groupDescription}
                  onChange={(e) => setGroupDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="What brings this group together? What is their purpose?"
                  rows={4}
                />
              </div>

              <button
                onClick={() => setStep('members')}
                disabled={!groupName}
                className="w-full bg-amber-600 text-white py-3 rounded-lg font-medium hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Select Members
              </button>
            </div>
          )}

          {step === 'members' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Select Group Members</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedMembers.length} member{selectedMembers.length !== 1 ? 's' : ''} selected
                  </p>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 w-64"
                    placeholder="Search characters..."
                  />
                </div>
              </div>

              {selectedMembers.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-amber-900 mb-2">Selected Members:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedMembers.map(m => (
                      <div key={m.character.id} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-amber-300">
                        <span className="text-sm font-medium text-gray-900">
                          {m.character.name} {m.character.last_name}
                        </span>
                        <button
                          onClick={() => toggleMember(m.character)}
                          className="p-0.5 hover:bg-red-100 rounded"
                        >
                          <X className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="col-span-2 text-center py-12">
                    <Loader className="w-8 h-8 animate-spin text-amber-600 mx-auto" />
                  </div>
                ) : filteredCharacters.length === 0 ? (
                  <div className="col-span-2 text-center py-12">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">No characters found</p>
                  </div>
                ) : (
                  filteredCharacters.map(char => {
                    const isSelected = selectedMembers.some(m => m.character.id === char.id);
                    return (
                      <button
                        key={char.id}
                        onClick={() => toggleMember(char)}
                        className={`text-left p-4 border-2 rounded-lg transition-all ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-900">
                            {char.name} {char.last_name}
                          </h4>
                          {isSelected && (
                            <div className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          {char.age} years • {char.sex} • {char.role === 'main' ? 'Main' : 'Secondary'}
                        </p>
                        {char.traits.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {char.traits.slice(0, 3).map((trait, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                                {trait}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('details')}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('relationships')}
                  disabled={selectedMembers.length < 2}
                  className="flex-1 bg-amber-600 text-white py-3 rounded-lg font-medium hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next: Define Relationships
                </button>
              </div>
            </div>
          )}

          {step === 'relationships' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Define Relationships</h3>
                <p className="text-sm text-gray-600">
                  Describe how each character relates to the others (optional but recommended)
                </p>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {selectedMembers.map((fromMember, fromIdx) => (
                  <div key={fromMember.character.id}>
                    {selectedMembers.slice(fromIdx + 1).map(toMember => {
                      const rel = getRelationship(fromMember.character.id, toMember.character.id);
                      return (
                        <div key={toMember.character.id} className="border border-gray-200 rounded-lg p-4 mb-3">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="font-medium text-gray-900">
                              {fromMember.character.name} {fromMember.character.last_name}
                            </span>
                            <Link2 className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">
                              {toMember.character.name} {toMember.character.last_name}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Relationship Type
                              </label>
                              <select
                                value={rel?.relationship_type || ''}
                                onChange={(e) => updateRelationship(
                                  fromMember.character.id,
                                  toMember.character.id,
                                  e.target.value,
                                  rel?.description || ''
                                )}
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                              >
                                <option value="">Select type...</option>
                                {relationshipTypes.map(type => (
                                  <option key={type} value={type}>{type}</option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Description
                              </label>
                              <input
                                type="text"
                                value={rel?.description || ''}
                                onChange={(e) => updateRelationship(
                                  fromMember.character.id,
                                  toMember.character.id,
                                  rel?.relationship_type || 'Acquaintance',
                                  e.target.value
                                )}
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
                                placeholder="Brief description..."
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('members')}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50"
                >
                  Back
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-lg font-bold hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Saving Group...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Group
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
