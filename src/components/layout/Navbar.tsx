'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useBookmarks } from '@/lib/storage/bookmarkStore';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import AuthStatusButton from './AuthStatusButton';
import { useTheme } from '@/components/theme/ThemeProvider';
import { OPEN_COMMAND_PALETTE_EVENT } from '@/components/search/CommandPalette';
import {
  Sparkles,
  Bookmark,
  Compass,
  LayoutGrid,
  Menu,
  X,
  Zap,
  Search,
  Sun,
  Moon,
  ShieldCheck,
  Flame,
  Send,
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations('Navbar');
  const { count, isLoaded } = useBookmarks();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: t('home'), icon: Compass },
    { href: '/solutions', label: t('solutions'), icon: LayoutGrid },
    { href: '/trending', label: t('trending'), icon: Flame },
    { href: '/library', label: t('library'), icon: Bookmark, badge: isLoaded ? count : 0 },
    { href: '/submit', label: t('submit'), icon: Send },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex items-center">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-emerald-600 via-teal-700 to-cyan-700 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-300 bg-clip-text text-transparent">
                OfficeAI Hub
              </span>
              <span className="hidden 2xl:inline-block ml-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 rounded-full">
                {t('badge')}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  {item.label}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 text-[11px] font-bold bg-emerald-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Right Button + Language Switcher */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
              title="Ctrl+K"
            >
              <Search className="w-3.5 h-3.5" />
              <kbd className="hidden lg:inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 whitespace-nowrap">
                Ctrl K
              </kbd>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <LanguageSwitcher compact />
            <AuthStatusButton />
            <Link
              href="/solutions"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm hover:shadow-md hover:shadow-emerald-500/20 transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Zap className="w-4 h-4" />
              {t('ctaDesktop')}
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <div className="sm:hidden">
              <LanguageSwitcher compact />
            </div>
            <Link
              href="/library"
              className="p-2 text-slate-600 hover:text-emerald-600 relative"
              aria-label={t('library')}
            >
              <Bookmark className="w-5 h-5" />
              {isLoaded && count > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-emerald-500 text-white rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label={t('openMenu')}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-4 space-y-1 shadow-lg animate-in slide-in-from-top-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-emerald-600" />
                  {item.label}
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold bg-emerald-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-2 flex items-center justify-between gap-2">
            <AuthStatusButton />
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-white"
            >
              <Zap className="w-4 h-4" />
              {t('ctaMobile')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
