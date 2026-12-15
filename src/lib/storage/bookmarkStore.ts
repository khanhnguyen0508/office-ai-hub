'use client';

import { useState, useEffect } from 'react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

const STORAGE_KEY = 'office_ai_hub_bookmarks';

export function getBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch (error) {
    console.error('Failed to read bookmarks from localStorage', error);
    return [];
  }
}

function writeBookmarks(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event('bookmarks-updated'));
}

// ---------- Server sync (khi da dang nhap) ----------

let authUserPromise: Promise<boolean> | null = null;
let authListenerStarted = false;
let syncPromise: Promise<void> | null = null;

function ensureAuthListener() {
  if (authListenerStarted || !isSupabaseConfigured()) return;
  authListenerStarted = true;
  try {
    const supabase = createClient();
    supabase.auth.onAuthStateChange(() => {
      authUserPromise = null; // reset cache khi login/logout
    });
  } catch {
    // Supabase chua cau hinh
  }
}

async function isLoggedIn(): Promise<boolean> {
  ensureAuthListener();
  if (!isSupabaseConfigured()) return false;
  authUserPromise ??= (async () => {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      return Boolean(user);
    } catch {
      return false;
    }
  })();
  return authUserPromise;
}

// Push 1 bookmark len server (fire-and-forget)
async function pushBookmarkRemote(useCaseId: string, added: boolean) {
  try {
    const loggedIn = await isLoggedIn();
    if (!loggedIn) return;

    if (added) {
      await fetch('/api/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ use_case_id: useCaseId }),
      });
    } else {
      await fetch(`/api/bookmarks?use_case_id=${encodeURIComponent(useCaseId)}`, {
        method: 'DELETE',
      });
    }
  } catch {
    // ignore — local van la source of truth tren thiet bi nay
  }
}

// Merge 1 lan: union(local, server) + day cac id chi co o local len server.
// Chien luoc merge don gian (union) — phu hop cho bookmark ca nhan.
function syncBookmarksWithServer(): Promise<void> {
  syncPromise ??= (async () => {
    try {
      const loggedIn = await isLoggedIn();
      if (!loggedIn) return;

      const res = await fetch('/api/bookmarks');
      if (!res.ok) return;
      const { data } = await res.json();
      const serverIds: string[] = (data ?? [])
        .map((row: { use_case_id?: string }) => row.use_case_id)
        .filter((id: unknown): id is string => typeof id === 'string');

      const local = getBookmarks();
      const localOnly = local.filter((id) => !serverIds.includes(id));

      // Day bookmark local-only len server (cross-device sync 1 chieu bo sung)
      await Promise.all(
        localOnly.map((id) =>
          fetch('/api/bookmarks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ use_case_id: id }),
          }).catch(() => undefined)
        )
      );

      const merged = Array.from(new Set([...local, ...serverIds]));
      const changed =
        merged.length !== local.length || merged.some((id) => !local.includes(id));
      if (changed) {
        writeBookmarks(merged);
      }
    } catch {
      // ignore sync errors
    } finally {
      syncPromise = null;
    }
  })();

  return syncPromise;
}

// ---------- Local bookmark API ----------

export function toggleBookmark(useCaseId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const current = getBookmarks();
    const exists = current.includes(useCaseId);
    const updated = exists
      ? current.filter((id) => id !== useCaseId)
      : [...current, useCaseId];
    writeBookmarks(updated);
    void pushBookmarkRemote(useCaseId, !exists);
    return !exists;
  } catch (error) {
    console.error('Failed to toggle bookmark', error);
    return false;
  }
}

export function isBookmarked(useCaseId: string): boolean {
  return getBookmarks().includes(useCaseId);
}

// React Hook to subscribe to bookmark changes across components
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setBookmarks(getBookmarks());
    setIsLoaded(true);
    void syncBookmarksWithServer();

    const handleUpdate = () => {
      setBookmarks(getBookmarks());
    };

    window.addEventListener('bookmarks-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('bookmarks-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const toggle = (id: string) => {
    return toggleBookmark(id);
  };

  return { bookmarks, toggle, isLoaded, count: bookmarks.length };
}
