import { BUSINESS_LINKS } from '../../data/navigation'

const LOGO = '/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg'

const FACEBOOK = 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
const YOUTUBE = 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
const TIKTOK = 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'

const SOCIAL = [
  { href: 'https://www.facebook.com/dezonvn/', label: 'Facebook', d: FACEBOOK },
  { href: 'https://www.facebook.com/dezonvn/', label: 'Facebook', d: FACEBOOK },
  { href: 'https://www.youtube.com/@supportdezon', label: 'YouTube', d: YOUTUBE },
  { href: 'https://www.tiktok.com/@dezonvn', label: 'TikTok', d: TIKTOK },
]

const COLUMNS = [
  {
    title: 'Hỗ trợ',
    links: [
      { label: 'Mẫu thiết kế nội thất', href: '/phong-du-an/' },
      { label: 'Nhật ký cập nhật', href: '/cap-nhat/' },
      { label: 'Shop', href: 'https://shop.dezon.vn/' },
    ],
  },
  {
    title: 'Công ty',
    links: [
      { label: 'Giới thiệu', href: '/gioi-thieu/' },
      { label: 'Đối tác', href: '/supplier/' },
      { label: 'Blog', href: '/tin-tuc/' },
    ],
  },
  {
    title: 'Pháp lý',
    links: [
      { label: 'Chính sách riêng tư', href: '/chinh-sach-bao-mat-va-quyen-rieng-tu/' },
      { label: 'Chính sách đối tác', href: '/dezon-supplier-terms-partner-policy/' },
      { label: 'Điều khoản dịch vụ', href: '/dieu-khoan-su-dung-dich-vu/' },
      { label: 'AI Safety', href: '/dezon-ai-safety/' },
    ],
  },
]

const LinkList = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}><a href={l.href}>{l.label}</a></li>
    ))}
  </ul>
)

/**
 * Footer các trang /business/*.
 * @param {{ bizLinks: { label: string, href: string }[] }} props  cột "Giải pháp kinh doanh", mặc định lấy từ data/navigation.js
 */
export default function BusinessFooter({ bizLinks = BUSINESS_LINKS }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="brand">
              <img src={LOGO} alt="Dezon" style={{ height: '26px', width: 'auto', filter: 'brightness(0) invert(1)' }} />
            </div>
            <p className="tagline">Design and build data zone</p>
            <p className="tagline">Hotline: <a href="tel:0935489789">0935489789</a></p>
            <p className="tagline">Email: <a href="mailto:support@dezon.vn">support@dezon.vn</a></p>
            <ul className="social">
              {SOCIAL.map((s, i) => (
                <li key={i}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
                    <svg viewBox="0 0 24 24"><path d={s.d} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <LinkList links={col.links} />
            </div>
          ))}
          <div>
            <h4><a href="/business/" style={{ color: 'inherit', textDecoration: 'none' }}>Giải pháp kinh doanh</a></h4>
            <LinkList links={bizLinks} />
          </div>
        </div>
        <div className="bar">© 2026 Dezon. All rights reserved.</div>
      </div>
    </footer>
  )
}
