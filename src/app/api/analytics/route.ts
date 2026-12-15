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
    .from('analytics_events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(500);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, 'analytics', 30, 60 * 1000);
  if (limited) return limited;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured' },
      { status: 503 }
    );
  }

  const { user } = await getCurrentUserWithRole();
  const { event_type, use_case_id, metadata } = await request.json();

  if (!event_type) {
    return NextResponse.json(
      { error: 'event_type is required' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('analytics_events')
    .insert({
      event_type,
      use_case_id: use_case_id ?? null,
      user_id: user?.id ?? null,
      metadata: metadata ?? {},
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}
