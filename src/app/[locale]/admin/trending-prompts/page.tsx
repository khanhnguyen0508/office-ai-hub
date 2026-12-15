'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { Check, X, Trash2, Plus, Sparkles, Loader2, ExternalLink } from 'lucide-react';

interface TrendingPrompt {
  id: string;
  title: string;
  description: string;
  prompt_text: string;
  tags: string[];
  target_tool: string;
  source_url: string | null;
  status: 'pending' | 'published' | 'rejected';
  created_at: string;
}

export default function AdminTrendingPromptsPage() {
  const t = useTranslations('AdminTrending');
  const [items, setItems] = useState<TrendingPrompt[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'published' | 'rejected'>('pending');
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [promptText, setPromptText] = useState('');
  const [tagsInput, setTagsInput] = useState('Hài hước, Giải trí');
  const [targetTool, setTargetTool] = useState('ChatGPT');
  const [submitting, setSubmitting] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const qs = filter === 'all' ? '' : `?status=${filter}`;
      const res = await fetch(`/api/admin/trending-prompts${qs}`);
      if (res.ok) {
        const data = await res.json();
        setItems(data.items ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleStatusChange = async (id: string, status: 'published' | 'rejected') => {
    const res = await fetch('/api/admin/trending-prompts', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      fetchItems();
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/trending-prompts?id=${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleAddManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !promptText.trim()) return;
    setSubmitting(true);
    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const res = await fetch('/api/admin/trending-prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          prompt_text: promptText,
          tags,
          target_tool: targetTool,
          status: 'published',
        }),
      });
      if (res.ok) {
        setTitle('');
        setDescription('');
        setPromptText('');
        setShowAddForm(false);
        fetchItems();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            {t('title')}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {t('subtitle')}
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          {t('addManual')}
        </button>
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddManual}
          className="mb-6 p-5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 space-y-4"
        >
          <h2 className="font-semibold text-lg">{t('formTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">{t('fieldTitle')}</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('fieldTitlePlaceholder')}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{t('fieldTool')}</label>
              <select
                value={targetTool}
                onChange={(e) => setTargetTool(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-sm"
              >
                <option value="ChatGPT">ChatGPT</option>
                <option value="Gemini">Gemini</option>
                <option value="Claude">Claude</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('fieldDescription')}</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('fieldDescriptionPlaceholder')}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('fieldPrompt')}</label>
            <textarea
              required
              rows={4}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder={t('fieldPromptPlaceholder')}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t('fieldTags')}</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? t('saving') : t('savePublish')}
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-2 mb-4">
        {(
          [
            ['pending', t('filterPending')],
            ['published', t('filterPublished')],
            ['rejected', t('filterRejected')],
            ['all', t('filterAll')],
          ] as const
        ).map(([tab, label]) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              filter === tab
                ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          {t('loading')}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-gray-500 border border-dashed rounded-xl">
          {t('empty')}
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-base">{item.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                      {item.target_tool}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        item.status === 'published'
                          ? 'bg-green-50 text-green-700'
                          : item.status === 'rejected'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.status !== 'published' && (
                    <button
                      onClick={() => handleStatusChange(item.id, 'published')}
                      title={t('approvePublish')}
                      className="p-2 rounded-lg bg-green-50 text-green-700 hover:bg-green-100"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  {item.status !== 'rejected' && (
                    <button
                      onClick={() => handleStatusChange(item.id, 'rejected')}
                      title={t('reject')}
                      className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    title={t('delete')}
                    className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <pre className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/60 text-xs whitespace-pre-wrap font-mono">
                {item.prompt_text}
              </pre>

              <div className="mt-3 flex items-center justify-between flex-wrap gap-2 text-xs text-gray-500">
                <div className="flex gap-1.5 flex-wrap">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                {item.source_url && (
                  <a
                    href={item.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                  >
                    {t('sourceRef')} <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
