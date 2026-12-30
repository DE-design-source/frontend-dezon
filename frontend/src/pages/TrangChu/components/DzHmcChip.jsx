// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (30 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzHmcChip({ e, dzHmcChip, dzHmcChip2 }) {
  return (
    <button type="button" className="dz-hmc-chip" data-e={e}>
      <span>{dzHmcChip}</span>
      <span style={{ fontSize: "12px", opacity: ".55" }}>{dzHmcChip2}</span>
    </button>
  )
}
