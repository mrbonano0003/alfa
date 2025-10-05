import { TrendingUp } from 'lucide-react';

interface ArcRoleProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ArcRole({ formData, setFormData }: ArcRoleProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-green-600" />
        <h3 className="text-lg font-bold text-gray-900">Character Arc & Role</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Arc Type
          </label>
          <select
            value={formData.arc_type || ''}
            onChange={(e) => setFormData({ ...formData, arc_type: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select arc type...</option>
            <option value="Positive Change">Positive Change (grows and overcomes)</option>
            <option value="Negative Fall">Negative Fall (corrupted or tragic)</option>
            <option value="Flat Arc">Flat Arc (stable, changes the world)</option>
            <option value="Redemption">Redemption (atones for past)</option>
            <option value="Disillusionment">Disillusionment (loses faith/hope)</option>
            <option value="Coming of Age">Coming of Age (maturation)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Starting Beat
          </label>
          <select
            value={formData.starting_beat || ''}
            onChange={(e) => setFormData({ ...formData, starting_beat: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select starting point...</option>
            <option value="Ordinary World">Ordinary World (status quo)</option>
            <option value="Already in Action">Already in Action (mid-adventure)</option>
            <option value="Rock Bottom">Rock Bottom (at their lowest)</option>
            <option value="Peak Success">Peak Success (before the fall)</option>
            <option value="Reluctant">Reluctant (forced into journey)</option>
            <option value="Eager Novice">Eager Novice (ready to prove themselves)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End State
          </label>
          <select
            value={formData.end_state || ''}
            onChange={(e) => setFormData({ ...formData, end_state: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select end state...</option>
            <option value="Triumphant">Triumphant (achieves goal)</option>
            <option value="Bittersweet">Bittersweet (wins but loses something)</option>
            <option value="Tragic">Tragic (fails or dies)</option>
            <option value="Transformed">Transformed (becomes new person)</option>
            <option value="Unresolved">Unresolved (open-ended)</option>
            <option value="Cyclical Return">Cyclical Return (back to start, wiser)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
