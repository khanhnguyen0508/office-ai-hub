import { CATEGORIES } from './categories';
import { USE_CASES } from './useCases';
import { CATEGORIES_EN } from './locales/en/categories';
import { CATEGORIES_ZH } from './locales/zh/categories';
import { USE_CASES_EN } from './locales/en/useCases';
import { USE_CASES_ZH } from './locales/zh/useCases';
import { Category, DifficultyKey, UseCase } from '@/types';
import { Locale } from '@/i18n/routing';

function mapDifficultyKey(difficulty: string): DifficultyKey {
  if (difficulty === 'Trung cấp') return 'intermediate';
  if (difficulty === 'Nâng cao') return 'advanced';
  return 'beginner';
}

export function getLocalizedCategories(locale: Locale): Category[] {
  if (locale === 'vi') return CATEGORIES;

  const overlayMap = locale === 'en' ? CATEGORIES_EN : CATEGORIES_ZH;
  return CATEGORIES.map((cat) => {
    const overlay = overlayMap[cat.id];
    if (!overlay) return cat;
    return {
      ...cat,
      name: overlay.name,
      description: overlay.description,
    };
  });
}

export function getLocalizedUseCases(locale: Locale): UseCase[] {
  if (locale === 'vi') {
    return USE_CASES.map((uc) => ({
      ...uc,
      difficultyKey: mapDifficultyKey(uc.difficulty),
    }));
  }

  const overlayMap = locale === 'en' ? USE_CASES_EN : USE_CASES_ZH;

  return USE_CASES.map((uc) => {
    const difficultyKey = mapDifficultyKey(uc.difficulty);
    const overlay = overlayMap[uc.id];
    if (!overlay) {
      return { ...uc, difficultyKey };
    }

    return {
      ...uc,
      difficultyKey,
      title: overlay.title,
      summary: overlay.summary,
      difficulty: overlay.difficulty,
      estimatedTime: overlay.estimatedTime,
      tags: overlay.tags,
      benefits: overlay.benefits,
      workflow: overlay.workflow,
      beforeAfter: overlay.beforeAfter ?? uc.beforeAfter,
      commonMistakes: overlay.commonMistakes ?? uc.commonMistakes,
      promptTemplate: {
        ...uc.promptTemplate,
        variables: uc.promptTemplate.variables.map((v) => {
          const varOverlay = overlay.variableLabels?.[v.id];
          if (!varOverlay) return v;

          return {
            ...v,
            label: varOverlay.label,
            placeholder: varOverlay.placeholder ?? v.placeholder,
            helpText: varOverlay.helpText ?? v.helpText,
            options: v.options
              ? v.options.map((opt, idx) => ({
                  ...opt,
                  label: varOverlay.optionsLabels?.[idx] ?? opt.label,
                }))
              : undefined,
          };
        }),
      },
    };
  });
}

export function getLocalizedUseCaseBySlug(
  slug: string,
  locale: Locale
): UseCase | undefined {
  return getLocalizedUseCases(locale).find((item) => item.slug === slug);
}
