export type ExportFormat = 'md' | 'txt' | 'json';

export interface PromptExportPayload {
  id: string;
  title: string;
  category: string;
  aiTools: string[];
  variables: Record<string, string>;
  compiledPrompt: string;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildNotionMarkdown(payload: PromptExportPayload): string {
  const varsLines = Object.entries(payload.variables)
    .filter(([, v]) => v.trim() !== '')
    .map(([k, v]) => `- **${k}**: ${v}`)
    .join('\n');

  return [
    `# ${payload.title}`,
    '',
    `> **Category:** ${payload.category} | **AI Tools:** ${payload.aiTools.join(', ')}`,
    '',
    varsLines ? `## Parameters\n${varsLines}\n` : '',
    '## Prompt',
    '```text',
    payload.compiledPrompt,
    '```',
  ]
    .filter(Boolean)
    .join('\n');
}

export function downloadPromptFile(payload: PromptExportPayload, format: ExportFormat) {
  const safeName = payload.id || 'office-ai-prompt';

  if (format === 'md') {
    triggerDownload(`${safeName}.md`, buildNotionMarkdown(payload), 'text/markdown;charset=utf-8');
    return;
  }

  if (format === 'txt') {
    const txt = `${payload.title}\n${'='.repeat(payload.title.length)}\n\n${payload.compiledPrompt}\n`;
    triggerDownload(`${safeName}.txt`, txt, 'text/plain;charset=utf-8');
    return;
  }

  const json = JSON.stringify(
    {
      ...payload,
      exportedAt: new Date().toISOString(),
    },
    null,
    2
  );
  triggerDownload(`${safeName}.json`, json, 'application/json;charset=utf-8');
}
