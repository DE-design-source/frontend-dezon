// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (36 lần) ở: /business/contractor/, /business/studio/, /business/supplier/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Perk({ perk, perk2 }) {
  return (
    <div className="perk">
      <span className="check">✓</span>
      <div>
        <h4>{perk}</h4>
        <p>{perk2}</p>
      </div>
    </div>
  )
}
