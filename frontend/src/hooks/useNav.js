import { useLocation } from 'react-router'
import { NAV_ACTIVE } from '../data/navigation'

const withSlash = p => (p.endsWith('/') ? p : p + '/')
const pathOf = href => withSlash(href.split(/[?#]/)[0])

// NAV_ACTIVE: trạng thái menu của 80 trang clone, đúng như WordPress đã gắn (current-menu-item, current-menu-parent...)
const STATE_BY_PATH = Object.fromEntries(Object.entries(NAV_ACTIVE).map(([path, list]) =>
  [path, new Map(list.map(([href, base, cls, aria]) => [href + '|' + base, { cls, aria }]))]))

/**
 * Class / aria-current của mục menu theo URL hiện tại. Dùng trong Header, MobileMenu, Footer.
 * Trang có trong bản clone: lấy đúng trạng thái gốc. Trang khác: mục có link trùng URL được đánh dấu đang mở.
 */
export function useNav() {
  const path = withSlash(useLocation().pathname)
  const known = STATE_BY_PATH[path]
  const state = (base, href) => {
    if (known) return known.get(href + '|' + base)
    if (pathOf(href) !== path) return undefined
    return { cls: base.includes('menu-item-type-custom') ? 'current-menu-item' : 'current-menu-item current_page_item', aria: true }
  }
  return {
    navClass(base, href) {
      const s = state(base, href)
      return s ? `${base} ${s.cls}` : base
    },
    ariaCurrent: (base, href) => (state(base, href)?.aria ? 'page' : undefined),
  }
}
