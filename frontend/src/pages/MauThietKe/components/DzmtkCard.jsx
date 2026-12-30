// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (48 lần) ở: /mau-thiet-ke/, /mau-thiet-ke/kien-truc/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzmtkCard({ link, bg, ariaLabel, dzmtkViews, dzmtkT }) {
  return (
    <a className="dzmtk-card" href={link}>
      {" "}
      <span className="lazyload dzmtk-img" data-bg={bg} style={{
        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
      }}>
        {" "}
        <span className="dzmtk-views" aria-label={ariaLabel}>
          {" "}
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {dzmtkViews}
        </span>
        {" "}
      </span>
      {" "}
      <span className="dzmtk-t">{dzmtkT}</span>
      {" "}
    </a>
  )
}
