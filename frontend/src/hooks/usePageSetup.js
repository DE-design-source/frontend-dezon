import { useEffect, useLayoutEffect, useState } from 'react'
import { applyHead, showPage } from '../services/headService'
import { restoreRawAttrs } from '../services/rawAttrs'
import { runPageScripts } from '../services/scriptLoader'

// Chỉ khi dev: ?dz-noscripts dựng trang mà không chạy script theme (scripts/compare-pages.js dùng để so DOM với trang gốc)
const NO_THEME_SCRIPTS = import.meta.env.DEV && new URLSearchParams(location.search).has('dz-noscripts')

/** Gắn <head> của trang, đợi CSS, hiện trang rồi chạy script của theme (mỗi trang một lần). */
export function usePageSetup(meta) {
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    let cancelled = false
    restoreRawAttrs(document.body)
    applyHead(meta).then(() => {
      if (cancelled) return
      showPage()
      setReady(true)
    })
    return () => { cancelled = true }
  }, [meta])

  useEffect(() => {
    if (ready && !NO_THEME_SCRIPTS) runPageScripts(meta)
  }, [ready, meta])

  return ready
}
