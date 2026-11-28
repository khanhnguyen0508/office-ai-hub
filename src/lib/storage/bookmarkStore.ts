'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'office_ai_hub_bookmarks';

export function getBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to read bookmarks from localStorage', error);
    return [];
  }
}

export function toggleBookmark(useCaseId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const current = getBookmarks();
    const exists = current.includes(useCaseId);
    let updated: string[];
    if (exists) {
      updated = current.filter((id) => id !== useCaseId);
    } else {
      updated = [...current, useCaseId];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('bookmarks-updated'));
    return !exists;
  } catch (error) {
    console.error('Failed to toggle bookmark', error);
    return false;
  }
}

export function isBookmarked(useCaseId: string): boolean {
  const current = getBookmarks();
  return current.includes(useCaseId);
}

// React Hook to subscribe to bookmark changes across components
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setBookmarks(getBookmarks());
    setIsLoaded(true);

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
