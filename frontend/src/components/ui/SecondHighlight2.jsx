// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SecondHighlight2({ link, height, anh, alt, srcSet, postView, postTitleLink, postTitle }) {
  return (
    <div className="second_highlight">
      <div className="row">
        <div className="col-lg-4">
          <figure>
            {" "}
            <a href={link}>
              {" "}
              <img width="720" height={height} src={anh} className="img-fluid wp-post-image" alt={alt} decoding="async" srcSet={srcSet} sizes="(max-width: 720px) 100vw, 720px" loading="eager" />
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
              <a href={postTitleLink}>{postTitle}</a>
            </h4>
          </div>
        </div>
      </div>
    </div>
  )
}
