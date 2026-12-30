// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /chinh-sach-bao-mat-va-quyen-rieng-tu/, /dieu-khoan-su-dung-dich-vu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi4({ text, text2 }) {
  return (
    <li>
      <strong>{text}</strong>
      {text2}
    </li>
  )
}
