// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (8 lần) ở: /podcast/dezon-podcast-07-nha-hang-nuoc-dong-chay-van-hoa-trong-khong-gian-am-thuc-viet/, /podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv8({
  link,
  anh,
  width,
  height,
  wpPostImageAnh,
  srcSet,
  sizes,
  metaInfoLink,
  metaInfo,
  videoUrl,
  controls,
  actionLink,
}) {
  return (
    <div className="item">
      <figure>
        {" "}
        <a href={link}>
          {" "}
          <noscript />
          <img loading="lazy" src={anh} width={width} height={height} data-src={wpPostImageAnh} className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset={srcSet} data-sizes={sizes} />
          {" "}
        </a>
      </figure>
      <div className="meta_info">
        <h4 className="fs-24 fw-medium">
          {" "}
          <a href={metaInfoLink}>{metaInfo}</a>
        </h4>
        <div className="row justify-content-between">
          <div className="col-auto">
            <ul className="controls">
              <li>
                <a href="#" className="play-video-btn" data-video-url={videoUrl}>
                  <i className="fa fa-play" />
                </a>
              </li>
              <li>
                <span>{controls}</span>
              </li>
            </ul>
          </div>
          <div className="col-auto">
            <div className="action">
              {" "}
              <a href={actionLink}>
                <noscript />
                <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/dots.svg" className="lazyload img-fluid" alt="" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
