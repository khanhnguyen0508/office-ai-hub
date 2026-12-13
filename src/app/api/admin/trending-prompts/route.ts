import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/supabase/api-auth';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const status = request.nextUrl.searchParams.get('status');
  let query = supabase
    .from('trending_prompts')
    .select('*')
    .order('created_at', { ascending: false });

  if (status && ['pending', 'published', 'rejected'].includes(status)) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const body = await request.json();
  const { title, description, prompt_text, tags, target_tool, source_url, status } = body;

  if (!title || !prompt_text) {
    return NextResponse.json(
      { error: 'Title and prompt_text are required' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('trending_prompts')
    .insert({
      title: String(title).trim(),
      description: String(description ?? '').trim(),
      prompt_text: String(prompt_text).trim(),
      tags: Array.isArray(tags) ? tags : ['Giải trí'],
      target_tool: target_tool || 'ChatGPT',
      source_url: source_url || null,
      status: status && ['pending', 'published', 'rejected'].includes(status) ? status : 'published',
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const body = await request.json();
  const { id, ...updates } = body;

  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }

  const allowedFields: Record<string, unknown> = { updated_at: new Date().toISOString() };
  for (const key of ['title', 'description', 'prompt_text', 'tags', 'target_tool', 'source_url', 'status']) {
    if (key in updates) {
      allowedFields[key] = updates[key];
    }
  }

  const { data, error } = await supabase
    .from('trending_prompts')
    .update(allowedFields)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ item: data });
}

export async function DELETE(request: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const id = request.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'id is required' }, { status: 400 });
  }

  const { error } = await supabase
    .from('trending_prompts')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
