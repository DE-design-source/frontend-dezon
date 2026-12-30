// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /creator/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function CcVideoSlide2({ link, title, alt, ccVideoTitle, ccVideoView }) {
  return (
    <div className="cc_video_slide">
      {" "}
      <a href={link} className="cc_video_item format-video-doc" style={{ width: "146px" }} title={title}>
        {" "}
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/06/DSC01443-scaled.jpg" alt={alt} loading="lazy" />
        <div className="cc_video_meta">
          <h4 className="cc_video_title">{ccVideoTitle}</h4>
          <div className="cc_video_view">
            {" "}
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
            </svg>
            {" "}
            <span>{ccVideoView}</span>
          </div>
        </div>
        {" "}
      </a>
    </div>
  )
}
