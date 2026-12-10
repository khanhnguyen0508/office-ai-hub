import { NextResponse } from 'next/server';
import { getCurrentUserWithRole } from './server';

export async function requireUser() {
  const { user, role } = await getCurrentUserWithRole();
  if (!user) {
    return {
      user: null,
      role: null,
      errorResponse: NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      ),
    };
  }
  return { user, role, errorResponse: null };
}

export async function requireAdmin() {
  const { user, role, errorResponse } = await requireUser();
  if (errorResponse) {
    return { user: null, errorResponse };
  }
  if (role !== 'admin') {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { error: 'Forbidden: Admin access required' },
        { status: 403 }
      ),
    };
  }
  return { user, errorResponse: null };
}
