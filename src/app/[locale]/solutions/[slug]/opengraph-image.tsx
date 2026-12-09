import { ImageResponse } from 'next/og';
import { getLocalizedUseCases } from '@/data/getLocalizedData';
import { Locale } from '@/i18n/routing';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const locale = (['vi', 'en', 'zh'].includes(params.locale) ? params.locale : 'vi') as Locale;
  const useCase = getLocalizedUseCases(locale).find((uc) => uc.slug === params.slug);

  const title = useCase?.title ?? 'OfficeAI Hub';
  const summary = useCase?.summary ?? 'Cẩm nang & Trợ thủ AI thực chiến cho dân văn phòng';
  const tool = useCase?.targetTool ?? 'AI Hub';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #0891b2 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#34d399' }}>OfficeAI Hub</div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(16, 185, 129, 0.22)',
              border: '1px solid rgba(52, 211, 153, 0.5)',
              color: '#a7f3d0',
            }}
          >
            {tool}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
          <div style={{ fontSize: 26, color: '#cbd5e1', lineHeight: 1.4 }}>{summary}</div>
        </div>

        <div style={{ fontSize: 20, color: '#94a3b8' }}>
          office-ai-hub-amber.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
