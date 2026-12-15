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
  const body = await request.json();
  const { title, category_slug, description, prompt_template, ai_tools } = body;

  if (!title || !category_slug || !description) {
    return NextResponse.json(
      { error: 'title, category_slug, and description are required' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('submissions')
    .insert({
      user_id: user?.id ?? null,
      title,
      category_slug,
      description,
      prompt_template: prompt_template ?? null,
      ai_tools: Array.isArray(ai_tools) ? ai_tools : [],
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
