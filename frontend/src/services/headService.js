const MARK = 'data-dz-page'

/**
 * Gắn phần <head> của trang: title, thuộc tính <html>/<body> (lang, class...), meta, CSS, JSON-LD.
 * Trả Promise xong khi các file CSS đã tải (hoặc quá 8 giây).
 */
export async function applyHead(meta) {
  document.querySelectorAll(`[${MARK}]`).forEach(n => n.remove())
  document.title = meta.title
  for (const [k, v] of Object.entries(meta.htmlAttrs || {})) document.documentElement.setAttribute(k, v)
  for (const [k, v] of Object.entries(meta.bodyAttrs || {})) document.body.setAttribute(k, v)

  const waits = []
  for (const node of meta.head || []) {
    const el = document.createElement(node.tag)
    for (const [k, v] of Object.entries(node.attrs)) el.setAttribute(k, v)
    if (node.text != null) el.textContent = node.text
    el.setAttribute(MARK, '')
    const isStylesheet = node.tag === 'link' && /\bstylesheet\b/i.test(node.attrs.rel || '') && node.attrs.media !== 'print'
    if (isStylesheet) {
      waits.push(new Promise(resolve => {
        el.addEventListener('load', resolve, { once: true })
        el.addEventListener('error', resolve, { once: true })
        setTimeout(resolve, 8000)
      }))
    }
    document.head.appendChild(el)
  }
  await Promise.all(waits)
}

/** Bỏ trạng thái ẩn trang (index.html ẩn trang tới khi CSS của trang tải xong, tránh nháy giao diện chưa có CSS) */
export function showPage() {
  document.documentElement.removeAttribute('data-dz-loading')
}
