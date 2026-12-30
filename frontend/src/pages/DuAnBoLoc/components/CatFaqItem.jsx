// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /tp/cai-tao/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function CatFaqItem({ catFaqItem, catFaqAnswer }) {
  return (
    <details className="cat-faq-item">
      <summary>{catFaqItem}</summary>
      <div className="cat-faq-answer">{catFaqAnswer}</div>
    </details>
  )
}
