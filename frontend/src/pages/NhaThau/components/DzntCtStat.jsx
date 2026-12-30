// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /nha-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzntCtStat({ dzntCtStat, link, dzntCtStat2 }) {
  return (
    <div className="dznt-ct-stat">
      <b>{dzntCtStat}</b>
      <a href={link}>{dzntCtStat2}</a>
    </div>
  )
}
