// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (34 lần) ở: /expert/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv5({ link, anh, alt }) {
  return (
    <div className="col-md-3 col-6">
      {" "}
      <a href={link}>
        <figure>
          <noscript />
          <img loading="lazy" decoding="async" data-src={anh} className="lazyload img-fluid" alt={alt} />
        </figure>
        {" "}
      </a>
    </div>
  )
}
