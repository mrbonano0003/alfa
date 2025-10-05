import { X, Plus, Globe } from 'lucide-react';

interface Language {
  language: string;
  fluency: string;
}

interface CultureContextProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function CultureContext({ formData, setFormData }: CultureContextProps) {
  const languages: Language[] = formData.languages || [];

  const addLanguage = () => {
    const updated = [...languages, { language: '', fluency: 'Fluent' }];
    setFormData({ ...formData, languages: updated });
  };

  const updateLanguage = (index: number, field: 'language' | 'fluency', value: string) => {
    const updated = [...languages];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, languages: updated });
  };

  const removeLanguage = (index: number) => {
    setFormData({ ...formData, languages: languages.filter((_, i) => i !== index) });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold text-gray-900">Culture & Context</h3>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Languages
            </label>
            <button
              type="button"
              onClick={addLanguage}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Language
            </button>
          </div>
          <div className="space-y-2">
            {languages.map((lang, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={lang.language}
                  onChange={(e) => updateLanguage(index, 'language', e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Language name..."
                />
                <select
                  value={lang.fluency}
                  onChange={(e) => updateLanguage(index, 'fluency', e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Native">Native</option>
                  <option value="Fluent">Fluent</option>
                  <option value="Conversational">Conversational</option>
                  <option value="Basic">Basic</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeLanguage(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            {languages.length === 0 && (
              <p className="text-sm text-gray-500 italic">No languages added</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Education
          </label>
          <input
            type="text"
            value={formData.education || ''}
            onChange={(e) => setFormData({ ...formData, education: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., PhD in Physics, High school dropout, Self-taught..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Socioeconomic Background
          </label>
          <select
            value={formData.socioeconomic_background || ''}
            onChange={(e) => setFormData({ ...formData, socioeconomic_background: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select background...</option>
            <option value="Wealthy elite">Wealthy elite</option>
            <option value="Upper middle class">Upper middle class</option>
            <option value="Middle class">Middle class</option>
            <option value="Working class">Working class</option>
            <option value="Poverty">Poverty</option>
            <option value="Street orphan">Street orphan</option>
            <option value="Royalty">Royalty</option>
            <option value="Nomadic/Tribal">Nomadic/Tribal</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Faith / Philosophy
          </label>
          <input
            type="text"
            value={formData.faith_philosophy || ''}
            onChange={(e) => setFormData({ ...formData, faith_philosophy: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Religious beliefs, spiritual practices, or philosophical outlook..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hometown
            </label>
            <input
              type="text"
              value={formData.hometown || ''}
              onChange={(e) => setFormData({ ...formData, hometown: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Where they grew up..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Residence
            </label>
            <input
              type="text"
              value={formData.current_residence || ''}
              onChange={(e) => setFormData({ ...formData, current_residence: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Where they live now..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
