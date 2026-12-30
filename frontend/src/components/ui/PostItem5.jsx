// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function PostItem5({ link, anh, alt, srcSet, timeReading, postTitleLink, postTitle, desc }) {
  return (
    <div className="col-lg-4">
      <div className="post_item">
        <figure>
          {" "}
          <a href={link}>
            {" "}
            <img width="2400" height="1792" src={anh} className="img-fluid wp-post-image" alt={alt} decoding="async" srcSet={srcSet} sizes="(max-width: 2400px) 100vw, 2400px" loading="eager" />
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
