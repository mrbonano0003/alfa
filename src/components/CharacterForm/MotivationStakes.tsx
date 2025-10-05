import { HelpCircle, Sparkles } from 'lucide-react';
import { motivationOptions, getRandomItem } from '../../utils/autoFill';

interface MotivationStakesProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function MotivationStakes({ formData, setFormData }: MotivationStakesProps) {
  const autoFillSection = () => {
    setFormData({
      ...formData,
      core_goal: formData.core_goal || getRandomItem(motivationOptions.coreGoals),
      deep_need: formData.deep_need || getRandomItem(motivationOptions.deepNeeds),
      greatest_fear: formData.greatest_fear || getRandomItem(motivationOptions.greatestFears),
      stakes_failure: formData.stakes_failure || getRandomItem(motivationOptions.stakesFailure),
      lie_believed: formData.lie_believed || `They believe they ${getRandomItem(['are unworthy of love', 'must control everything', 'can\'t trust anyone', 'are destined to fail', 'must be perfect'])}`,
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-gray-900">Motivation & Stakes</h3>
          <div className="group relative">
            <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
            <div className="absolute left-0 top-6 hidden group-hover:block w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10">
              What drives your character? What do they want vs. what do they need?
            </div>
          </div>
        </div>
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
            Core Goal <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.core_goal || ''}
            onChange={(e) => setFormData({ ...formData, core_goal: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What does this character want to achieve above all else?"
            rows={2}
            maxLength={300}
          />
          <p className="text-xs text-gray-500 mt-1">{formData.core_goal?.length || 0}/300</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Deep Need
          </label>
          <textarea
            value={formData.deep_need || ''}
            onChange={(e) => setFormData({ ...formData, deep_need: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What do they actually need (often different from their goal)?"
            rows={2}
            maxLength={300}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Greatest Fear
          </label>
          <textarea
            value={formData.greatest_fear || ''}
            onChange={(e) => setFormData({ ...formData, greatest_fear: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What terrifies them most? What keeps them up at night?"
            rows={2}
            maxLength={300}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Stakes if They Fail
          </label>
          <textarea
            value={formData.stakes_failure || ''}
            onChange={(e) => setFormData({ ...formData, stakes_failure: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What happens if they don't achieve their goal?"
            rows={2}
            maxLength={300}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            The Lie They Believe
          </label>
          <textarea
            value={formData.lie_believed || ''}
            onChange={(e) => setFormData({ ...formData, lie_believed: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="What false belief holds them back?"
            rows={2}
            maxLength={300}
          />
        </div>
      </div>
    </div>
  );
}
