import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

const ADMIN_PATH_REGEX = /^\/(?:(vi|en|zh)\/)?admin(?:\/|$)/;
const AUTH_TIMEOUT_MS = 3000;

function hasSupabaseAuthCookie(request: NextRequest): boolean {
  return request.cookies.getAll().some((cookie) => cookie.name.startsWith('sb-'));
}

async function getUserWithTimeout(supabase: ReturnType<typeof createServerClient>) {
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('supabase_auth_timeout')), AUTH_TIMEOUT_MS)
  );
  return Promise.race([supabase.auth.getUser(), timeoutPromise]);
}

export async function handleSupabaseSession(
  request: NextRequest,
  response: NextResponse
): Promise<NextResponse> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const adminMatch = request.nextUrl.pathname.match(ADMIN_PATH_REGEX);
  const isAdminRoute = Boolean(adminMatch);
  const locale = adminMatch?.[1] || 'vi';

  if (!url || !key) {
    if (isAdminRoute) {
      const loginUrl = new URL(`/${locale}/login`, request.url);
      loginUrl.searchParams.set('error', 'supabase_not_configured');
      return NextResponse.redirect(loginUrl);
    }
    return response;
  }

  // Avoid hitting Supabase on every public request when no session cookie exists.
  // This prevents MIDDLEWARE_INVOCATION_TIMEOUT (504) if Supabase is slow or paused.
  if (!isAdminRoute && !hasSupabaseAuthCookie(request)) {
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  let user: { id: string } | null = null;
  try {
    const result = await getUserWithTimeout(supabase);
    user = result.data.user;
  } catch {
    // On timeout/error, fail open for public routes and redirect to login for admin routes.
    if (isAdminRoute) {
      const loginUrl = new URL(`/${locale}/login`, request.url);
      loginUrl.searchParams.set('error', 'auth_unavailable');
      return NextResponse.redirect(loginUrl);
    }
    return response;
  }

  if (isAdminRoute) {
    if (!user) {
      const loginUrl = new URL(`/${locale}/login`, request.url);
      loginUrl.searchParams.set('next', `/${locale}/admin`);
      return NextResponse.redirect(loginUrl);
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'admin') {
      const homeUrl = new URL(`/${locale}`, request.url);
      homeUrl.searchParams.set('error', 'forbidden');
      return NextResponse.redirect(homeUrl);
    }
  }

  return response;
}
