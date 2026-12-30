// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /gioi-thieu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv6({ lang, text, text2 }) {
  return (
    <div data-lang={lang}>
      <h3>{text}</h3>
      <p>{text2}</p>
    </div>
  )
}
