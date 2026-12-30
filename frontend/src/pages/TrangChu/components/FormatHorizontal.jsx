// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FormatHorizontal({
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
}) {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="item format-horizontal">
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
                  {" "}
                  <a href="#" className="play-video-btn" data-video-url={videoUrl}>
                    {" "}
                    <i className="fa fa-play" />
                    {" "}
                  </a>
                </li>
                <li>
                  {" "}
                  <span>{controls}</span>
                </li>
              </ul>
            </div>
            <div className="col-auto">
              <div className="action">
                {" "}
                <a href="#">
                  {" "}
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/dots.svg" className="lazyload img-fluid" alt="" />
                  {" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
