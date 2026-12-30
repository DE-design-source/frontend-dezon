// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (24 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SplideSlide({ className, anh, alt, link, splideSlide }) {
  return (
    <li className={className}>
      <div className="item">
        <noscript />
        <img loading="lazy" decoding="async" data-src={anh} className="lazyload img-fluid" alt={alt} />
        {" "}
        <a href={link}>{splideSlide}</a>
      </div>
    </li>
  )
}
