import { X, Plus } from 'lucide-react';

interface AppearanceProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function Appearance({ formData, setFormData }: AppearanceProps) {
  const addToArray = (field: string) => {
    const current = formData[field] || [];
    setFormData({ ...formData, [field]: [...current, ''] });
  };

  const updateArrayItem = (field: string, index: number, value: string) => {
    const current = [...(formData[field] || [])];
    current[index] = value;
    setFormData({ ...formData, [field]: current });
  };

  const removeArrayItem = (field: string, index: number) => {
    const current = formData[field] || [];
    setFormData({ ...formData, [field]: current.filter((_: any, i: number) => i !== index) });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Appearance</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Silhouette / Build
          </label>
          <select
            value={formData.silhouette || ''}
            onChange={(e) => setFormData({ ...formData, silhouette: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select build...</option>
            <option value="Petite and delicate">Petite and delicate</option>
            <option value="Average height, athletic">Average height, athletic</option>
            <option value="Tall and lean">Tall and lean</option>
            <option value="Stocky and muscular">Stocky and muscular</option>
            <option value="Imposing and broad">Imposing and broad</option>
            <option value="Lanky and awkward">Lanky and awkward</option>
            <option value="Curvy and confident">Curvy and confident</option>
            <option value="Willowy and graceful">Willowy and graceful</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Defining Features
            </label>
            <button
              type="button"
              onClick={() => addToArray('defining_features')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Feature
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.defining_features || []).map((feature: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-teal-50 border border-teal-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => updateArrayItem('defining_features', index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-teal-800 w-40"
                  placeholder="e.g., Scar on left cheek..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('defining_features', index)}
                  className="text-teal-600 hover:text-teal-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {(!formData.defining_features || formData.defining_features.length === 0) && (
              <p className="text-sm text-gray-500 italic">e.g., piercing blue eyes, weathered hands, distinctive tattoo</p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Style Keywords
            </label>
            <button
              type="button"
              onClick={() => addToArray('style_keywords')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Keyword
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.style_keywords || []).map((keyword: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-violet-50 border border-violet-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => updateArrayItem('style_keywords', index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-violet-800 w-32"
                  placeholder="e.g., rugged..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('style_keywords', index)}
                  className="text-violet-600 hover:text-violet-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {(!formData.style_keywords || formData.style_keywords.length === 0) && (
              <p className="text-sm text-gray-500 italic">e.g., elegant, rugged, eccentric, minimalist</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
