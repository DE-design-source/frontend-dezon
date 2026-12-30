// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /business/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Hub({ kicker, hub, hub2, link, more }) {
  return (
    <div className="hub">
      {" "}
      <span className="kicker">{kicker}</span>
      {" "}
      <h3>{hub}</h3>
      <p>{hub2}</p>
      {" "}
      <a className="more" href={link}>{more}</a>
      {" "}
    </div>
  )
}
