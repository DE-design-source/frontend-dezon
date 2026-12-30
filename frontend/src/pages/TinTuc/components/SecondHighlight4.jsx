// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /tin-tuc/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SecondHighlight4({ link, anh, alt, srcSet, postView, postTitleLink, postTitle }) {
  return (
    <div className="second_highlight">
      <div className="row">
        <div className="col-lg-4">
          <figure>
            {" "}
            <a href={link}>
              {" "}
              <noscript />
              <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%202400%201792%22%3E%3C/svg%3E" width="2400" height="1792" data-src={anh} className="lazyload img-fluid wp-post-image" alt={alt} decoding="async" data-srcset={srcSet} data-sizes="(max-width: 2400px) 100vw, 2400px" />
              {" "}
            </a>
            <div className="post_view">
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
              {postView}
            </div>
          </figure>
        </div>
        <div className="col-lg-8">
          <div className="meta_info">
            <div className="row">
              <div className="col-auto">
                <div className="post_cate">
                  {" "}
                  <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
                </div>
              </div>
              <div className="col">
                <div className="time_reading">10 phút đọc</div>
              </div>
            </div>
            <h4 className="fs-18 fw-semibold post_title">
              {" "}
              <a href={postTitleLink}>{postTitle}</a>
            </h4>
          </div>
        </div>
      </div>
    </div>
  )
}
