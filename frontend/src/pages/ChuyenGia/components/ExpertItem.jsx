// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /expert/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ExpertItem({ anh, alt, metaInfo }) {
  return (
    <div className="col-lg-4 col-6">
      <div className="expert_item">
        <figure>
          <noscript />
          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload img-fluid" alt={alt} />
        </figure>
        <div className="meta_info">
          <h4 className="fs-20 fw-semibold">{metaInfo}</h4>
          <div className="fs-16 cl-gray400">{"CEO & Founder"}</div>
        </div>
      </div>
    </div>
  )
}
