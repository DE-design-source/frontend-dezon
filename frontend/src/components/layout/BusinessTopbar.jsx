import { Fragment } from 'react'

const LOGO = '/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg'

/**
 * Thanh trên cùng của các trang /business/*.
 * @param {{ brandHref?: string, kicker: string|null, nav: { label: string, href: string, path: string, active?: boolean }[] }} props
 *   href giữ nguyên dạng tương đối như bản gốc; path là đường dẫn tuyệt đối tương ứng.
 */
export default function BusinessTopbar({ brandHref = '/', kicker, nav = [] }) {
  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href={brandHref}>
          <img
            src={LOGO}
            alt="Dezon"
            className="logo"
            style={{ height: '22px', width: 'auto', verticalAlign: 'middle', filter: 'brightness(0) invert(1)' }}
          />
          {kicker != null && <span className="kicker">{kicker}</span>}
        </a>{' '}
        <button className="nav-toggle" type="button" aria-label="Mở menu" aria-expanded="false">☰</button>{' '}
        <nav className="topnav">
          {nav.map((item, i) => (
            <Fragment key={item.href + i}>
              {i > 0 && <>{' '}<span>|</span>{' '}</>}
              <a className={item.active ? 'is-active' : undefined} href={item.href}>{item.label}</a>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  )
}
