// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /nha-thau/, /nha-thau/loai/nha-o/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzctChip2({ link, cat, dzctChip }) {
  return (
    <a href={link} type="button" className="dzct-chip" data-cat={cat}>
      {dzctChip}
      <span>1</span>
    </a>
  )
}
