import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { woundOptions, getRandomItem } from '../../utils/autoFill';

interface WoundsBackstoryProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function WoundsBackstory({ formData, setFormData }: WoundsBackstoryProps) {
  const [woundTypes, setWoundTypes] = useState<any[]>([]);

  useEffect(() => {
    loadWoundTypes();
  }, []);

  const loadWoundTypes = async () => {
    const { data } = await supabase
      .from('wound_types')
      .select('*')
      .order('name');
    if (data) setWoundTypes(data);
  };

  const autoFillSection = () => {
    setFormData({
      ...formData,
      primary_wound: formData.primary_wound || getRandomItem(woundOptions.primaryWounds),
      wound_causer: formData.wound_causer || getRandomItem(woundOptions.woundCausers),
      wound_impact: formData.wound_impact || 'This event shaped their worldview and drives their current actions',
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Wounds & Backstory</h3>
        <button
          type="button"
          onClick={autoFillSection}
          className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm rounded-lg hover:from-blue-700 hover:to-purple-700 flex items-center gap-2 font-medium"
        >
          <Sparkles className="w-4 h-4" />
          Auto-fill Empty
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Wound Type
          </label>
          <select
            value={formData.wound_type || ''}
            onChange={(e) => setFormData({ ...formData, wound_type: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select wound type...</option>
            {woundTypes.map((type) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Wound
          </label>
          <textarea
            value={formData.primary_wound || ''}
            onChange={(e) => setFormData({ ...formData, primary_wound: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe the traumatic or formative event..."
            rows={3}
            maxLength={500}
          />
          <p className="text-xs text-gray-500 mt-1">{formData.primary_wound?.length || 0}/500</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Who/What Caused It
          </label>
          <input
            type="text"
            value={formData.wound_causer || ''}
            onChange={(e) => setFormData({ ...formData, wound_causer: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Person, event, or circumstance..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            How It Impacts Them Now
          </label>
          <textarea
            value={formData.wound_impact || ''}
            onChange={(e) => setFormData({ ...formData, wound_impact: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="How does this wound affect their current behavior and choices?"
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
