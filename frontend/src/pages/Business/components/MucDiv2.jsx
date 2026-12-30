// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /business/contractor/, /business/studio/, /business/supplier/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv2({ text, text2, link, text3 }) {
  return (
    <div>
      <h4>{text}</h4>
      <p>{text2}</p>
      <a href={link}>{text3}</a>
    </div>
  )
}
