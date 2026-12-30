// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (96 lần) ở: /du-an/, /phong-du-an/, /tp/benh-vien/ và 1 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SplideSlide2({ className, anh, alt, link, splideSlide }) {
  return (
    <li className={className}>
      <div className="item">
        <noscript />
        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload img-fluid" alt={alt} />
        {" "}
        <a href={link}>{splideSlide}</a>
      </div>
    </li>
  )
}
