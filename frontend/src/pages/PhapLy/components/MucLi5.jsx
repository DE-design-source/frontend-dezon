// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /chinh-sach-bao-mat-va-quyen-rieng-tu/, /dieu-khoan-su-dung-dich-vu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi5({ text, text2, text3 }) {
  return (
    <li>
      {text}
      <strong>{text2}</strong>
      {text3}
    </li>
  )
}
