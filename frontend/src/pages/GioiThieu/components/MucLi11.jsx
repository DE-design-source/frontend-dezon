// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (8 lần) ở: /gioi-thieu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi11({ text, text2 }) {
  return (
    <li>
      <b>{text}</b>
      {text2}
    </li>
  )
}
