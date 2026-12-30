// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Badge({ badge }) {
  return (
    <div className="badge">
      <span className="dot" />
      {badge}
    </div>
  )
}
