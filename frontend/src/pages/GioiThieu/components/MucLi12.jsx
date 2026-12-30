// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /gioi-thieu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi12({ text, link, text2 }) {
  return (
    <li>
      <b>{text}</b>
      {" "}
      <a href={link}>{text2}</a>
    </li>
  )
}
