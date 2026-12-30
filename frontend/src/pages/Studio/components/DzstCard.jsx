// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /studio/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzstCard({
  favImg,
  favTitle,
  favUrl,
  favThumb,
  link,
  title,
  bg,
  dzstSlideTitle,
  cat,
  dzstSlideBg,
  title2,
  dzstSlideCat,
  bg2,
  title3,
  cat2,
  bg3,
  title4,
  cat3,
  bg4,
  title5,
  dzstMetaTitle,
  dzstMetaCat,
  dzstLogoBg,
  dzstName,
  dzstCnt,
}) {
  return (
    <div className="dzst-card">
      {" "}
      <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img={favImg} data-fav-title={favTitle} data-fav-url={favUrl} data-fav-thumb={favThumb} aria-label="Yêu thích">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>
      {" "}
      <a className="dzst-link" href={link} title={title}>
        {" "}
        <span className="dzst-cover" data-slides="1">
          {" "}
          <span className="dzst-slides">
            {" "}
            <span className="lazyload dzst-slide is-on" data-bg={bg} style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} data-title={dzstSlideTitle} data-cat={cat} />
            {" "}
            <span className="lazyload dzst-slide" data-bg={dzstSlideBg} style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} data-title={title2} data-cat={dzstSlideCat} />
            {" "}
            <span className="lazyload dzst-slide" data-bg={bg2} style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} data-title={title3} data-cat={cat2} />
            {" "}
            <span className="lazyload dzst-slide" data-bg={bg3} style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} data-title={title4} data-cat={cat3} />
            {" "}
            <span className="lazyload dzst-slide" data-bg={bg4} style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} data-title={title5} data-cat="Biệt Thự" />
            {" "}
          </span>
          {" "}
          <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
          {" "}
          <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
          {" "}
          <span className="dzst-meta">
            {" "}
            <span className="dzst-meta-title">{dzstMetaTitle}</span>
            {" "}
            <span className="dzst-meta-cat">{dzstMetaCat}</span>
            {" "}
          </span>
          {" "}
          <span className="dzst-dots">
            {" "}
            <span className="dzst-dot is-on" />
            <span className="dzst-dot" />
            <span className="dzst-dot" />
            <span className="dzst-dot" />
            <span className="dzst-dot" />
            {" "}
          </span>
          {" "}
        </span>
        {" "}
        <span className="dzst-body">
          {" "}
          <span className="lazyload dzst-logo" data-bg={dzstLogoBg} style={{
            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
          }} />
          {" "}
          <span className="dzst-name">{dzstName}</span>
          {" "}
          <span className="dzst-loc">📍 Hồ Chí Minh</span>
          {" "}
          <span className="dzst-cnt">
            <b>{dzstCnt}</b>
            {" công trình"}
          </span>
          {" "}
          <span className="dzst-go">Xem hồ sơ →</span>
          {" "}
        </span>
        {" "}
      </a>
    </div>
  )
}
