import { useState, useEffect } from 'react';
import { Sparkles, Loader, Copy, Check, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface AIGenerationProps {
  formData: any;
  setFormData: (data: any) => void;
  userId?: string;
}

export function AIGeneration({ formData, setFormData, userId }: AIGenerationProps) {
  const [generating, setGenerating] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [usageToday, setUsageToday] = useState(0);
  const [usageLimit, setUsageLimit] = useState(10);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      loadUsageData();
    }
  }, [userId]);

  const loadUsageData = async () => {
    if (!userId) return;

    const today = new Date().toISOString().split('T')[0];
    const { data: usageData } = await supabase
      .from('ai_generation_usage')
      .select('generation_count')
      .eq('user_id', userId)
      .eq('generation_date', today)
      .maybeSingle();

    if (usageData) {
      setUsageToday(usageData.generation_count || 0);
    }

    const { data: userData } = await supabase
      .from('users')
      .select('access_keys(backstory_limit)')
      .eq('id', userId)
      .maybeSingle();

    if (userData?.access_keys) {
      setUsageLimit(userData.access_keys.backstory_limit || 10);
    }
  };

  const generateBackstory = async () => {
    if (usageToday >= usageLimit) {
      setError('Daily generation limit reached');
      return;
    }

    setGenerating(true);
    setError('');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/generate-backstory`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ character: formData }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to generate backstory');
      }

      const data = await response.json();
      setFormData({
        ...formData,
        ai_backstory: data.backstory,
        ai_generated_at: new Date().toISOString(),
      });

      if (userId) {
        const today = new Date().toISOString().split('T')[0];
        const { data: existing } = await supabase
          .from('ai_generation_usage')
          .select('*')
          .eq('user_id', userId)
          .eq('generation_date', today)
          .maybeSingle();

        if (existing) {
          await supabase
            .from('ai_generation_usage')
            .update({ generation_count: existing.generation_count + 1 })
            .eq('id', existing.id);
        } else {
          await supabase
            .from('ai_generation_usage')
            .insert({ user_id: userId, generation_date: today, generation_count: 1 });
        }

        setUsageToday(usageToday + 1);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate backstory');
    } finally {
      setGenerating(false);
    }
  };

  const generateImage = async () => {
    setGeneratingImage(true);
    setError('');

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(
        `${supabaseUrl}/functions/v1/generate-character-image`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ character: formData }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      setFormData({ ...formData, ai_image_url: data.imageUrl });
    } catch (err: any) {
      setError(err.message || 'Failed to generate image');
    } finally {
      setGeneratingImage(false);
    }
  };

  const copyToClipboard = () => {
    if (formData.ai_backstory) {
      navigator.clipboard.writeText(formData.ai_backstory);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const remaining = usageLimit - usageToday;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border-2 border-purple-300 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">AI Generation</h3>
          <p className="text-sm text-gray-600">
            {remaining} generation{remaining !== 1 ? 's' : ''} remaining today
          </p>
        </div>
      </div>

      <div className="bg-white/60 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Daily Usage</span>
          <span className="text-sm font-semibold text-purple-600">
            {usageToday} / {usageLimit}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${(usageToday / usageLimit) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      <div className="space-y-3">
        <button
          type="button"
          onClick={generateBackstory}
          disabled={generating || remaining === 0}
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
        >
          {generating ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Generating Backstory...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate AI Backstory
            </>
          )}
        </button>

        {formData.ai_backstory && (
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Generated Backstory</h4>
              <button
                type="button"
                onClick={copyToClipboard}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
              {formData.ai_backstory}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span>{formData.ai_backstory.split(' ').length} words</span>
              {formData.ai_generated_at && (
                <span>Generated {new Date(formData.ai_generated_at).toLocaleString()}</span>
              )}
            </div>
          </div>
        )}

        {formData.ai_backstory && (
          <button
            type="button"
            onClick={generateImage}
            disabled={generatingImage}
            className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-green-600 text-white rounded-lg font-medium hover:from-teal-700 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
          >
            {generatingImage ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Generating Character Image...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5" />
                Generate Character Image
              </>
            )}
          </button>
        )}

        {formData.ai_image_url && (
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Generated Character Image</h4>
            <img
              src={formData.ai_image_url}
              alt={formData.name}
              className="w-full rounded-lg shadow-lg animate-fade-in"
              style={{ animation: 'fadeIn 1s ease-in' }}
            />
            <style>{`
              @keyframes fadeIn {
                from { opacity: 0; transform: scale(0.95); }
                to { opacity: 1; transform: scale(1); }
              }
              .animate-fade-in {
                animation: fadeIn 1s ease-in;
              }
            `}</style>
          </div>
        )}
      </div>
    </div>
  );
}
