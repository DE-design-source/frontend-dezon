// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (35 lần) ở: /chon-thau/, /creator/, /du-an/appellation-healdsburg-resort/ và 2 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi7({ link, text }) {
  return (
    <li>
      <a href={link}>{text}</a>
    </li>
  )
}
