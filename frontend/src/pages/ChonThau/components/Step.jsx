// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Step({ num, step, step2 }) {
  return (
    <div className="step">
      <div className="num">{num}</div>
      <h3>{step}</h3>
      <p>{step2}</p>
    </div>
  )
}
