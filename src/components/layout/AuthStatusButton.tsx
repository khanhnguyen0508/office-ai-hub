'use client';

import React, { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { LogIn, LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';

const LOGIN_LABEL: Record<string, string> = {
  vi: 'Đăng nhập',
  en: 'Sign in',
  zh: '登录',
};

export default function AuthStatusButton() {
  const locale = useLocale();
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [role, setRole] = useState<'user' | 'admin' | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setReady(true);
      return;
    }

    const supabase = createClient();

    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setUserEmail(null);
        setRole(null);
        setReady(true);
        return;
      }

      setUserEmail(user.email ?? 'User');
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

      setRole((profile?.role as 'user' | 'admin' | undefined) ?? 'user');
      setReady(true);
    };

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    setUserEmail(null);
    setRole(null);
    router.push('/');
    router.refresh();
  };

  if (!ready) {
    return null;
  }

  if (!userEmail) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      >
        <LogIn className="w-4 h-4" />
        <span className="hidden lg:inline">{LOGIN_LABEL[locale] ?? LOGIN_LABEL.vi}</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      {role === 'admin' && (
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors"
          title="Admin Dashboard"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Admin</span>
        </Link>
      )}
      <div
        className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 max-w-[140px]"
        title={userEmail}
      >
        <UserIcon className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
        <span className="truncate">{userEmail}</span>
      </div>
      <button
        type="button"
        onClick={handleLogout}
        className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 transition-colors"
        title="Đăng xuất"
        aria-label="Đăng xuất"
      >
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  );
}
