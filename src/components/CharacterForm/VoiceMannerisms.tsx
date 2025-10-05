import { X, Plus } from 'lucide-react';

interface VoiceMannerismsProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function VoiceMannerisms({ formData, setFormData }: VoiceMannerismsProps) {
  const addVerbalTic = () => {
    const current = formData.verbal_tics || [];
    setFormData({ ...formData, verbal_tics: [...current, ''] });
  };

  const updateVerbalTic = (index: number, value: string) => {
    const current = [...(formData.verbal_tics || [])];
    current[index] = value;
    setFormData({ ...formData, verbal_tics: current });
  };

  const removeVerbalTic = (index: number) => {
    const current = formData.verbal_tics || [];
    setFormData({ ...formData, verbal_tics: current.filter((_: any, i: number) => i !== index) });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Voice & Mannerisms</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Speech Style
          </label>
          <select
            value={formData.speech_style || ''}
            onChange={(e) => setFormData({ ...formData, speech_style: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select style...</option>
            <option value="Formal and articulate">Formal and articulate</option>
            <option value="Casual and relaxed">Casual and relaxed</option>
            <option value="Terse and blunt">Terse and blunt</option>
            <option value="Flowery and verbose">Flowery and verbose</option>
            <option value="Sarcastic and witty">Sarcastic and witty</option>
            <option value="Nervous and stuttering">Nervous and stuttering</option>
            <option value="Poetic and metaphorical">Poetic and metaphorical</option>
            <option value="Street slang">Street slang</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Verbal Tics
            </label>
            <button
              type="button"
              onClick={addVerbalTic}
              className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              Add Tic
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(formData.verbal_tics || []).map((tic: string, index: number) => (
              <div key={index} className="flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
                <input
                  type="text"
                  value={tic}
                  onChange={(e) => updateVerbalTic(index, e.target.value)}
                  className="bg-transparent border-none focus:outline-none text-sm text-amber-800 w-32"
                  placeholder="e.g., 'you know', 'hmm'..."
                />
                <button
                  type="button"
                  onClick={() => removeVerbalTic(index)}
                  className="text-amber-600 hover:text-amber-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Body Language
          </label>
          <textarea
            value={formData.body_language || ''}
            onChange={(e) => setFormData({ ...formData, body_language: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="How do they move? Gestures? Posture?"
            rows={2}
          />
        </div>

        <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Worldview Sliders</h4>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-700">
                Idealist vs. Pragmatist
              </label>
              <span className="text-xs font-semibold text-gray-600">
                {formData.worldview_idealist < 50 ? 'Pragmatist' : 'Idealist'} ({formData.worldview_idealist || 50}%)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.worldview_idealist || 50}
              onChange={(e) => setFormData({ ...formData, worldview_idealist: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Pragmatist</span>
              <span>Idealist</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-700">
                Loyal vs. Independent
              </label>
              <span className="text-xs font-semibold text-gray-600">
                {formData.worldview_loyal < 50 ? 'Independent' : 'Loyal'} ({formData.worldview_loyal || 50}%)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.worldview_loyal || 50}
              onChange={(e) => setFormData({ ...formData, worldview_loyal: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Independent</span>
              <span>Loyal</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-700">
                Cautious vs. Impulsive
              </label>
              <span className="text-xs font-semibold text-gray-600">
                {formData.worldview_cautious < 50 ? 'Impulsive' : 'Cautious'} ({formData.worldview_cautious || 50}%)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.worldview_cautious || 50}
              onChange={(e) => setFormData({ ...formData, worldview_cautious: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Impulsive</span>
              <span>Cautious</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
