// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (36 lần) ở: /phong/phong-khach/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi13({ link, className, anh, alt, roomTabLabel }) {
  return (
    <li>
      {" "}
      <a href={link} className={className}>
        {" "}
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload room-thumb" data-src={anh} alt={alt} loading="lazy" />
        {" "}
        <span className="room-tab-label">{roomTabLabel}</span>
        {" "}
      </a>
    </li>
  )
}
