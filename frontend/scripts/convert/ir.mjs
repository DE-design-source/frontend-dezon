// Cây trung gian (IR) dựng từ cây parse5 (parse5 đọc HTML theo đúng chuẩn trình duyệt,
// nên HTML lỗi của trang gốc - thẻ lồng sai, thiếu thẻ đóng - ra đúng cây mà trình duyệt dựng).
//   { t: 'el', tag, svg, attrs: [[tên, giá trị]], kids, raw? }   raw = nội dung thô của style / script / template
//   { t: 'text', v }
import { serialize } from 'parse5';

const SVG_NS = 'http://www.w3.org/2000/svg';
export const EXEC_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module', 'text/ecmascript', 'application/ecmascript']);
const PRE = new Set(['pre', 'textarea', 'listing', 'plaintext']);
// Khoảng trắng giữa 2 phần tử khối không hiển thị -> bỏ cho JSX gọn
const BLOCKISH = new Set(['address', 'article', 'aside', 'blockquote', 'dd', 'details', 'dialog', 'div', 'dl', 'dt', 'fieldset',
  'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'nav', 'ol', 'p', 'section',
  'summary', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'ul', 'script', 'style', 'link', 'meta', 'noscript', 'template',
  'title', 'head', 'body', 'html', 'colgroup', 'col', 'caption', 'select', 'option', 'optgroup', 'datalist', 'source', 'track', 'picture', 'video', 'audio']);
const NS_ATTRS_OK = new Set(['xlink:href', 'xml:lang', 'xml:space', 'xmlns:xlink']);

export const getAttr = (n, name) => n.attrs?.find(([k]) => k === name)?.[1];
export const hasClass = (n, c) => (getAttr(n, 'class') || '').split(/\s+/).includes(c);
export const isEl = (n, tag) => n?.t === 'el' && (!tag || n.tag === tag);

export function textOf(n) {
  if (n.t === 'text') return n.v;
  if (n.raw != null) return '';
  return (n.kids || []).map(textOf).join('');
}

export function walk(n, fn, parent = null) {
  fn(n, parent);
  for (const k of n.kids || []) walk(k, fn, n);
  for (const it of n.items || []) walk(it, fn, n);
}

export function findAll(n, pred) {
  const out = [];
  walk(n, (x) => { if (x.t === 'el' && pred(x)) out.push(x); });
  return out;
}

const parseAttrs = (node) => node.attrs.map((a) => [a.prefix ? `${a.prefix}:${a.name}` : a.name, a.value]);

/**
 * Đổi thuộc tính mà React không dựng y được thành data-dz-raw-*; services/rawAttrs.js gắn lại đúng thuộc tính gốc sau khi dựng
 * (onclick="...", href="javascript:...", style có !important, src rỗng, thuộc tính có namespace lạ).
 */
function rawify(tag, attrs) {
  return attrs.map(([name, v]) => {
    const l = name.toLowerCase();
    const raw = /^on[a-z]+$/.test(l)
      || (/^(href|src|action|formaction|xlink:href)$/.test(l) && /^\s*javascript:/i.test(v))
      || (l === 'style' && /!important/i.test(v))
      || (l === 'src' && v === '')
      || (l === 'href' && v === '' && tag !== 'a')
      || (l.includes(':') && !NS_ATTRS_OK.has(l))
      || (l === 'value' && (tag === 'select' || tag === 'textarea')); // React coi value của select/textarea là trạng thái, không ghi ra DOM
    return raw ? [`data-dz-raw-${l.replace(/:/g, '__')}`, v] : [name, v];
  });
}

/** ctx.scripts: nhận script chạy được (theo thứ tự tài liệu), các script này bỏ khỏi cây */
export function buildIR(node, ctx, inPre = false) {
  if (node.nodeName === '#text') {
    return { t: 'text', v: inPre ? node.value : node.value.replace(/[ \t\n\r\f]+/g, ' ') };
  }
  if (!node.tagName) return null; // comment, doctype
  const tag = node.tagName;
  const svg = node.namespaceURI === SVG_NS;
  let attrs = parseAttrs(node);
  if (tag === 'script') {
    const type = (attrs.find(([k]) => k === 'type')?.[1] || '').trim().toLowerCase();
    const code = node.childNodes.map((c) => c.value || '').join('');
    if (EXEC_TYPES.has(type)) {
      const rest = Object.fromEntries(attrs.filter(([k]) => k !== 'src'));
      const src = attrs.find(([k]) => k === 'src')?.[1];
      ctx.scripts.push(src ? { src, attrs: rest } : { code, attrs: rest });
      return null;
    }
    if (type === 'text/plain') return null; // script đã tắt (vd: Google Analytics của bản clone)
    // script dữ liệu (JSON-LD, speculationrules): React không dựng thẻ script trong JSX -> đưa lên <head>
    ctx.dataScripts?.push({ tag: 'script', attrs: Object.fromEntries(attrs), text: code });
    return null;
  }
  attrs = rawify(tag, attrs);
  if (tag === 'style') return { t: 'el', tag, svg, attrs, kids: [], raw: node.childNodes.map((c) => c.value || '').join('') };
  if (tag === 'template') return { t: 'el', tag, svg, attrs, kids: [], raw: serialize(node.content) };
  if (tag === 'noscript') return { t: 'el', tag, svg, attrs, kids: [] }; // trình duyệt bật JS không hiển thị noscript
  const pre = inPre || PRE.has(tag);
  const kids = node.childNodes.map((c) => buildIR(c, ctx, pre)).filter(Boolean);
  return { t: 'el', tag, svg, attrs, kids: tidyKids(kids, tag, svg, pre) };
}

const blockish = (n) => n?.t === 'comp' || (n?.t === 'el' && BLOCKISH.has(n.tag));

function tidyKids(kids, tag, svg, pre) {
  // gộp text liền nhau (do bỏ comment)
  const merged = [];
  for (const k of kids) {
    const last = merged[merged.length - 1];
    if (k.t === 'text' && last?.t === 'text') last.v += k.v;
    else merged.push(k);
  }
  if (pre) return merged;
  const parentBlock = BLOCKISH.has(tag);
  const keepWsInSvg = tag === 'text' || tag === 'tspan' || tag === 'textPath';
  return merged.filter((k, i) => {
    if (k.t !== 'text') return true;
    if (k.v === '') return false;
    if (k.v.trim() !== '') return true;
    if (svg && !keepWsInSvg) return false;
    const prev = merged[i - 1];
    const next = merged[i + 1];
    const prevOk = prev ? blockish(prev) : parentBlock;
    const nextOk = next ? blockish(next) : parentBlock;
    return !(prevOk && nextOk);
  });
}

/** Chuỗi so sánh 2 cây (bỏ qua vị trí) */
export const irKey = (n) => JSON.stringify(n, (k, v) => (k === 'itemShape' ? undefined : v));
