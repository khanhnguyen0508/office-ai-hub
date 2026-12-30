import { NextRequest, NextResponse } from 'next/server';
import { createClient, getCurrentUserWithRole } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/api-auth';
import { rateLimit } from '@/lib/rateLimit';

export async function GET() {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, 'submissions', 5, 60 * 1000);
  if (limited) return limited;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { user } = await getCurrentUserWithRole();
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const category_slug =
    typeof body.category_slug === 'string' ? body.category_slug.trim() : '';
  const description =
    typeof body.description === 'string' ? body.description.trim() : '';
  const prompt_template =
    typeof body.prompt_template === 'string'
      ? body.prompt_template.trim() || null
      : null;
  const ai_tools = Array.isArray(body.ai_tools)
    ? body.ai_tools
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 10)
    : [];

  if (!title || !category_slug || !description) {
    return NextResponse.json(
      { error: 'title, category_slug, and description are required' },
      { status: 400 }
    );
  }

  if (
    title.length > 255 ||
    category_slug.length > 100 ||
    description.length > 4000 ||
    (prompt_template && prompt_template.length > 8000)
  ) {
    return NextResponse.json(
      { error: 'One or more fields exceed the allowed length' },
      { status: 400 }
    );
  }

  const { error } = await supabase.from('submissions').insert({
    user_id: user?.id ?? null,
    title,
    category_slug,
    description,
    prompt_template,
    ai_tools,
    status: 'pending',
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
