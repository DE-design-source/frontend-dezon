// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (22 lần) ở: /mau-thiet-ke/, /mau-thiet-ke/kien-truc/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzmtkChip({ link, dzmtkChip, dzmtkChip2 }) {
  return (
    <a className="dzmtk-chip" href={link}>
      {dzmtkChip}
      <span>{dzmtkChip2}</span>
      {" "}
    </a>
  )
}
