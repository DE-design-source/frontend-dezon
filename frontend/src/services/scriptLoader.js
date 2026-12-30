const ran = new WeakSet()

function loadOne(script) {
  return new Promise(resolve => {
    const el = document.createElement('script')
    for (const [k, v] of Object.entries(script.attrs || {})) el.setAttribute(k, v)
    if (script.src) {
      el.async = false
      el.addEventListener('load', resolve, { once: true })
      el.addEventListener('error', () => { console.warn('[dezon] Không tải được script', script.src); resolve() }, { once: true })
      setTimeout(resolve, 10000)
      el.src = script.src
      document.body.appendChild(el)
    } else {
      el.text = script.code
      document.body.appendChild(el) // script inline chạy ngay khi gắn vào DOM
      resolve()
    }
  })
}

/**
 * Chạy lần lượt các script của trang gốc (head trước, body sau) như trình duyệt đã làm.
 * Lúc này trang đã tải xong nên DOMContentLoaded / load không bắn nữa: tạm giữ các listener này
 * rồi gọi sau khi mọi script đã chạy, để code của theme khởi tạo đúng lúc.
 */
export async function runPageScripts(meta) {
  if (ran.has(meta)) return
  ran.add(meta)

  const docAdd = document.addEventListener
  const winAdd = window.addEventListener
  const onReady = []
  const onLoad = []
  document.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded') { onReady.push([document, fn]); return }
    return docAdd.call(this, type, fn, opts)
  }
  window.addEventListener = function (type, fn, opts) {
    if (type === 'DOMContentLoaded') { onReady.push([window, fn]); return }
    if (type === 'load') { onLoad.push([window, fn]); return }
    return winAdd.call(this, type, fn, opts)
  }
  const prevOnload = window.onload

  try {
    for (const s of meta.scripts || []) await loadOne(s)
  } finally {
    document.addEventListener = docAdd
    window.addEventListener = winAdd
  }

  const fire = (list, type) => {
    const ev = new Event(type)
    for (const [target, fn] of list) {
      try { typeof fn === 'function' ? fn.call(target, ev) : fn?.handleEvent?.(ev) }
      catch (e) { console.error(`[dezon] Lỗi khi chạy ${type}:`, e) }
    }
  }
  fire(onReady, 'DOMContentLoaded')
  fire(onLoad, 'load')
  if (window.onload && window.onload !== prevOnload) {
    try { window.onload(new Event('load')) } catch (e) { console.error(e) }
  }
}
