// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /business/contractor/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Stat({ stat, stat2 }) {
  return (
    <div className="stat">
      <b>{stat}</b>
      <span>{stat2}</span>
    </div>
  )
}
