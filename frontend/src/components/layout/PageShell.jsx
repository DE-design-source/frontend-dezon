import { usePageSetup } from '../../hooks/usePageSetup'

/**
 * Khung của mọi trang: gắn <head> của trang (title, meta, CSS), chờ CSS tải xong mới hiện trang,
 * rồi chạy script của theme (jQuery, slider, lazyload...) như trang gốc.
 * Không thêm thẻ bao nào: nội dung trang nằm thẳng dưới <body> như bản gốc.
 * @param {{ meta: { title: string, htmlAttrs: object, bodyAttrs: object, head: object[], scripts: object[] }, children: any }} props
 */
export default function PageShell({ meta, children }) {
  usePageSetup(meta)
  return children
}
