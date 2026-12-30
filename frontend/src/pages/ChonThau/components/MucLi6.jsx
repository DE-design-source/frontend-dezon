// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi6({ link, ariaLabel, d }) {
  return (
    <li>
      <a href={link} target="_blank" rel="noopener" aria-label={ariaLabel}>
        <svg viewBox="0 0 24 24">
          <path d={d} />
        </svg>
      </a>
    </li>
  )
}
