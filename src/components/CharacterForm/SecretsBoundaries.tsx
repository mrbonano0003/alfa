import { X, Plus, Lock } from 'lucide-react';

interface SecretsBoundariesProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function SecretsBoundaries({ formData, setFormData }: SecretsBoundariesProps) {
  const addBoundary = () => {
    const current = formData.boundaries || [];
    setFormData({ ...formData, boundaries: [...current, ''] });
  };

  const updateBoundary = (index: number, value: string) => {
    const current = [...(formData.boundaries || [])];
    current[index] = value;
    setFormData({ ...formData, boundaries: current });
  };

  const removeBoundary = (index: number) => {
    const current = formData.boundaries || [];
    setFormData({ ...formData, boundaries: current.filter((_: any, i: number) => i !== index) });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lock className="w-5 h-5 text-red-600" />
        <h3 className="text-lg font-bold text-gray-900">Secrets & Boundaries</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Personal Secret
          </label>
          <textarea
            value={formData.personal_secret || ''}
            onChange={(e) => setFormData({ ...formData, personal_secret: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-red-50"
            placeholder="What are they hiding? What would destroy them if revealed?"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Public Facade
          </label>
          <input
            type="text"
            value={formData.public_facade || ''}
            onChange={(e) => setFormData({ ...formData, public_facade: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="How do they want others to see them?"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Boundaries / Lines They Won't Cross
            </label>
            <button
              type="button"
              onClick={addBoundary}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Boundary
            </button>
          </div>
          <div className="space-y-2">
            {(formData.boundaries || []).map((boundary: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={boundary}
                  onChange={(e) => updateBoundary(index, e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Won't harm innocents, Never lies to family..."
                />
                <button
                  type="button"
                  onClick={() => removeBoundary(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {(!formData.boundaries || formData.boundaries.length === 0) && (
              <p className="text-sm text-gray-500 italic">No boundaries added</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
