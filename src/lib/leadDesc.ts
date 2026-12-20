// 頁面 meta description 的補位：frontmatter summary 太短（Bing 會判「描述太短」）時，
// 改用該篇正文第一段的前幾句。只取本文自己的句子，不加通用字串。
export const SHORT_SUMMARY = 25;
const MAX = 110;

export function leadDescription(body: string): string | null {
  const paras = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(import |export |#|<|!\[|[-*] |\d+\. |\{|>|\|)/.test(p));
  if (!paras.length) return null;
  const text = paras[0]
    .replace(/<[^>]+>/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\{[^}]*\}/g, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, "");
  const sentences = text.match(/[^。！？]+[。！？]?/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if (/^以下/.test(s)) break;
    if (out && (out + s).length > MAX) break;
    out += s;
  }
  out = out.replace(/[：:]$/, "。");
  return out.length >= SHORT_SUMMARY ? out : null;
}
