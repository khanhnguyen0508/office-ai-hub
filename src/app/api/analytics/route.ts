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
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const ALLOWED_EVENTS = new Set(['view', 'copy', 'export']);
  const event_type =
    typeof body.event_type === 'string' ? body.event_type.trim() : '';
  const use_case_id =
    typeof body.use_case_id === 'string' ? body.use_case_id.slice(0, 128) : null;
  const metadata =
    body.metadata &&
    typeof body.metadata === 'object' &&
    !Array.isArray(body.metadata)
      ? body.metadata
      : {};

  if (!event_type || !ALLOWED_EVENTS.has(event_type)) {
    return NextResponse.json(
      { error: 'event_type must be one of: view, copy, export' },
      { status: 400 }
    );
  }

  const { error } = await supabase.from('analytics_events').insert({
    event_type,
    use_case_id,
    user_id: user?.id ?? null,
    metadata,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
