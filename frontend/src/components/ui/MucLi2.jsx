// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (33 lần) ở: /business/contractor/, /business/supplier/, /nha-cung-cap/ho-chi-minh/ và 1 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi2({ link, text, text2 }) {
  return (
    <li>
      <a href={link}>{text}</a>
      {text2}
    </li>
  )
}
