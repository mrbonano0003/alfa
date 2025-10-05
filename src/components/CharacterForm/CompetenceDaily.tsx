import { X, Plus } from 'lucide-react';

interface CompetenceDailyProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function CompetenceDaily({ formData, setFormData }: CompetenceDailyProps) {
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
      <h3 className="text-lg font-bold text-gray-900 mb-4">Competence & Day-to-Day</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Occupation
          </label>
          <input
            type="text"
            value={formData.occupation || ''}
            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="What do they do for a living?"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Signature Skills
            </label>
            <button
              type="button"
              onClick={() => addToArray('signature_skills')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Skill
            </button>
          </div>
          <div className="space-y-2">
            {(formData.signature_skills || []).map((skill: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => updateArrayItem('signature_skills', index, e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Expert swordsman, Master negotiator..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('signature_skills', index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {(!formData.signature_skills || formData.signature_skills.length === 0) && (
              <p className="text-sm text-gray-500 italic">No skills added yet</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Limiting Factor
          </label>
          <textarea
            value={formData.limiting_factor || ''}
            onChange={(e) => setFormData({ ...formData, limiting_factor: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="What prevents them from being perfect at what they do?"
            rows={2}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Hobbies
            </label>
            <button
              type="button"
              onClick={() => addToArray('hobbies')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Hobby
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.hobbies || []).map((hobby: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-green-50 border border-green-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={hobby}
                  onChange={(e) => updateArrayItem('hobbies', index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-green-800 w-32"
                  placeholder="Hobby..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('hobbies', index)}
                  className="text-green-600 hover:text-green-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Resources
            </label>
            <button
              type="button"
              onClick={() => addToArray('resources')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Resource
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.resources || []).map((resource: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-blue-50 border border-blue-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={resource}
                  onChange={(e) => updateArrayItem('resources', index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-blue-800 w-32"
                  placeholder="Resource..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('resources', index)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Constraints
            </label>
            <button
              type="button"
              onClick={() => addToArray('constraints')}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Constraint
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.constraints || []).map((constraint: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-red-50 border border-red-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={constraint}
                  onChange={(e) => updateArrayItem('constraints', index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-red-800 w-32"
                  placeholder="Constraint..."
                />
                <button
                  type="button"
                  onClick={() => removeArrayItem('constraints', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
