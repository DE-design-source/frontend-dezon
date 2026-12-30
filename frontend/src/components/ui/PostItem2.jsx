// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /advisory-board/riley-kim/, /du-an/, /events/see-design-fair-2025-con-nguoi-trong-thiet-ke-human-in-design/ và 1 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function PostItem2({ link, anh, alt, srcSet, timeReading, postTitleLink, postTitle, desc }) {
  return (
    <div className="col-lg-4">
      <div className="post_item">
        <figure>
          {" "}
          <a href={link}>
            {" "}
            <noscript />
            <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%202400%201792%22%3E%3C/svg%3E" width="2400" height="1792" data-src={anh} className="lazyload img-fluid wp-post-image" alt={alt} decoding="async" data-srcset={srcSet} data-sizes="(max-width: 2400px) 100vw, 2400px" />
            {" "}
          </a>
        </figure>
        <div className="meta_info">
          <div className="row">
            <div className="col-auto">
              <div className="post_cate fw-semibold">
                {" "}
                <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
              </div>
            </div>
            <div className="col">
              <div className="time_reading">{timeReading}</div>
            </div>
            <div className="col-auto">
              <div className="like_post">
                {" "}
                <a href="">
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
            <p>{desc}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
