import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface CharacterData {
  name: string;
  age?: number;
  sex?: string;
  nationality?: string;
  traits?: string[];
  weaknesses?: string[];
  occupation?: string;
  core_goal?: string;
  greatest_fear?: string;
  primary_wound?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { character }: { character: CharacterData } = await req.json();

    const openaiApiKey = Deno.env.get("OPENAI_API_KEY");

    if (!openaiApiKey) {
      return new Response(
        JSON.stringify({ error: "OpenAI API key not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const prompt = `Create a compelling character backstory for the following character:

Name: ${character.name}
Age: ${character.age || 'Not specified'}
Sex: ${character.sex || 'Not specified'}
Nationality: ${character.nationality || 'Not specified'}
Occupation: ${character.occupation || 'Not specified'}
Core Goal: ${character.core_goal || 'Not specified'}
Greatest Fear: ${character.greatest_fear || 'Not specified'}
Primary Wound: ${character.primary_wound || 'Not specified'}
Personality Traits: ${character.traits?.join(', ') || 'Not specified'}
Weaknesses: ${character.weaknesses?.join(', ') || 'Not specified'}

Write a rich, detailed backstory (500-800 words) that:
1. Establishes their origin and formative experiences
2. Explains how their personality traits developed
3. Describes the wound/trauma that shaped them
4. Shows what drives their current goals and fears
5. Includes specific memorable moments and relationships
6. Creates emotional depth and complexity
7. Ends with their current situation and what lies ahead

Write in an engaging narrative style, using vivid imagery and emotional resonance. Make this character feel real and compelling.`;

    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${openaiApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4",
          messages: [
            {
              role: "system",
              content: "You are a skilled creative writer specializing in character development and backstory creation. Write compelling, emotionally resonant character backstories."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.8,
          max_tokens: 1500,
        }),
      }
    );

    if (!openaiResponse.ok) {
      const error = await openaiResponse.text();
      return new Response(
        JSON.stringify({ error: `OpenAI API error: ${error}` }),
        {
          status: openaiResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await openaiResponse.json();
    const backstory = data.choices[0]?.message?.content || "";

    return new Response(
      JSON.stringify({ backstory }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});