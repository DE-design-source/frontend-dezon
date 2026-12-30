// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzGeoFaqItem({ dzGeoFaqQ, dzGeoFaqA }) {
  return (
    <details className="dz-geo-faq__item">
      <summary className="dz-geo-faq__q">{dzGeoFaqQ}</summary>
      <div className="dz-geo-faq__a">{dzGeoFaqA}</div>
    </details>
  )
}
