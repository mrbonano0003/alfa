import { AlertTriangle } from 'lucide-react';

interface ConflictTriangleProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ConflictTriangle({ formData, setFormData }: ConflictTriangleProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-orange-600" />
        <h3 className="text-lg font-bold text-gray-900">Conflict Triangle</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Primary Obstacle
          </label>
          <textarea
            value={formData.primary_obstacle || ''}
            onChange={(e) => setFormData({ ...formData, primary_obstacle: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="What is the main thing standing in their way?"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ticking Clock
          </label>
          <textarea
            value={formData.ticking_clock || ''}
            onChange={(e) => setFormData({ ...formData, ticking_clock: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="What time pressure or deadline creates urgency?"
            rows={2}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Moral Dilemma
          </label>
          <textarea
            value={formData.moral_dilemma || ''}
            onChange={(e) => setFormData({ ...formData, moral_dilemma: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="What ethical choice will they be forced to make?"
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
