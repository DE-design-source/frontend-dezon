// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /gioi-thieu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi10({ link, text, text2 }) {
  return (
    <li>
      <b>
        <a href={link}>{text}</a>
      </b>
      {text2}
    </li>
  )
}
