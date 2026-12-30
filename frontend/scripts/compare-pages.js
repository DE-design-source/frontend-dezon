// Công cụ dev: so sánh trang React với trang HTML gốc (cùng origin nhờ /__orig/ của vite.config.js).
// Cách dùng (npm run dev, mở http://localhost:5173/, console trình duyệt):
//   const cmp = await import('/scripts/compare-pages.js')
//   cmp.start()                 // so cả 80 trang, kết quả lưu trong localStorage (chạy tiếp được nếu trang tải lại)
//   cmp.report()                // { done, ok, notOk: ['/duong-dan/ => khác biệt...'] }
//   cmp.start({ mode: 'static' }) // so DOM TRƯỚC khi script theme chạy: trang gốc trong iframe sandbox (không chạy script),
//                                 // trang React với ?dz-noscripts. So nguyên văn mọi thuộc tính (cả src, style), không nhiễu thời điểm.
// So: số thẻ theo loại, thuộc tính từng phần tử (class, style, data-*...), chữ hiển thị, ảnh, link, class <body>,
// title, kích thước header / footer, chiều cao trang. Bỏ qua khác biệt do thời điểm đo (ảnh lazy đang tải, id ngẫu nhiên của select2).

let KEY = 'dz-compare-live'
const SKIP = new Set(['SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT', 'TEMPLATE', 'META'])
const LAZY = /^(lazyload|lazyloading|lazyloaded|ls-is-cached)$/
const BOOL = new Set(['novalidate', 'checked', 'selected', 'disabled', 'hidden', 'required', 'readonly', 'multiple', 'autoplay', 'muted', 'loop', 'controls', 'playsinline'])

let STATIC = false

function attrKey(el) {
  const parts = []
  for (const x of el.attributes) {
    if (STATIC) { parts.push(x.name + '=' + (BOOL.has(x.name) ? '' : x.name === 'style' ? el.style.cssText.split(/;\s*/).filter(Boolean).sort().join('; ') : x.name === 'class' ? x.value.split(/\s+/).filter(Boolean).sort().join(' ') : x.value)); continue }
    if (/^(src|srcset|sizes|tabindex|aria-hidden|data-select2-id)$/.test(x.name) || x.name.startsWith('data-dz-')) continue
    let v = x.value
    if (x.name === 'class') v = v.split(/\s+/).filter(c => c && !LAZY.test(c)).sort().join(' ')
    else if (x.name === 'style') v = el.hasAttribute('data-bg') || el.hasAttribute('data-bgset') || /translate|transform/.test(x.value) ? '(js)' : el.style.cssText
    else if (BOOL.has(x.name)) v = ''
    else if (/select2-/.test(v)) v = v.replace(/select2-[\w-]+/g, 'select2-*')
    parts.push(x.name + '=' + v)
  }
  return el.tagName + '[' + parts.sort().join('|') + ']'
}

function signature(doc) {
  const b = doc.body
  if (STATIC) doc.querySelectorAll('noscript').forEach(n => n.remove()) // sandbox không chạy script nên nội dung noscript hiện ra
  const tags = {}
  const attrs = {}
  for (const el of b.querySelectorAll('*')) {
    if (SKIP.has(el.tagName) || el.id === 'root' || el.closest('noscript')) continue
    tags[el.tagName] = (tags[el.tagName] || 0) + 1
    const k = attrKey(el)
    attrs[k] = (attrs[k] || 0) + 1
  }
  const box = s => { const e = doc.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height) }
  return {
    tags, attrs,
    text: STATIC ? staticText(b).replace(/\s+/g, '') : b.innerText.replace(/\s+/g, ' ').trim(), // tĩnh: bỏ khoảng trắng (khoảng trắng giữa 2 khối không hiển thị, JSX đã lược)
    imgs: [...b.querySelectorAll('img')].map(i => i.getAttribute('data-src') || i.getAttribute('src')).sort().join('\n'),
    links: [...b.querySelectorAll('a[href]')].map(a => a.getAttribute('href').replace(/http%3A%2F%2Flocalhost%3A\d+%2F(__orig%2F)?/, 'L')).sort().join('\n'),
    cls: b.className.split(/\s+/).sort().join(' '),
    title: doc.title,
    header: box('#header_site, header.topbar, header'),
    footer: box('#footer_site, footer.foot, footer'),
    height: b.scrollHeight,
  }
}

function staticText(root) {
  const w = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let out = ''
  while (w.nextNode()) { if (!w.currentNode.parentElement.closest('script,style,template,noscript')) out += w.currentNode.data }
  return out
}

function load(url, wait, sandbox) {
  return new Promise(resolve => {
    const f = document.createElement('iframe')
    if (sandbox) f.setAttribute('sandbox', 'allow-same-origin')
    f.style.cssText = 'position:fixed;left:-20000px;top:0;width:1280px;height:900px;border:0'
    const done = () => { try { resolve({ f, sig: signature(f.contentDocument) }) } catch (e) { resolve({ f, err: String(e) }) } }
    // trang React: đợi tới khi PageShell hiện trang (CSS đã tải) rồi mới đo
    const ready = (t0 = Date.now()) => (f.contentDocument?.documentElement.hasAttribute('data-dz-loading') && Date.now() - t0 < 30000 ? setTimeout(() => ready(t0), 300) : setTimeout(done, wait))
    f.onload = () => (url.startsWith('/__orig') ? setTimeout(done, wait) : ready())
    f.src = url
    document.body.appendChild(f)
  })
}

export function diff(a, b) {
  const d = []
  const td = []
  for (const k of new Set([...Object.keys(a.tags), ...Object.keys(b.tags)])) if ((a.tags[k] || 0) !== (b.tags[k] || 0)) td.push(`${k}:${a.tags[k] || 0}->${b.tags[k] || 0}`)
  if (td.length) d.push('tags ' + td.join(','))
  const ad = []
  for (const k of new Set([...Object.keys(a.attrs), ...Object.keys(b.attrs)])) if ((a.attrs[k] || 0) !== (b.attrs[k] || 0)) ad.push(`${a.attrs[k] || 0}->${b.attrs[k] || 0} ${k.slice(0, 220)}`)
  if (ad.length) d.push(`attrs(${ad.length}) ` + ad.slice(0, 6).join(' ;; '))
  if (a.text !== b.text) { let i = 0; while (a.text[i] === b.text[i]) i++; d.push(`text@${i} [${a.text.slice(Math.max(0, i - 30), i + 50)}] vs [${b.text.slice(Math.max(0, i - 30), i + 50)}]`) }
  if (a.imgs !== b.imgs) { const A = a.imgs.split('\n'), B = b.imgs.split('\n'); d.push('imgs -' + A.filter(x => !B.includes(x)).slice(0, 3).join(',') + ' +' + B.filter(x => !A.includes(x)).slice(0, 3).join(',')) }
  if (a.links !== b.links) { const A = a.links.split('\n'), B = b.links.split('\n'); d.push('links -' + A.filter(x => !B.includes(x)).slice(0, 3).join(',') + ' +' + B.filter(x => !A.includes(x)).slice(0, 3).join(',')) }
  if (a.cls !== b.cls) d.push(`bodyclass [${a.cls}] vs [${b.cls}]`)
  if (a.title !== b.title) d.push(`title [${a.title}] vs [${b.title}]`)
  if (STATIC) return d // chế độ tĩnh chỉ so cấu trúc, không đo bố cục
  if (a.header !== b.header) d.push(`header ${a.header} vs ${b.header}`)
  if (a.footer !== b.footer) d.push(`footer ${a.footer} vs ${b.footer}`)
  if (Math.abs(a.height - b.height) > a.height * 0.01) d.push(`height ${a.height} vs ${b.height}`)
  return d
}

export async function comparePage(path, wait = 6000) {
  const [o, r] = STATIC
    ? await Promise.all([load('/__orig' + path, 1000, true), load(path + '?dz-noscripts', 500)])
    : await Promise.all([load('/__orig' + path, wait), load(path, wait)])
  const res = (o.err || r.err) ? ['ERR ' + (o.err || r.err)] : diff(o.sig, r.sig)
  o.f.remove(); r.f.remove()
  return res
}

/** Danh sách trang: lấy từ App.jsx đã sinh (mọi route trừ *) */
export async function allPaths() {
  const src = (await import('/src/App.jsx?raw')).default
  const paths = ['/', ...[...src.matchAll(/<Route path="([^"*]+)"/g)].map(m => '/' + m[1] + '/')]
  return [...new Set(paths)]
}

export async function start({ paths, reset = false, workers = 2, mode = 'live' } = {}) {
  STATIC = mode === 'static'
  KEY = 'dz-compare-' + mode
  if (reset) localStorage.removeItem(KEY)
  const list = paths || await allPaths()
  const store = JSON.parse(localStorage.getItem(KEY) || '{}')
  const queue = list.filter(p => !(p in store))
  const worker = async () => {
    while (queue.length) {
      const p = queue.shift()
      store[p] = await comparePage(p)
      localStorage.setItem(KEY, JSON.stringify(store))
    }
  }
  Promise.all(Array.from({ length: workers }, worker)).then(() => console.log('[compare] xong', report()))
  return { queued: queue.length + workers }
}

export function report(mode = STATIC ? 'static' : 'live') {
  KEY = 'dz-compare-' + mode
  const s = JSON.parse(localStorage.getItem(KEY) || '{}')
  const bad = Object.entries(s).filter(([, d]) => d.length)
  return { done: Object.keys(s).length, ok: Object.keys(s).length - bad.length, notOk: bad.map(([p, d]) => p + ' => ' + d.join(' || ').slice(0, 900)) }
}

