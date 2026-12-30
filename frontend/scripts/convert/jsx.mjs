// Sinh mã JSX từ cây IR (ir.mjs) / khuôn (lists.mjs) và mã JS cho dữ liệu.
import { getAttr, textOf } from './ir.mjs';

export const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
export const BOOL = new Set(['allowfullscreen', 'async', 'autofocus', 'autoplay', 'checked', 'controls', 'default', 'defer', 'disabled',
  'formnovalidate', 'hidden', 'inert', 'ismap', 'itemscope', 'loop', 'multiple', 'muted', 'nomodule', 'novalidate', 'open',
  'playsinline', 'readonly', 'required', 'reversed', 'selected', 'disablepictureinpicture', 'disableremoteplayback']);
const ATTR_MAP = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
  srcset: 'srcSet', crossorigin: 'crossOrigin', autocomplete: 'autoComplete', autoplay: 'autoPlay', allowfullscreen: 'allowFullScreen',
  frameborder: 'frameBorder', enctype: 'encType', contenteditable: 'contentEditable', spellcheck: 'spellCheck', novalidate: 'noValidate',
  colspan: 'colSpan', rowspan: 'rowSpan', datetime: 'dateTime', fetchpriority: 'fetchPriority', referrerpolicy: 'referrerPolicy',
  playsinline: 'playsInline', accesskey: 'accessKey', charset: 'charSet', 'http-equiv': 'httpEquiv', 'accept-charset': 'acceptCharset',
  itemprop: 'itemProp', itemscope: 'itemScope', itemtype: 'itemType', itemid: 'itemID', itemref: 'itemRef', inputmode: 'inputMode',
  enterkeyhint: 'enterKeyHint', autofocus: 'autoFocus', formaction: 'formAction', formmethod: 'formMethod', formenctype: 'formEncType',
  formnovalidate: 'formNoValidate', formtarget: 'formTarget', hreflang: 'hrefLang', marginheight: 'marginHeight', marginwidth: 'marginWidth',
  cellpadding: 'cellPadding', cellspacing: 'cellSpacing', usemap: 'useMap', srclang: 'srcLang', srcdoc: 'srcDoc', nomodule: 'noModule',
  popovertarget: 'popoverTarget', popovertargetaction: 'popoverTargetAction', disablepictureinpicture: 'disablePictureInPicture',
  disableremoteplayback: 'disableRemotePlayback', 'xlink:href': 'xlinkHref', 'xml:lang': 'xmlLang', 'xml:space': 'xmlSpace',
  'xmlns:xlink': 'xmlnsXlink', ismap: 'isMap', datatype: 'datatype',
};
// Thuộc tính SVG có gạch nối mà React đọc theo camelCase (stroke-width -> strokeWidth)
const SVG_HYPHEN = new Set(['alignment-baseline', 'baseline-shift', 'clip-path', 'clip-rule', 'color-interpolation',
  'color-interpolation-filters', 'color-profile', 'color-rendering', 'dominant-baseline', 'enable-background', 'fill-opacity', 'fill-rule',
  'flood-color', 'flood-opacity', 'font-family', 'font-size', 'font-size-adjust', 'font-stretch', 'font-style', 'font-variant',
  'font-weight', 'glyph-orientation-horizontal', 'glyph-orientation-vertical', 'image-rendering', 'letter-spacing', 'lighting-color',
  'marker-end', 'marker-mid', 'marker-start', 'overline-position', 'overline-thickness', 'paint-order', 'pointer-events',
  'rendering-intent', 'shape-rendering', 'stop-color', 'stop-opacity', 'strikethrough-position', 'strikethrough-thickness',
  'stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'stroke-opacity', 'stroke-width',
  'text-anchor', 'text-decoration', 'text-rendering', 'underline-position', 'underline-thickness', 'unicode-bidi', 'unicode-range',
  'units-per-em', 'vector-effect', 'word-spacing', 'writing-mode', 'vert-adv-y', 'horiz-adv-x', 'cap-height', 'x-height']);

export function reactAttr(name) {
  const l = name.toLowerCase();
  if (ATTR_MAP[l]) return ATTR_MAP[l];
  if (l.startsWith('data-') || l.startsWith('aria-')) return l;
  if (SVG_HYPHEN.has(l)) return l.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  return name; // thuộc tính lạ có gạch nối (vd: x-data) React giữ nguyên tên
}

// ---- style="..." -> object ----
function splitDecls(css) {
  const out = [];
  let cur = '';
  let depth = 0;
  let q = null;
  for (const ch of css) {
    if (q) { if (ch === q) q = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") q = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}
export function styleObject(css) {
  const obj = {};
  for (const decl of splitDecls(css)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop || val === '') continue;
    const key = prop.startsWith('--') ? prop
      : prop.toLowerCase().replace(/^-(webkit|moz|o)-/, (_, v) => v[0].toUpperCase() + v.slice(1) + '-').replace(/^-ms-/, 'ms-')
        .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    obj[key] = val;
  }
  return obj;
}

// ---- giá trị JS (dữ liệu) ----
const IDENT = /^[A-Za-z_$][\w$]*$/;
export function toJs(v, ind = 0) {
  const pad = '  '.repeat(ind);
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return JSON.stringify(v);
  if (typeof v !== 'object') return String(v);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    const one = `[${v.map((x) => toJs(x, 0)).join(', ')}]`;
    if (one.length <= 100 && !one.includes('\n')) return one;
    return `[\n${v.map((x) => pad + '  ' + toJs(x, ind + 1)).join(',\n')},\n${pad}]`;
  }
  const entries = Object.entries(v).map(([k, x]) => [IDENT.test(k) ? k : JSON.stringify(k), x]);
  if (!entries.length) return '{}';
  const one = `{ ${entries.map(([k, x]) => `${k}: ${toJs(x, 0)}`).join(', ')} }`;
  if (one.length <= 110 && !one.includes('\n')) return one;
  return `{\n${entries.map(([k, x]) => `${pad}  ${k}: ${toJs(x, ind + 1)}`).join(',\n')},\n${pad}}`;
}

// ---- JSX ----
const TEXT_INPUT = new Set(['text', 'search', 'email', 'url', 'tel', 'password', 'number', 'date', 'datetime-local', 'month', 'week', 'time', 'color', 'range']);
const inputType = (n) => { const t = getAttr(n, 'type'); return String((typeof t === 'object' && t ? t.vals?.[0] : t) || 'text').toLowerCase(); };
const SAFE_TEXT = /^[^\s{}<>&][^{}<>&\n]*$/;
const lit = (s) => JSON.stringify(s);
const attrLit = (s) => (/^[^"\\&{}\n<>]*$/.test(s) ? `"${s}"` : `{${lit(s)}}`);
function textJsx(v) {
  return SAFE_TEXT.test(v) && v === v.trimEnd() && !v.includes('  ') ? v : `{${lit(v)}}`;
}

/**
 * ctx: { mode: 'page' | 'layout' | 'tpl', expr(f), depth, key, nav, menuHref, list(n) -> { data, comp } }
 * Trả mảng dòng.
 */
export function emit(n, ctx, ind) {
  const pad = '  '.repeat(ind);
  switch (n.t) {
    case 'text': return [pad + (n.f ? `{${ctx.expr(n.f)}}` : textJsx(n.v))];
    case 'comp': return [`${pad}<${n.name}${n.props ? ' ' + n.props : ''} />`];
    case 'frag': return n.kids.flatMap((k) => emit(k, ctx, ind));
    case 'list': return emitList(n, ctx, ind);
    default: return emitEl(n, ctx, ind);
  }
}

function emitList(n, ctx, ind) {
  const pad = '  '.repeat(ind);
  if (n.comp) { // danh sách cấp trang -> component + mảng dữ liệu
    const use = n.data ? `<${n.comp} key={i} {...item} />` : `<${n.comp} key={i} />`;
    const head = n.data ? `${n.data}.map((item, i) =>` : `Array.from({ length: ${n.items.length} }, (_, i) =>`;
    return [`${pad}{${head} ${n.sep ? `[i > 0 && ' ', ${use}]` : use})}`];
  }
  // map tại chỗ: danh sách cấp layout (n.data) hoặc danh sách lồng trong khuôn (n.f / n.count)
  const d = ctx.depth;
  const mv = d ? `m${d + 1}` : 'm';
  const iv = d ? `i${d + 1}` : 'i';
  const src = n.data || (n.f ? ctx.expr(n.f) : null);
  const head = src ? `${src}.map((${mv}, ${iv}) =>` : `Array.from({ length: ${n.count ? ctx.expr(n.count) : n.n} }, (_, ${iv}) =>`;
  const body = emit(n.tpl, { ...ctx, mode: ctx.mode === 'layout' ? 'layout' : 'tpl', expr: (f) => `${mv}.${f}`, depth: d + 1, key: iv }, ind + 1);
  if (n.sep) return [`${pad}{${head} [${iv} > 0 && ' ', (`, ...body, `${pad})])}`];
  return [`${pad}{${head} (`, ...body, `${pad}))}`];
}

const valExpr = (v, ctx) => (typeof v === 'object' && v ? ctx.expr(v.f) : lit(v));

function emitEl(n, ctx, ind) {
  const pad = '  '.repeat(ind);
  const tag = n.tag;
  let kids = n.kids;
  const parts = [];
  if (ctx.key) parts.push(`key={${ctx.key}}`);
  let menuHref = null;
  let menuBase = null;
  const navLi = ctx.nav && tag === 'li' && getAttr(n, 'class') !== undefined && kids.find((k) => k.t === 'el' && k.tag === 'a');
  if (navLi) {
    const h = getAttr(navLi, 'href');
    if (h !== undefined) { menuHref = valExpr(h, ctx); menuBase = valExpr(getAttr(n, 'class'), ctx); }
  }
  // <select><option selected> -> defaultValue (React không đọc selected của option)
  if (tag === 'select') {
    const opts = [];
    const strip = (k) => {
      if (k.t !== 'el' || (k.tag !== 'option' && k.tag !== 'optgroup')) return k;
      if (k.tag === 'optgroup') return { ...k, kids: k.kids.map(strip) };
      if (getAttr(k, 'selected') === undefined) return k;
      opts.push(getAttr(k, 'value') ?? textOf(k));
      return { ...k, attrs: k.attrs.filter(([a]) => a !== 'selected') };
    };
    kids = kids.map(strip);
    if (opts.length) parts.push(`defaultValue={${toJs(getAttr(n, 'multiple') !== undefined ? opts : opts[opts.length - 1])}}`);
  }
  if (tag === 'textarea') {
    const t = kids.map((k) => (k.t === 'text' ? k.v : '')).join('').replace(/^\n/, '');
    if (t) parts.push(`defaultValue=${attrLit(t)}`);
    kids = [];
  }
  for (const [name, v] of n.attrs) {
    const l = name.toLowerCase();
    const isField = typeof v === 'object' && v;
    let jname = reactAttr(name);
    if (l === 'class' && menuHref) { parts.push(`className={navClass(${menuBase}, ${menuHref})}`); continue; }
    if (tag === 'a' && ctx.menuHref && l === 'aria-current') continue;
    // ô nhập chữ: value -> defaultValue (để người dùng gõ được); nút submit / checkbox / hidden... giữ value
    if ((tag === 'select' || (tag === 'input' && TEXT_INPUT.has(inputType(n)))) && l === 'value') jname = 'defaultValue';
    if (tag === 'input' && l === 'checked') { parts.push('defaultChecked'); continue; }
    if (l === 'style') {
      parts.push(isField ? `style={${ctx.expr(v.f)}}` : `style={${toJs(styleObject(v), ind)}}`);
      continue;
    }
    if (isField) { parts.push(`${jname}={${ctx.expr(v.f)}}`); continue; }
    if (BOOL.has(l) && (v === '' || v.toLowerCase() === l)) { parts.push(jname); continue; }
    parts.push(`${jname}=${attrLit(v)}`);
  }
  if (tag === 'a' && ctx.menuHref) parts.push(`aria-current={ariaCurrent(${ctx.menuBase}, ${ctx.menuHref})}`);
  const open = `<${tag}${parts.length ? ' ' + parts.join(' ') : ''}`;
  if (n.raw != null) {
    if (tag === 'template') return [`${pad}${open} dangerouslySetInnerHTML={{ __html: ${lit(n.raw)} }} />`];
    return n.raw ? [`${pad}${open}>{${lit(n.raw)}}</${tag}>`] : [`${pad}${open} />`];
  }
  if (VOID.has(tag) || !kids.length) return [`${pad}${open} />`];
  const kidCtx = { ...ctx, key: null, menuHref: null, menuBase: null };
  if (kids.length === 1 && kids[0].t === 'text') {
    const one = `${pad}${open}>${emit(kids[0], kidCtx, 0)[0]}</${tag}>`;
    if (one.length <= 130) return [one];
  }
  const lines = kids.flatMap((k) => emit(k, k === navLi ? { ...kidCtx, menuHref, menuBase } : kidCtx, ind + 1));
  return [`${pad}${open}>`, ...lines, `${pad}</${tag}>`];
}
