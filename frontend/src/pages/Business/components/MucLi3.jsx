// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /business/contractor/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi3({ n, text, text2 }) {
  return (
    <li>
      <span className="n">{n}</span>
      <div>
        <h4>{text}</h4>
        <p>{text2}</p>
      </div>
    </li>
  )
}
