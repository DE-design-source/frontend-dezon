// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /khu-vuc/ha-noi/, /vat-lieu/be-tong/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ItemPost3({
  favImg,
  favTitle,
  favUrl,
  favThumb,
  link,
  postStudio,
  sliderLinkLink,
  anh,
  alt,
  slideItems,
  postView,
  postCateLink,
  postCate,
  projectCatMobileLink,
  projectCatMobile,
  postTitleLink,
  postTitle,
}) {
  return (
    <div className="col-lg-4 col-6">
      <div className="item_post">
        <figure className="project-slide-wrapper">
          {" "}
          <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img={favImg} data-fav-title={favTitle} data-fav-url={favUrl} data-fav-thumb={favThumb} aria-label="Yêu thích">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
          {" "}
          <a href={link} className="post_studio">{postStudio}</a>
          {" "}
          <a href={sliderLinkLink} className="slider-link">
            <div className="slider-track">
              <div className="slide-item active">
                {" "}
                <img src={anh} className="img-fluid skip-lazy" loading="eager" decoding="sync" alt={alt} />
              </div>
              {slideItems.map((m, i) => (
                <div key={i} className="slide-item ">
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={m.anh} className="lazyload img-fluid" alt="" />
                </div>
              ))}
            </div>
            {" "}
          </a>
          <div className="slider-nav">
            {" "}
            <span className="nav-arrow prev-slide">
              {" "}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              {" "}
            </span>
            {" "}
            <span className="nav-arrow next-slide">
              {" "}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
              {" "}
            </span>
          </div>
          <div className="meta-bottom-left">
            <div className="post_view">
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="Lượt xem" />
              {postView}
            </div>
          </div>
          <div className="post_cate d-none d-lg-flex">
            {" "}
            <a href={postCateLink}>{postCate}</a>
          </div>
        </figure>
        <div className="meta_info">
          <div className="row single-line-force">
            <div className="col">
              <div className="project-cat-mobile d-block d-lg-none">
                {" "}
                <a href={projectCatMobileLink}>{projectCatMobile}</a>
              </div>
              <h4 className="fs-14 fw-semibold post_title single-line-title">
                {" "}
                <a href={postTitleLink}>{postTitle}</a>
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
