// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ScrollLink({ link, scrollLink }) {
  return (
    <li>
      <a className="scroll-link" href={link}>{scrollLink}</a>
    </li>
  )
}
