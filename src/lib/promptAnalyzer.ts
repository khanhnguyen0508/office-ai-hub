export interface PromptAnalysis {
  score: number;
  tokens: number;
  checks: {
    hasRole: boolean;
    hasStructure: boolean;
    hasVariables: boolean;
    hasGoodLength: boolean;
  };
}

const ROLE_PATTERN =
  /\b(act as|you are|role|persona|đóng vai|vai trò|bạn là|chuyên gia|扮演|你是|角色)\b/i;
const STRUCTURE_PATTERN =
  /\b(format|output|bullet|table|json|markdown|bảng|danh sách|định dạng|kết quả|yêu cầu|trình bày|格式|输出|表格|列表)\b/i;
const VARIABLE_PATTERN = /\{\{\s*[^{}]+?\s*\}\}|\{[a-zA-Z0-9_]+\}/;

/**
 * Ước tính nhanh số token không cần thư viện tokenizer nặng.
 * Xấp xỉ: tiếng Việt/Trung mật độ token cao hơn tiếng Anh.
 */
export function estimateTokens(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const nonAscii = (trimmed.match(/[^\x00-\x7F]/g) ?? []).length;
  const ascii = trimmed.length - nonAscii;
  return Math.max(1, Math.round(ascii / 4 + nonAscii / 2.2));
}

/**
 * Chấm điểm chất lượng prompt dựa trên các tiêu chí prompt engineering cơ bản.
 */
export function analyzePrompt(text: string): PromptAnalysis {
  const trimmed = text.trim();
  const tokens = estimateTokens(trimmed);

  const hasRole = ROLE_PATTERN.test(trimmed);
  const hasStructure = STRUCTURE_PATTERN.test(trimmed);
  const hasVariables = VARIABLE_PATTERN.test(trimmed);
  const hasGoodLength = trimmed.length >= 60;

  let score = 0;
  if (hasRole) score += 25;
  if (hasStructure) score += 25;
  if (hasVariables) score += 25;
  if (hasGoodLength) score += 25;

  return {
    score,
    tokens,
    checks: { hasRole, hasStructure, hasVariables, hasGoodLength },
  };
}
