import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/supabase/api-auth';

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
    .from('profiles')
    .select('id, email, full_name, role, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function PATCH(request: NextRequest) {
  const { user, errorResponse } = await requireAdmin();
  if (errorResponse || !user) return errorResponse;

  // Dung service_role de bypass column-level revoke tren cot `role`.
  // requireAdmin() o tren da xac thuc quyen admin truoc khi toi day.
  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const { userId, role } = await request.json();
  if (!userId || !['user', 'admin'].includes(role)) {
    return NextResponse.json(
      { error: 'Valid userId and role (user | admin) are required' },
      { status: 400 }
    );
  }

  if (userId === user.id && role !== 'admin') {
    return NextResponse.json(
      { error: 'Cannot remove your own admin role' },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({ role, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select('id, email, full_name, role, created_at')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
