import { useState, useEffect } from 'react';
import { Plus, Trash2, Users } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Relationship {
  id?: string;
  relationship_type_id: string;
  name: string;
  dynamic?: string;
  trust_level: number;
  conflict_level: number;
  obligation?: string;
}

interface RelationshipsWebProps {
  relationships: Relationship[];
  setRelationships: (rels: Relationship[]) => void;
}

export function RelationshipsWeb({ relationships, setRelationships }: RelationshipsWebProps) {
  const [relationshipTypes, setRelationshipTypes] = useState<any[]>([]);

  useEffect(() => {
    loadRelationshipTypes();
  }, []);

  const loadRelationshipTypes = async () => {
    const { data } = await supabase
      .from('relationship_types')
      .select('*')
      .order('name');
    if (data) setRelationshipTypes(data);
  };

  const addRelationship = () => {
    setRelationships([
      ...relationships,
      {
        relationship_type_id: '',
        name: '',
        trust_level: 50,
        conflict_level: 50,
      },
    ]);
  };

  const updateRelationship = (index: number, field: string, value: any) => {
    const updated = [...relationships];
    updated[index] = { ...updated[index], [field]: value };
    setRelationships(updated);
  };

  const removeRelationship = (index: number) => {
    setRelationships(relationships.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-900">Relationships Web</h3>
        </div>
        <button
          type="button"
          onClick={addRelationship}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Relationship
        </button>
      </div>

      {relationships.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No relationships added yet</p>
          <p className="text-sm mt-1">Click "Add Relationship" to start building your character's network</p>
        </div>
      ) : (
        <div className="space-y-4">
          {relationships.map((rel, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Relationship Type
                    </label>
                    <select
                      value={rel.relationship_type_id}
                      onChange={(e) => updateRelationship(index, 'relationship_type_id', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select type...</option>
                      {relationshipTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={rel.name}
                      onChange={(e) => updateRelationship(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="Character name..."
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeRelationship(index)}
                  className="ml-3 p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-gray-700">
                      Trust Level
                    </label>
                    <span className="text-xs font-semibold text-blue-600">{rel.trust_level}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rel.trust_level}
                    onChange={(e) => updateRelationship(index, 'trust_level', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${rel.trust_level}%, #e5e7eb ${rel.trust_level}%, #e5e7eb 100%)`
                    }}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-gray-700">
                      Conflict Level
                    </label>
                    <span className="text-xs font-semibold text-red-600">{rel.conflict_level}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rel.conflict_level}
                    onChange={(e) => updateRelationship(index, 'conflict_level', parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #ef4444 0%, #ef4444 ${rel.conflict_level}%, #e5e7eb ${rel.conflict_level}%, #e5e7eb 100%)`
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Dynamic / Obligation
                  </label>
                  <input
                    type="text"
                    value={rel.obligation || ''}
                    onChange={(e) => updateRelationship(index, 'obligation', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Owes them a favor, sworn enemies, unrequited love..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
