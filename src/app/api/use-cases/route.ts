import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/api-auth';

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const query = searchParams.get('q');

  let dbQuery = supabase
    .from('use_cases')
    .select('*, categories(name, slug, icon)')
    .order('created_at', { ascending: false });

  if (category) {
    dbQuery = dbQuery.eq('categories.slug', category);
  }

  if (query) {
    dbQuery = dbQuery.or(`title.ilike.%${query}%,description.ilike.%${query}%`);
  }

  const { data, error } = await dbQuery;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const body = await request.json();
  const { title, slug, description, category_id, ai_tools, difficulty, prompt_template, steps } = body;

  if (!title || !slug || !description) {
    return NextResponse.json(
      { error: 'title, slug, and description are required' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('use_cases')
    .insert({
      title,
      slug,
      description,
      category_id: category_id ?? null,
      ai_tools: ai_tools ?? [],
      difficulty: difficulty ?? 'beginner',
      prompt_template: prompt_template ?? null,
      steps: steps ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
