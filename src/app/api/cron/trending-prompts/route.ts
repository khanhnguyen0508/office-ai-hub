import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const maxDuration = 60;

interface GeneratedPrompt {
  title: string;
  description: string;
  prompt_text: string;
  tags: string[];
  target_tool?: string;
  source_url?: string;
}

const SEARCH_TOPICS = [
  'funny ChatGPT prompts roleplay',
  'creative fun AI prompts games',
  'hilarious AI prompts to try for fun',
  'entertaining Gemini Claude prompts',
];

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY is not configured' },
      { status: 500 }
    );
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase admin client is not configured' },
      { status: 500 }
    );
  }

  const topic = SEARCH_TOPICS[Math.floor(Math.random() * SEARCH_TOPICS.length)];

  const systemPrompt = `Bạn là biên tập viên sáng tạo chuyên tổng hợp các câu lệnh (AI prompt) miễn phí, vui vẻ và giải trí.
Hãy tìm kiếm trên Google với chủ đề: "${topic}", sau đó chọn lọc và BIÊN TẬP LẠI (viết lại bằng ngôn từ tự nhiên, không copy nguyên văn) 5 câu lệnh AI thú vị nhất.

Yêu cầu bắt buộc:
1. Chỉ chọn các prompt MIỄN PHÍ, mang tính giải trí/vui vẻ (roleplay hài hước, mini-game, kể chuyện, sáng tạo).
2. Tuyệt đối an toàn (SFW): KHÔNG 18+, KHÔNG bạo lực, KHÔNG chính trị, KHÔNG công kích cá nhân.
3. Trả về ĐÚNG định dạng JSON array (không bọc markdown, không giải thích thêm) gồm 5 object với các trường:
   - "title": Tiêu đề ngắn gọn, hấp dẫn bằng tiếng Việt (tối đa 80 ký tự)
   - "description": Mô tả ngắn cách dùng & điểm vui của prompt bằng tiếng Việt (1-2 câu)
   - "prompt_text": Nội dung câu lệnh hoàn chỉnh bằng tiếng Việt (có thể chèn [biến] để người dùng tự điền)
   - "tags": Mảng 2-3 tag tiếng Việt (ví dụ: ["Hài hước", "Roleplay", "Mini-game"])
   - "target_tool": Một trong ["ChatGPT", "Gemini", "Claude"]
   - "source_url": URL nguồn tham khảo nếu có (hoặc chuỗi rỗng "")`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${geminiApiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }],
          tools: [{ google_search: {} }],
          generationConfig: {
            temperature: 0.8,
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { error: 'Gemini API error', details: errText },
        { status: 502 }
      );
    }

    const data = await res.json();
    const rawText: string =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

    const jsonMatch = rawText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: 'Failed to parse JSON from Gemini response', rawText },
        { status: 500 }
      );
    }

    const prompts: GeneratedPrompt[] = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(prompts) || prompts.length === 0) {
      return NextResponse.json(
        { error: 'No prompts generated' },
        { status: 500 }
      );
    }

    const rows = prompts.map((p) => ({
      title: String(p.title || 'Prompt vui vẻ').slice(0, 255),
      description: String(p.description || ''),
      prompt_text: String(p.prompt_text || ''),
      tags: Array.isArray(p.tags) ? p.tags.slice(0, 5) : ['Giải trí'],
      target_tool: p.target_tool || 'ChatGPT',
      source_url: p.source_url || null,
      status: 'pending',
    }));

    const { data: inserted, error: dbError } = await supabase
      .from('trending_prompts')
      .insert(rows)
      .select('id, title, status');

    if (dbError) {
      return NextResponse.json(
        { error: 'Database insert error', details: dbError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      topic,
      insertedCount: inserted?.length ?? 0,
      items: inserted,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Unexpected error',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
