// Tìm các phần tử lặp lại (thẻ dự án, thẻ studio, mục menu...) và tách thành "khuôn + dữ liệu":
//   khuôn  -> component (hoặc .map() tại chỗ), phần giống nhau giữ nguyên trong JSX
//   dữ liệu -> mảng object chỉ chứa phần khác nhau giữa các phần tử (link, ảnh, tiêu đề...)
import { getAttr } from './ir.mjs';
import { BOOL } from './jsx.mjs';

const MIN_ITEMS = 3;
const NOT_ITEM = new Set(['script', 'style', 'template', 'noscript', 'br', 'wbr', 'hr', 'meta', 'link']);
// Class chỉ trạng thái / mã số: được phép khác nhau giữa các phần tử cùng khuôn
const LOOSE_CLASS = /^(active|current|selected|show|open|is-active|first|last|odd|even|slick-current|slick-active|swiper-slide-active)$|\d/;
// Class tiện ích / bố cục: không dùng để đặt tên
const GENERIC_CLASS = /^(col|row|container|clearfix|active|current|show|wow|fade|item|items|inner|wrap|wrapper|box|content|swiper-slide|slick-slide|lazyload|img-fluid|w-100|h-100)$|^(col|d|g|gx|gy|p|m|px|py|pt|pb|ps|pe|mx|my|mt|mb|ms|me|text|align|justify|flex|order|offset|position|gap|fs|fw|lh|bg|border|rounded|shadow|overflow|float|w|h)-/;

const shapes = new WeakMap();
const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h.toString(36); };
const classShape = (v) => (v || '').split(/\s+/).filter((t) => t && !LOOSE_CLASS.test(t)).sort().join(' ');

export function shape(n) {
  if (n.t === 'text') return 'T';
  if (n.t === 'comp') return 'C:' + n.name;
  if (n.t === 'list') return `L[${n.itemShape}]${n.sep ? 's' : ''}`;
  let s = shapes.get(n);
  if (s) return s;
  const names = n.attrs.map(([k]) => k).sort().join(',');
  s = `${n.tag}{${names}}.${classShape(getAttr(n, 'class'))}${n.raw != null ? '#' + hash(n.raw) : ''}(${n.kids.map(shape).join(',')})`;
  shapes.set(n, s);
  return s;
}

const isItem = (n) => n?.t === 'el' && !NOT_ITEM.has(n.tag) && n.kids.some((k) => k.t === 'el' || k.t === 'list');

/** Gom các phần tử anh em liên tiếp cùng khuôn thành nút list (làm từ dưới lên để list lồng nhau cũng được gom) */
export function detectLists(n) {
  if (n.t !== 'el') return n;
  n.kids = n.kids.map(detectLists);
  const kids = n.kids;
  const out = [];
  let i = 0;
  while (i < kids.length) {
    const k = kids[i];
    if (!isItem(k)) { out.push(k); i++; continue; }
    const s = shape(k);
    const items = [k];
    let sep = null;
    let j = i + 1;
    for (;;) {
      let p = j;
      let hasSep = false;
      if (kids[p]?.t === 'text' && kids[p].v === ' ') { hasSep = true; p++; }
      const c = kids[p];
      if (!isItem(c) || shape(c) !== s) break;
      if (sep === null) sep = hasSep;
      else if (sep !== hasSep) break;
      items.push(c);
      j = p + 1;
    }
    if (items.length >= MIN_ITEMS) { out.push({ t: 'list', items, sep: !!sep, itemShape: s }); i = j; }
    else { out.push(k); i++; }
  }
  n.kids = out;
  return n;
}

// ---- đặt tên ----
const camel = (s) => s.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : '')).replace(/^[A-Z]/, (c) => c.toLowerCase());
export const pascal = (s) => camel(s).replace(/^[a-z]/, (c) => c.toUpperCase());
export const upperSnake = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').toUpperCase();
const RESERVED = new Set(['key', 'ref', 'children', 'class', 'for', 'default', 'new', 'function', 'delete', 'in', 'do', 'if', 'switch',
  'case', 'var', 'let', 'const', 'return', 'this', 'super', 'import', 'export', 'extends', 'with', 'yield', 'void', 'typeof', 'instanceof',
  'try', 'catch', 'finally', 'throw', 'while', 'break', 'continue', 'enum', 'static', 'public', 'private', 'protected', 'interface',
  'package', 'implements', 'await', 'null', 'true', 'false', 'debugger', 'item', 'i', 'm']);

export function meaningfulClass(n) {
  for (const t of (getAttr(n, 'class') || '').split(/\s+/)) {
    if (t && !GENERIC_CLASS.test(t) && !/\d/.test(t) && /[a-z]/i.test(t)) return t;
  }
  return null;
}

/** Tên cho phần tử lặp: class có nghĩa đầu tiên của nó hoặc con cháu (theo nhánh chỉ có 1 con) */
export function itemName(n) {
  let cur = n;
  while (cur) {
    const c = meaningfulClass(cur) || (getAttr(cur, 'id') && !/\d/.test(getAttr(cur, 'id')) ? getAttr(cur, 'id') : null);
    if (c) return pascal(c);
    const els = cur.kids?.filter((k) => k.t === 'el') || [];
    cur = els.length === 1 ? els[0] : null;
  }
  return 'Muc' + pascal(n.tag);
}

/** Cấp tên trường không trùng: thử base, rồi alt (vd: postStudioLink), cuối cùng thêm số */
export function makeAlloc(taken = new Set()) {
  const clean = (s) => {
    let b = camel(s) || 'value';
    if (/^\d/.test(b)) b = 'v' + b;
    if (RESERVED.has(b)) b += 'Val';
    return b;
  };
  return (base, alt) => {
    const b = clean(base);
    if (!taken.has(b)) { taken.add(b); return b; }
    if (alt) {
      const a = clean(alt);
      if (!taken.has(a)) { taken.add(a); return a; }
    }
    let name = b;
    for (let k = 2; taken.has(name); k++) name = b + k;
    taken.add(name);
    return name;
  };
}

const ATTR_FIELD = { class: 'className', 'data-src': 'anh', src: 'anh', srcset: 'srcSet', 'data-srcset': 'srcSet', href: 'link', alt: 'alt', title: 'title', style: 'style' };
const attrFieldBase = (name) => ATTR_FIELD[name.toLowerCase()] || name.replace(/^data-dz-raw-/, '').replace(/^data-/, '');

const allEq = (vals) => vals.every((v) => JSON.stringify(v) === JSON.stringify(vals[0]));

/**
 * Dựng khuôn từ các phần tử cùng khuôn. Trả { node, fields: [{ name, vals }] } (vals[k] = giá trị của phần tử k).
 * Trong khuôn: text { t:'text', f } / thuộc tính [tên, { f, vals }] là trường dữ liệu; còn lại giữ nguyên.
 */
export function buildTemplate(items, alloc, hint, styleObj) {
  const f = items[0];
  if (f.t === 'text') {
    const vals = items.map((n) => n.v);
    if (allEq(vals)) return { node: f, fields: [] };
    const name = alloc(hint || 'text');
    return { node: { t: 'text', f: name }, fields: [{ name, vals }] };
  }
  if (f.t === 'comp' || f.t === 'frag') return { node: f, fields: [] };
  if (f.t === 'list') {
    const counts = items.map((n) => n.items.length);
    const sub = items.flatMap((n) => n.items);
    const r = buildTemplate(sub, makeAlloc(), null, styleObj);
    const recs = sub.map((_, s) => Object.fromEntries(r.fields.map((fl) => [fl.name, fl.vals[s]])));
    const vals = [];
    let o = 0;
    for (const c of counts) { vals.push(recs.slice(o, o + c)); o += c; }
    const node = { t: 'list', tpl: r.node, sep: f.sep };
    if (allEq(vals)) {
      // như nhau ở mọi phần tử: giữ nguyên các phần tử con
      return { node: { t: 'frag', kids: f.sep ? f.items.flatMap((it, x) => (x ? [{ t: 'text', v: ' ' }, it] : [it])) : f.items }, fields: [] };
    }
    const name = alloc(pascal(itemName(sub[0])).replace(/^[A-Z]/, (c) => c.toLowerCase()) + 's');
    if (!r.fields.length) { node.count = name; return { node, fields: [{ name, vals: counts }] }; }
    node.f = name;
    return { node, fields: [{ name, vals }] };
  }
  const fields = [];
  const myHint = meaningfulClass(f) ? camel(meaningfulClass(f)) : hint;
  const attrs = f.attrs.map(([name, v]) => {
    const vals = items.map((n) => getAttr(n, name));
    if (allEq(vals) || BOOL.has(name.toLowerCase())) return [name, v];
    const base = attrFieldBase(name);
    const fname = alloc(base, myHint ? myHint + base[0].toUpperCase() + base.slice(1) : null);
    fields.push({ name: fname, vals: name === 'style' ? vals.map(styleObj) : vals });
    return [name, { f: fname, vals }];
  });
  const kids = f.kids.map((_, j) => {
    const r = buildTemplate(items.map((n) => n.kids[j]), alloc, myHint, styleObj);
    fields.push(...r.fields);
    return r.node;
  });
  return { node: { ...f, attrs, kids }, fields };
}

export const recordsOf = (fields, n) => Array.from({ length: n }, (_, k) => Object.fromEntries(fields.map((fl) => [fl.name, fl.vals[k]])));
