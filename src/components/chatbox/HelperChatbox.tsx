'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  RotateCcw, 
  ChevronRight,
  HelpCircle,
  Zap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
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

const FAQ_DATABASE: { keywords: string[]; question: string; answer: string }[] = [
  {
    keywords: ['dynamic prompt builder', 'prompt builder', 'điền biến số', 'biến số', 'tùy biến prompt'],
    question: 'Dynamic Prompt Builder là gì và dùng ra sao?',
    answer: `**Dynamic Prompt Builder** là công cụ giúp bạn không cần sửa prompt thủ công:\n\n1. **Chọn bài viết** bạn cần (ví dụ: *Soạn email nhắc nợ*).\n2. **Điền form biến số** (tên đối tác, số tiền, giọng điệu...).\n3. **Live Preview** sẽ tự động ghép thành câu lệnh chuẩn xác ngay lập tức.\n4. Bấm **"Sao chép Prompt (1-Click)"** hoặc mở trực tiếp trên ChatGPT/Claude/Gemini!`
  },
  {
    keywords: ['excel', 'hàm excel', 'bảng tính', 'xlookup', 'vlookup', 'công thức'],
    question: 'Làm sao để tạo hàm Excel tra cứu đa điều kiện?',
    answer: `Rất đơn giản:\n\n1. Vào mục giải pháp **"Tạo Hàm Excel / Google Sheets Tra Cứu Đa Điều Kiện"**.\n2. Chọn phần mềm bạn dùng (*Excel 365*, *Excel 2016* hoặc *Google Sheets*).\n3. Nhập tên cột cần lấy kết quả và các điều kiện cần khớp.\n4. AI sẽ xuất công thức hoàn chỉnh kèm hàm bẫy lỗi \`IFERROR\` để bảng tính không bị lỗi \`#N/A\`!`
  },
  {
    keywords: ['bookmark', 'lưu', 'kho yêu thích', 'library', 'thư viện'],
    question: 'Làm thế nào để lưu bài viết vào Kho yêu thích?',
    answer: `Bạn chỉ cần bấm vào **biểu tượng Bookmark (🔖)** trên bất kỳ thẻ giải pháp nào.\n\n- Dữ liệu được lưu ngay vào trình duyệt của bạn (không cần đăng nhập).\n- Bấm vào mục **"Kho yêu thích"** trên thanh menu để xem lại các prompt đã lưu hoặc bấm **"Xuất toàn bộ Prompt"** để copy tất cả chỉ với 1 click!`
  },
  {
    keywords: ['chatgpt', 'claude', 'gemini', 'mở trực tiếp', 'copy'],
    question: 'Cách đưa prompt vào ChatGPT / Claude / Gemini?',
    answer: `Trong ô **Dynamic Prompt Builder**, bạn có 2 cách:\n\n- **Cách 1:** Bấm nút **"Sao chép Prompt hoàn chỉnh"** ➔ Mở AI bạn hay dùng và nhấn \`Ctrl + V\` (hoặc \`Cmd + V\`) để dán.\n- **Cách 2:** Bấm các nút tắt **"ChatGPT"**, **"Claude"** hoặc **"Gemini"** bên dưới ô xem trước để mở ứng dụng AI với câu lệnh đã được chuẩn bị sẵn!`
  },
  {
    keywords: ['bộ lọc', 'tìm kiếm', 'phòng ban', 'kế toán', 'nhân sự', 'marketing', 'sales'],
    question: 'Làm sao để tìm giải pháp theo đúng ngành nghề của tôi?',
    answer: `Bạn bấm vào menu **"Tất cả giải pháp"**:\n\n- Chọn theo phòng ban: *Kế toán & Tài chính*, *Nhân sự & Tuyển dụng*, *Marketing*, *Kinh doanh*, hoặc *Hành chính*.\n- Có thể kết hợp lọc theo công cụ AI (*ChatGPT*, *Claude*, *Gemini*) và mức độ khó (*Cơ bản*, *Nâng cao*) để chọn đúng bài toán bạn cần!`
  }
];

export function HelperChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'Xin chào! 👋 Mình là **Trợ lý OfficeAI**. Bạn có thắc mắc gì về cách sử dụng các tính năng trên website không? Bạn có thể chọn câu hỏi nhanh bên dưới hoặc tự gõ câu hỏi nhé!',
      timestamp: 'Vừa xong'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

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
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    // Analyze query and match with FAQ database
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let matchedAnswer: string | null = null;

      for (const faq of FAQ_DATABASE) {
        if (faq.keywords.some((kw) => lowerText.includes(kw))) {
          matchedAnswer = faq.answer;
          break;
        }
      }

      if (!matchedAnswer) {
        matchedAnswer = `Cảm ơn bạn đã hỏi! Với câu hỏi này, bạn có thể tham khảo mục **"Tất cả giải pháp"** trên thanh menu để duyệt qua các tình huống văn phòng thực tế, hoặc thử một trong các chủ đề phổ biến: **Hàm Excel**, **Dynamic Prompt Builder**, **Lưu Bookmark**, hay **Email nhắc công nợ** nhé! 😊`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: matchedAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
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
        text: 'Cuộc trò chuyện đã được làm mới. Bạn muốn tìm hiểu về tính năng nào của OfficeAI Hub?',
        timestamp: 'Vừa xong'
      }
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold text-xs sm:text-sm rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label="Mở trợ lý hướng dẫn"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-emerald-100" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-300 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full" />
          </div>
          <span>Hỏi cách dùng web</span>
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
                <h3 className="font-bold text-sm leading-tight">Trợ Lý OfficeAI</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-100 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  Sẵn sàng giải đáp 24/7
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Làm mới trò chuyện"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Đóng chatbox"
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
                <span className="animate-pulse">Trợ lý đang suy nghĩ...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Questions */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 overflow-x-auto flex gap-1.5 no-scrollbar">
            {FAQ_DATABASE.map((faq, idx) => (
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
              placeholder="Hỏi về cách dùng tính năng..."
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
