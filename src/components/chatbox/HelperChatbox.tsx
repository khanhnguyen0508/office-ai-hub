'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Locale } from '@/i18n/routing';
import {
  X,
  Send,
  Bot,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

interface FaqItem {
  keywords: string[];
  question: string;
  answer: string;
}

function formatMessageText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic text-emerald-800">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="px-1.5 py-0.5 bg-slate-100 text-emerald-700 rounded text-[11px] font-mono font-semibold">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

const FAQ_BY_LOCALE: Record<Locale, FaqItem[]> = {
  vi: [
    {
      keywords: ['dynamic prompt builder', 'prompt builder', 'điền biến số', 'biến số', 'tùy biến prompt'],
      question: 'Dynamic Prompt Builder là gì và dùng ra sao?',
      answer: `**Dynamic Prompt Builder** là công cụ giúp bạn không cần sửa prompt thủ công:\n\n1. **Chọn bài viết** bạn cần (ví dụ: *Soạn email nhắc nợ*).\n2. **Điền form biến số** (tên đối tác, số tiền, giọng điệu...).\n3. **Live Preview** sẽ tự động ghép thành câu lệnh chuẩn xác ngay lập tức.\n4. Bấm **"Sao chép Prompt (1-Click)"** hoặc mở trực tiếp trên ChatGPT/Claude/Gemini!`,
    },
    {
      keywords: ['excel', 'hàm excel', 'bảng tính', 'xlookup', 'vlookup', 'công thức'],
      question: 'Làm sao để tạo hàm Excel tra cứu đa điều kiện?',
      answer: `Rất đơn giản:\n\n1. Vào mục giải pháp **"Tạo Hàm Excel / Google Sheets Tra Cứu Đa Điều Kiện"**.\n2. Chọn phần mềm bạn dùng (*Excel 365*, *Excel 2016* hoặc *Google Sheets*).\n3. Nhập tên cột cần lấy kết quả và các điều kiện cần khớp.\n4. AI sẽ xuất công thức hoàn chỉnh kèm hàm bẫy lỗi \`IFERROR\` để bảng tính không bị lỗi \`#N/A\`!`,
    },
    {
      keywords: ['bookmark', 'lưu', 'kho yêu thích', 'library', 'thư viện'],
      question: 'Làm thế nào để lưu bài viết vào Kho yêu thích?',
      answer: `Bạn chỉ cần bấm vào **biểu tượng Bookmark (🔖)** trên bất kỳ thẻ giải pháp nào.\n\n- Dữ liệu được lưu ngay vào trình duyệt của bạn (không cần đăng nhập).\n- Bấm vào mục **"Kho yêu thích"** trên thanh menu để xem lại các prompt đã lưu hoặc bấm **"Xuất toàn bộ Prompt"** để copy tất cả chỉ với 1 click!`,
    },
    {
      keywords: ['chatgpt', 'claude', 'gemini', 'mở trực tiếp', 'copy'],
      question: 'Cách đưa prompt vào ChatGPT / Claude / Gemini?',
      answer: `Trong ô **Dynamic Prompt Builder**, bạn có 2 cách:\n\n- **Cách 1:** Bấm nút **"Sao chép Prompt hoàn chỉnh"** ➔ Mở AI bạn hay dùng và nhấn \`Ctrl + V\` (hoặc \`Cmd + V\`) để dán.\n- **Cách 2:** Bấm các nút tắt **"ChatGPT"**, **"Claude"** hoặc **"Gemini"** bên dưới ô xem trước để mở ứng dụng AI với câu lệnh đã được chuẩn bị sẵn!`,
    },
    {
      keywords: ['bộ lọc', 'tìm kiếm', 'phòng ban', 'kế toán', 'nhân sự', 'marketing', 'sales'],
      question: 'Làm sao để tìm giải pháp theo đúng ngành nghề của tôi?',
      answer: `Bạn bấm vào menu **"Tất cả giải pháp"**:\n\n- Chọn theo phòng ban: *Kế toán & Tài chính*, *Nhân sự & Tuyển dụng*, *Marketing*, *Kinh doanh*, hoặc *Hành chính*.\n- Có thể kết hợp lọc theo công cụ AI (*ChatGPT*, *Claude*, *Gemini*) và mức độ khó (*Cơ bản*, *Nâng cao*) để chọn đúng bài toán bạn cần!`,
    },
  ],
  en: [
    {
      keywords: ['dynamic prompt builder', 'prompt builder', 'variables', 'customize'],
      question: 'What is Dynamic Prompt Builder and how do I use it?',
      answer: `**Dynamic Prompt Builder** lets you build tailored prompts without manual editing:\n\n1. **Pick a solution** (e.g. *Overdue Payment Reminder*).\n2. **Fill in the variable form** (company name, amount, tone...).\n3. **Live Preview** assembles the complete prompt in real time.\n4. Click **"Copy Complete Prompt (1-Click)"** or open directly in ChatGPT/Claude/Gemini!`,
    },
    {
      keywords: ['excel', 'formula', 'spreadsheet', 'xlookup', 'vlookup'],
      question: 'How do I generate multi-condition Excel lookup formulas?',
      answer: `It takes just 4 steps:\n\n1. Open **"Generate Multi-Condition Excel / Google Sheets Lookup Formulas"**.\n2. Choose your software (*Excel 365*, *Excel 2016*, or *Google Sheets*).\n3. Enter the target column and matching conditions.\n4. AI generates the formula wrapped in \`IFERROR\` so your sheet never shows \`#N/A\`!`,
    },
    {
      keywords: ['bookmark', 'save', 'library', 'favorites'],
      question: 'How do I save solutions to my Saved Library?',
      answer: `Click the **Bookmark icon** on any solution card.\n\n- Your bookmarks are saved locally in your browser (no login required).\n- Open **"Saved Library"** in the top menu to review saved prompts or click **"Export All Prompts"** in one click!`,
    },
    {
      keywords: ['chatgpt', 'claude', 'gemini', 'copy', 'open'],
      question: 'How do I send a prompt to ChatGPT / Claude / Gemini?',
      answer: `Inside **Dynamic Prompt Builder**, you have two options:\n\n- **Option 1:** Click **"Copy Complete Prompt (1-Click)"** and paste with \`Ctrl + V\` (or \`Cmd + V\`).\n- **Option 2:** Click the **"ChatGPT"**, **"Claude"**, or **"Gemini"** shortcut buttons below the preview!`,
    },
    {
      keywords: ['filter', 'search', 'department', 'accounting', 'hr', 'marketing', 'sales'],
      question: 'How do I find solutions for my specific department?',
      answer: `Click **"All Solutions"** in the top menu:\n\n- Filter by department: *Accounting & Finance*, *HR & Training*, *Marketing*, *Sales*, or *Admin*.\n- Combine with AI tool (*ChatGPT*, *Claude*, *Gemini*) and difficulty level!`,
    },
  ],
  zh: [
    {
      keywords: ['dynamic prompt builder', '提示词生成器', '变量', '自定义'],
      question: '什么是动态提示词生成器？如何使用？',
      answer: `**智能动态提示词生成器**让您无需手动修改提示词：\n\n1. **选择办公场景**（如：*客户催款邮件*）。\n2. **填写参数表单**（公司名称、金额、语气等）。\n3. **实时预览**将立即拼接完整提示词。\n4. 点击 **“一键复制完整提示词”** 或直接在 ChatGPT/Claude/Gemini 中打开！`,
    },
    {
      keywords: ['excel', '公式', '表格', 'xlookup', 'vlookup'],
      question: '如何生成多条件查找的 Excel 公式？',
      answer: `只需 4 步即可完成：\n\n1. 进入 **“生成支持多条件查找与自动容错的 Excel 公式”** 方案。\n2. 选择您的软件版本（*Excel 365*、*Excel 2016* 或 *Google Sheets*）。\n3. 填写目标列与匹配条件。\n4. AI 将输出内置 \`IFERROR\` 容错的完整公式，告别 \`#N/A\` 报错！`,
    },
    {
      keywords: ['bookmark', '收藏', '收藏库', 'library'],
      question: '如何将方案保存到我的收藏库？',
      answer: `只需点击任意方案卡片右上角的 **书签图标**。\n\n- 数据会安全保存在您的本地浏览器中（无需登录）。\n- 点击顶部菜单的 **“我的收藏”** 即可随时查看，或点击 **“导出全部提示词”** 一键复制！`,
    },
    {
      keywords: ['chatgpt', 'claude', 'gemini', '复制', '打开'],
      question: '如何将提示词发送到 ChatGPT / Claude / Gemini？',
      answer: `在 **智能动态提示词生成器** 中有两种方式：\n\n- **方式一：** 点击 **“一键复制完整提示词”**，然后在 AI 工具中按 \`Ctrl + V\`（或 \`Cmd + V\`）粘贴。\n- **方式二：** 直接点击预览框下方的 **ChatGPT**、**Claude** 或 **Gemini** 快捷按钮！`,
    },
    {
      keywords: ['筛选', '搜索', '部门', '财务', '人事', '市场', '销售'],
      question: '如何按我的业务部门查找对应方案？',
      answer: `请点击顶部菜单的 **“全部方案”**：\n\n- 按部门筛选：*财务与会计*、*人力资源与培训*、*市场营销*、*销售* 或 *行政管理*。\n- 还可叠加按 AI 工具（*ChatGPT*、*Claude*、*Gemini*）和难度等级精准筛选！`,
    },
  ],
};

export function HelperChatbox() {
  const locale = useLocale() as Locale;
  const t = useTranslations('Chatbox');
  const faqDatabase = FAQ_BY_LOCALE[locale];

  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: t('welcome'),
      timestamp: t('justNow'),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: `welcome-${locale}`,
        sender: 'bot',
        text: t('welcome'),
        timestamp: t('justNow'),
      },
    ]);
  }, [locale, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let matchedAnswer: string | null = null;

      for (const faq of faqDatabase) {
        if (faq.keywords.some((kw) => lowerText.includes(kw))) {
          matchedAnswer = faq.answer;
          break;
        }
      }

      if (!matchedAnswer) {
        matchedAnswer = t('fallback');
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: matchedAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'bot',
        text: t('resetMessage'),
        timestamp: t('justNow'),
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-xs sm:text-sm rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label={t('openAria')}
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-emerald-100" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-300 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full" />
          </div>
          <span>{t('toggleText')}</span>
        </button>
      )}

      {/* Chat Popover Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[380px] h-[520px] bg-white rounded-3xl border border-slate-200/90 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-4 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight">{t('assistantName')}</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-100 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  {t('statusOnline')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title={t('resetTitle')}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title={t('closeTitle')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/60 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-emerald-500 text-white rounded-br-xs shadow-xs'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-2xs'
                  }`}
                >
                  {formatMessageText(msg.text)}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-slate-400 pl-9">
                <span className="animate-pulse">{t('typing')}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 overflow-x-auto flex gap-1.5 no-scrollbar">
            {faqDatabase.map((faq, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(faq.question)}
                className="flex-shrink-0 px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 rounded-lg text-[11px] font-medium transition-colors border border-slate-200/60"
              >
                {faq.question}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={t('inputPlaceholder')}
              className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-slate-800"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim()}
              className="p-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl transition-all shadow-xs disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
