// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /creator/, /studio/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi8({ className, link, text }) {
  return (
    <li className={className}>
      {" "}
      <a href={link}>{text}</a>
    </li>
  )
}
