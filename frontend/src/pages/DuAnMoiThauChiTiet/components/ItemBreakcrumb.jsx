// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ItemBreakcrumb({ className, link, scrollLink }) {
  return (
    <div className={className}>
      <a className="scroll-link" href={link}>{scrollLink}</a>
    </div>
  )
}
