// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /advisory-board/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function PostItem({ link, anh, srcSet, postTitleLink, postTitle }) {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="post_item">
        <figure>
          {" "}
          <a href={link}>
            {" "}
            <noscript />
            <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20768%20768%22%3E%3C/svg%3E" width="768" height="768" data-src={anh} className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset={srcSet} data-sizes="(max-width: 768px) 100vw, 768px" />
            {" "}
          </a>
        </figure>
        <div className="meta_info">
          <div className="row">
            <div className="col-auto">
              <div className="post_cate fw-semibold" />
            </div>
            <div className="col">
              <div className="time_reading">{" 1 phút đọc"}</div>
            </div>
            <div className="col-auto">
              <div className="like_post">
                {" "}
                <a href="#">
                  {" "}
                  <i className="fa fa-heart-o" aria-hidden="true" />
                  {" "}
                </a>
              </div>
            </div>
          </div>
          <h4 className="fs-20 fw-semibold post_title">
            {" "}
            <a href={postTitleLink}>{postTitle}</a>
          </h4>
          <div className="desc fs-14 cl-gray400">
            <p />
          </div>
          <div className="post_meta">
            <ul>
              <li>
                {" "}
                <noscript />
                <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%3E%3C/svg%3E" alt="Author Avatar" data-src="/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1.png" data-srcset="/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1.png 2x" className="lazyload avatar avatar-24 photo img-fluid" height="24" width="24" decoding="async" />
                {" Dezon"}
              </li>
              <li>14/11/2025</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
