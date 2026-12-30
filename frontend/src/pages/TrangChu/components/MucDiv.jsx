// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (57 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv({ link, anh, alt, metaInfoLink, metaInfo, btnLink }) {
  return (
    <div className="item">
      <div className="inner">
        <figure>
          {" "}
          <a href={link}>
            {" "}
            <noscript />
            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload img-fluid" alt={alt} />
            {" "}
          </a>
        </figure>
        <div className="meta_info">
          <h4 className="fs-16 fw-medium">
            {" "}
            <a href={metaInfoLink}>{metaInfo}</a>
          </h4>
          {" "}
          <a href={btnLink} className="btn btn-fullblack">Khám phá</a>
        </div>
      </div>
    </div>
  )
}
