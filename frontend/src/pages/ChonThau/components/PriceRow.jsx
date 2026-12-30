// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function PriceRow({ priceRow, hcm, hn, dn, ct, priceRow2 }) {
  return (
    <div className="price-row">
      <span>{priceRow}</span>
      <span className="p-value" data-hcm={hcm} data-hn={hn} data-dn={dn} data-ct={ct}>{priceRow2}</span>
    </div>
  )
}
