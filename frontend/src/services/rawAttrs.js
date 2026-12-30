const PREFIX = 'data-dz-raw-'

/**
 * Gắn lại các thuộc tính gốc mà React không dựng nguyên văn được: onclick="...", href="javascript:...",
 * style có !important, src rỗng... Bộ chuyển đổi lưu chúng dưới dạng data-dz-raw-<tên> (":" viết thành "__").
 */
export function restoreRawAttrs(root) {
  for (const el of root.querySelectorAll('*')) {
    for (const attr of [...el.attributes]) {
      if (!attr.name.startsWith(PREFIX)) continue
      const name = attr.name.slice(PREFIX.length).replace(/__/g, ':')
      if (name.startsWith('xlink:')) el.setAttributeNS('http://www.w3.org/1999/xlink', name, attr.value)
      else el.setAttribute(name, attr.value)
      el.removeAttribute(attr.name)
    }
  }
}
