// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /tin-tuc/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv9({ link, anh, srcSet, postTitleLink, postTitle, address, postDate, postDate2 }) {
  return (
    <div className="item">
      <figure>
        {" "}
        <a href={link}>
          {" "}
          <noscript />
          <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20810%20894%22%3E%3C/svg%3E" width="810" height="894" data-src={anh} className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset={srcSet} data-sizes="(max-width: 810px) 100vw, 810px" />
          {" "}
        </a>
      </figure>
      <div className="meta_info">
        <div className="row">
          <div className="col">
            <h4 className="fs-20 fw-semibold post_title">
              {" "}
              <a href={postTitleLink}>{postTitle}</a>
            </h4>
            <div className="fs-18 fw-bold address">{address}</div>
          </div>
          <div className="col-auto">
            <div className="post_date">
              <div className="fs-16">
                {" Thứ sáu"}
                <br />
                {postDate}
              </div>
              {" "}
              <span className="fs-18">{postDate2}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
