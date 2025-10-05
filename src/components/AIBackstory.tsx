import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { Sparkles, Users, Loader } from 'lucide-react';
import { CharacterForm } from './CharacterForm';
import { supabase } from '../lib/supabase';

interface AIBackstoryProps {
  user?: User;
  onComplete?: () => void;
}

interface Group {
  id: string;
  name: string;
  description: string;
  member_count?: number;
}

export function AIBackstory({ user, onComplete }: AIBackstoryProps) {
  const [mode, setMode] = useState<'single' | 'group' | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadGroups();
    }
  }, [user]);

  const loadGroups = async () => {
    if (!user) return;

    setLoading(true);
    const { data: groupsData } = await supabase
      .from('groups')
      .select(`
        id,
        name,
        description,
        group_members(count)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (groupsData) {
      const formattedGroups = groupsData.map(g => ({
        id: g.id,
        name: g.name,
        description: g.description,
        member_count: Array.isArray(g.group_members) ? g.group_members.length : 0
      }));
      setGroups(formattedGroups);
    }
    setLoading(false);
  };

  if (mode === 'single') {
    return <CharacterForm user={user} onComplete={onComplete} />;
  }

  if (mode === 'group' && selectedGroup) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Group Story: {selectedGroup.name}</h2>
              <p className="text-gray-600 mt-1">Generate a backstory involving all group members</p>
            </div>
            <button
              onClick={() => {
                setMode(null);
                setSelectedGroup(null);
              }}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg"
            >
              Back
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              This feature will generate an interconnected backstory that includes all characters in this group,
              incorporating their relationships and roles.
            </p>
          </div>

          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Group story generation coming in the next update!</p>
            <p className="text-sm text-gray-500">For now, you can use the single character builder.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Backstory Generator</h2>
          <p className="text-gray-600">Choose how you want to create your backstory</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setMode('single')}
            className="group bg-gradient-to-br from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 border-2 border-blue-200 hover:border-blue-300 rounded-xl p-8 text-left transition-all transform hover:scale-105"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Single Character</h3>
            <p className="text-gray-600 text-sm">
              Create a comprehensive backstory for one character with AI assistance
            </p>
          </button>

          <button
            onClick={() => setMode('group')}
            disabled={groups.length === 0 || loading}
            className="group bg-gradient-to-br from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-2 border-amber-200 hover:border-amber-300 rounded-xl p-8 text-left transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Group Story</h3>
            <p className="text-gray-600 text-sm mb-3">
              Generate interconnected backstories for all members of a character group
            </p>
            {groups.length === 0 && !loading && (
              <p className="text-xs text-amber-700 font-medium">
                Create a group first to use this feature
              </p>
            )}
            {groups.length > 0 && (
              <p className="text-xs text-amber-700 font-medium">
                {groups.length} group{groups.length !== 1 ? 's' : ''} available
              </p>
            )}
          </button>
        </div>

        {mode === 'group' && groups.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Select a Group</h3>
            <div className="grid grid-cols-1 gap-4">
              {groups.map(group => (
                <button
                  key={group.id}
                  onClick={() => setSelectedGroup(group)}
                  className="text-left p-4 border-2 border-gray-200 hover:border-amber-300 hover:bg-amber-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900">{group.name}</h4>
                    <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm rounded-full font-medium">
                      {group.member_count} members
                    </span>
                  </div>
                  {group.description && (
                    <p className="text-sm text-gray-600">{group.description}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
