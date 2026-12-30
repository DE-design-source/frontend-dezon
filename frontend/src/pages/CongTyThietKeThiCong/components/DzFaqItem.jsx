// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /cong-ty-thiet-ke-thi-cong/benh-vien/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzFaqItem({ dzFaqItem, dzFaqA }) {
  return (
    <details className="dz-faq-item">
      <summary>{dzFaqItem}</summary>
      <div className="dz-faq-a">{dzFaqA}</div>
    </details>
  )
}
