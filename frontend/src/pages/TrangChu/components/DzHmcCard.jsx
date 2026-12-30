// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (21 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzHmcCard({ link, anh, alt, dzHmcV, dzHmcT, dzHmcM }) {
  return (
    <a href={link} className="dz-hmc-card">
      <div className="dz-hmc-ph">
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src={anh} alt={alt} loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
        <div className="dz-hmc-v">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>{dzHmcV}</span>
        </div>
      </div>
      <div className="dz-hmc-tx">
        <div className="dz-hmc-t">{dzHmcT}</div>
        <div className="dz-hmc-m">{dzHmcM}</div>
      </div>
    </a>
  )
}
