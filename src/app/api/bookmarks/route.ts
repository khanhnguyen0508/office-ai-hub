import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireUser } from '@/lib/supabase/api-auth';

export async function GET() {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { data, error } = await supabase
    .from('user_bookmarks')
    .select('id, use_case_id, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { use_case_id } = await request.json();
  if (!use_case_id) {
    return NextResponse.json(
      { error: 'use_case_id is required' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('user_bookmarks')
    .upsert(
      { user_id: user.id, use_case_id },
      { onConflict: 'user_id,use_case_id' }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const { user, errorResponse } = await requireUser();
  if (errorResponse || !user) return errorResponse;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const useCaseId = searchParams.get('use_case_id');

  if (!useCaseId) {
    return NextResponse.json(
      { error: 'use_case_id query param is required' },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from('user_bookmarks')
    .delete()
    .eq('user_id', user.id)
    .eq('use_case_id', useCaseId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
