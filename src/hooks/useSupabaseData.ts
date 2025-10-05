import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export function useTraits(mediaTypeId?: string | null, genreId?: string | null, subgenreId?: string | null) {
  const [traits, setTraits] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTraits();
  }, [mediaTypeId, genreId, subgenreId]);

  const loadTraits = async () => {
    setLoading(true);
    let query = supabase
      .from('traits')
      .select('name')
      .eq('category', 'trait');

    // Build dynamic filter: show universal + media-specific + genre-specific + subgenre-specific
    const conditions = ['media_type_id.is.null'];

    if (mediaTypeId) {
      conditions.push(`media_type_id.eq.${mediaTypeId}`);
    }
    if (genreId) {
      conditions.push(`genre_id.eq.${genreId}`);
    }
    if (subgenreId) {
      conditions.push(`subgenre_id.eq.${subgenreId}`);
    }

    query = query.or(conditions.join(','));
    query = query.order('name');

    const { data } = await query;
    if (data) {
      setTraits(data.map(t => t.name));
    }
    setLoading(false);
  };

  return { traits, loading };
}

export function useWeaknesses(mediaTypeId?: string | null, genreId?: string | null, subgenreId?: string | null) {
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWeaknesses();
  }, [mediaTypeId, genreId, subgenreId]);

  const loadWeaknesses = async () => {
    setLoading(true);
    let query = supabase
      .from('traits')
      .select('name')
      .eq('category', 'weakness');

    // Build dynamic filter: show universal + media-specific + genre-specific + subgenre-specific
    const conditions = ['media_type_id.is.null'];

    if (mediaTypeId) {
      conditions.push(`media_type_id.eq.${mediaTypeId}`);
    }
    if (genreId) {
      conditions.push(`genre_id.eq.${genreId}`);
    }
    if (subgenreId) {
      conditions.push(`subgenre_id.eq.${subgenreId}`);
    }

    query = query.or(conditions.join(','));
    query = query.order('name');

    const { data } = await query;
    if (data) {
      setWeaknesses(data.map(w => w.name));
    }
    setLoading(false);
  };

  return { weaknesses, loading };
}

export function useMediaTypes() {
  const [mediaTypes, setMediaTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMediaTypes();
  }, []);

  const loadMediaTypes = async () => {
    const { data } = await supabase
      .from('media_types')
      .select('*')
      .order('name');
    if (data) {
      setMediaTypes(data);
    }
    setLoading(false);
  };

  return { mediaTypes, loading };
}

export function useGenres(mediaTypeId: string | null) {
  const [genres, setGenres] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (mediaTypeId) {
      loadGenres();
    } else {
      setGenres([]);
      setLoading(false);
    }
  }, [mediaTypeId]);

  const loadGenres = async () => {
    setLoading(true);
    const { data: genresData } = await supabase
      .from('genres')
      .select('*, subgenres(*)')
      .eq('media_type_id', mediaTypeId)
      .order('name');

    if (genresData) {
      setGenres(genresData);
    }
    setLoading(false);
  };

  return { genres, loading };
}

export function useWoundTypes() {
  const [woundTypes, setWoundTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWoundTypes();
  }, []);

  const loadWoundTypes = async () => {
    const { data } = await supabase
      .from('wound_types')
      .select('*')
      .order('name');
    if (data) {
      setWoundTypes(data);
    }
    setLoading(false);
  };

  return { woundTypes, loading };
}

export function useRelationshipTypes() {
  const [relationshipTypes, setRelationshipTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRelationshipTypes();
  }, []);

  const loadRelationshipTypes = async () => {
    const { data } = await supabase
      .from('relationship_types')
      .select('*')
      .order('name');
    if (data) {
      setRelationshipTypes(data);
    }
    setLoading(false);
  };

  return { relationshipTypes, loading };
}

export function useAIGenerationLimit() {
  const [usageCount, setUsageCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const dailyLimit = 5;

  useEffect(() => {
    checkUsage();
  }, []);

  const checkUsage = async () => {
    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('ai_generation_usage')
      .select('generation_count')
      .eq('generation_date', today)
      .maybeSingle();

    setUsageCount(data?.generation_count || 0);
    setLoading(false);
  };

  const incrementUsage = async () => {
    const today = new Date().toISOString().split('T')[0];
    const { data: existing } = await supabase
      .from('ai_generation_usage')
      .select('*')
      .eq('generation_date', today)
      .maybeSingle();

    if (existing) {
      await supabase
        .from('ai_generation_usage')
        .update({
          generation_count: existing.generation_count + 1,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('ai_generation_usage')
        .insert({ generation_date: today, generation_count: 1 });
    }

    await checkUsage();
  };

  const canGenerate = usageCount < dailyLimit;
  const remaining = dailyLimit - usageCount;

  return { usageCount, canGenerate, remaining, dailyLimit, loading, incrementUsage };
}
