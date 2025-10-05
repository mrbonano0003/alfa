import { useState } from 'react';
import { ChevronDown, ChevronUp, Wand2, Search, Heart, Zap } from 'lucide-react';

interface GenrePacksProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function GenrePacks({ formData, setFormData }: GenrePacksProps) {
  const [expandedSFF, setExpandedSFF] = useState(false);
  const [expandedMystery, setExpandedMystery] = useState(false);
  const [expandedRomance, setExpandedRomance] = useState(false);
  const [expandedManga, setExpandedManga] = useState(false);

  return (
    <div className="space-y-3">
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
        <button
          type="button"
          onClick={() => setExpandedSFF(!expandedSFF)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-purple-100/50 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-3">
            <Wand2 className="w-5 h-5 text-purple-600" />
            <span className="font-bold text-gray-900">SFF / Progression Fantasy Pack</span>
          </div>
          {expandedSFF ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {expandedSFF && (
          <div className="px-6 pb-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class/Path</label>
                <input
                  type="text"
                  value={formData.class_path || ''}
                  onChange={(e) => setFormData({ ...formData, class_path: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="e.g., Mage, Warrior, Technomancer..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Affinity</label>
                <input
                  type="text"
                  value={formData.affinity || ''}
                  onChange={(e) => setFormData({ ...formData, affinity: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="e.g., Fire, Shadow, Time..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Power Source</label>
              <input
                type="text"
                value={formData.power_source || ''}
                onChange={(e) => setFormData({ ...formData, power_source: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                placeholder="Where does their power come from?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Power Level</label>
              <input
                type="range"
                min="1"
                max="100"
                value={formData.power_level || 1}
                onChange={(e) => setFormData({ ...formData, power_level: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Novice (1)</span>
                <span className="font-semibold text-purple-600">Level {formData.power_level || 1}</span>
                <span>God-tier (100)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Power Cap</label>
                <input
                  type="text"
                  value={formData.power_cap || ''}
                  onChange={(e) => setFormData({ ...formData, power_cap: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="Ultimate potential..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Side Effects</label>
                <input
                  type="text"
                  value={formData.side_effects || ''}
                  onChange={(e) => setFormData({ ...formData, side_effects: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="Cost of using powers..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Familiar/Companion</label>
              <input
                type="text"
                value={formData.familiar_companion || ''}
                onChange={(e) => setFormData({ ...formData, familiar_companion: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                placeholder="Magical companion, bonded creature..."
              />
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-lg border border-slate-200">
        <button
          type="button"
          onClick={() => setExpandedMystery(!expandedMystery)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-100/50 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-600" />
            <span className="font-bold text-gray-900">Mystery / Thriller Pack</span>
          </div>
          {expandedMystery ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {expandedMystery && (
          <div className="px-6 pb-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Method/Specialty</label>
              <input
                type="text"
                value={formData.method_specialty || ''}
                onChange={(e) => setFormData({ ...formData, method_specialty: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                placeholder="e.g., Forensics, Psychology, Hacking..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Risk Tolerance</label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.risk_tolerance || 50}
                onChange={(e) => setFormData({ ...formData, risk_tolerance: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Cautious</span>
                <span className="font-semibold text-slate-600">{formData.risk_tolerance || 50}%</span>
                <span>Reckless</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Legal Exposure</label>
              <select
                value={formData.legal_exposure || ''}
                onChange={(e) => setFormData({ ...formData, legal_exposure: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
              >
                <option value="">Select level...</option>
                <option value="By the book">By the book</option>
                <option value="Bends rules">Bends rules</option>
                <option value="Vigilante">Vigilante</option>
                <option value="Criminal">Criminal</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200">
        <button
          type="button"
          onClick={() => setExpandedRomance(!expandedRomance)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-rose-100/50 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-rose-600" />
            <span className="font-bold text-gray-900">Romance Pack</span>
          </div>
          {expandedRomance ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {expandedRomance && (
          <div className="px-6 pb-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Love Language</label>
              <select
                value={formData.love_language || ''}
                onChange={(e) => setFormData({ ...formData, love_language: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
              >
                <option value="">Select...</option>
                <option value="Words of Affirmation">Words of Affirmation</option>
                <option value="Acts of Service">Acts of Service</option>
                <option value="Receiving Gifts">Receiving Gifts</option>
                <option value="Quality Time">Quality Time</option>
                <option value="Physical Touch">Physical Touch</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Attachment Style</label>
              <select
                value={formData.attachment_style || ''}
                onChange={(e) => setFormData({ ...formData, attachment_style: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
              >
                <option value="">Select...</option>
                <option value="Secure">Secure</option>
                <option value="Anxious">Anxious</option>
                <option value="Avoidant">Avoidant</option>
                <option value="Fearful-Avoidant">Fearful-Avoidant</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
        <button
          type="button"
          onClick={() => setExpandedManga(!expandedManga)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-100/50 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-orange-600" />
            <span className="font-bold text-gray-900">Manga / Anime Pack</span>
          </div>
          {expandedManga ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>

        {expandedManga && (
          <div className="px-6 pb-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Demographic</label>
              <select
                value={formData.demographic || ''}
                onChange={(e) => setFormData({ ...formData, demographic: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
              >
                <option value="">Select...</option>
                <option value="Shonen">Shonen</option>
                <option value="Shojo">Shojo</option>
                <option value="Seinen">Seinen</option>
                <option value="Josei">Josei</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Team Role</label>
                <input
                  type="text"
                  value={formData.team_role || ''}
                  onChange={(e) => setFormData({ ...formData, team_role: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="e.g., The Smart One, The Rival..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Signature Move</label>
                <input
                  type="text"
                  value={formData.signature_move || ''}
                  onChange={(e) => setFormData({ ...formData, signature_move: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  placeholder="Special attack..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exaggeration Level</label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.exaggeration_level || 50}
                onChange={(e) => setFormData({ ...formData, exaggeration_level: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Realistic</span>
                <span className="font-semibold text-orange-600">{formData.exaggeration_level || 50}%</span>
                <span>Over-the-Top</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
