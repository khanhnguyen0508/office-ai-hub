import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/api-auth';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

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
    .select('*, categories(name, slug, icon_name)')
    .order('created_at', { ascending: false });

  if (category) {
    dbQuery = dbQuery.eq('categories.slug', category);
  }

  if (query) {
    dbQuery = dbQuery.or(`title.ilike.%${query}%,summary.ilike.%${query}%`);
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
  const {
    title,
    slug,
    category_slug,
    summary,
    description, // backward-compat alias
    target_tool,
    difficulty,
    estimated_time,
    tags,
    benefits,
    workflow,
    prompt_template,
    prompt_text, // convenience: plain text -> wrapped into prompt_template
    before_after,
    common_mistakes,
    is_featured,
  } = body;

  const finalSummary = summary ?? description;
  const finalPromptTemplate =
    prompt_template ??
    (prompt_text
      ? { templateText: String(prompt_text), variables: [], sampleOutput: '' }
      : null);

  if (!title || !slug || !category_slug || !finalSummary || !target_tool || !finalPromptTemplate) {
    return NextResponse.json(
      {
        error:
          'title, slug, category_slug, summary, target_tool and prompt_template (or prompt_text) are required',
      },
      { status: 400 }
    );
  }

  if (!SLUG_REGEX.test(String(slug))) {
    return NextResponse.json(
      { error: 'slug must be lowercase alphanumeric with dashes (e.g. viet-email-nhanh)' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('use_cases')
    .insert({
      title: String(title).trim(),
      slug: String(slug).trim(),
      category_slug: String(category_slug),
      summary: String(finalSummary),
      target_tool: String(target_tool),
      difficulty: difficulty ?? 'Cơ bản',
      estimated_time: estimated_time ?? '5 phút',
      tags: Array.isArray(tags) ? tags : [],
      benefits: Array.isArray(benefits) ? benefits : [],
      workflow: Array.isArray(workflow) ? workflow : [],
      prompt_template: finalPromptTemplate,
      before_after: before_after ?? null,
      common_mistakes: Array.isArray(common_mistakes) ? common_mistakes : [],
      is_featured: Boolean(is_featured),
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
