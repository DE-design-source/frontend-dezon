// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (20 lần) ở: /phong/phong-khach/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function RsPill({ link, anh, rsLabel, catCount }) {
  return (
    <li>
      {" "}
      <a href={link} className="rs-pill">
        {" "}
        <img src={anh} alt="" aria-hidden="true" className="skip-lazy" />
        {" "}
        <span className="rs-label">
          {rsLabel}
          <span className="cat-count">{catCount}</span>
        </span>
        {" "}
      </a>
    </li>
  )
}
