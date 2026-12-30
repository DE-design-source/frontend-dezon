// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FootCol({ footCol, mucLis }) {
  return (
    <div className="foot-col">
      <h4>{footCol}</h4>
      <ul>
        {mucLis.map((m, i) => (
          <li key={i}>
            <a href={m.link}>{m.text}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
