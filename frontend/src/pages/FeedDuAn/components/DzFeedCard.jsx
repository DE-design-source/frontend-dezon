// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (11 lần) ở: /feed-du-an/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzFeedCard({
  projId,
  link,
  bg,
  ariaLabel,
  dzFeedStudioName,
  dzFeedSub,
  style,
  dzFeedSlideLink,
  favImg,
  favThumb,
  favTitle,
  favProj,
  favProjid,
  anh,
  alt,
  dzFeedSlides,
  dzFeedHeartFavImg,
  dzFeedHeartFavThumb,
  dzFeedHeartFavTitle,
  dzFeedHeartFavProj,
  dzFeedHeartFavProjid,
  dzFeedActLink,
  dzFeedCaptionLink,
  dzFeedCaption,
  dzFeedCaption2,
  dzFeedMoreLink,
}) {
  return (
    <article className="dz-feed-card" data-proj-id={projId}>
      <header className="dz-feed-head">
        {" "}
        <a className="dz-feed-studio" href={link}>
          {" "}
          <span className="lazyload dz-feed-avatar" data-bg={bg} style={{
            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
          }} role="img" aria-label={ariaLabel} />
          {" "}
          <span className="dz-feed-meta">
            {" "}
            <b className="dz-feed-studio-name">{dzFeedStudioName}</b>
            {" "}
            <small className="dz-feed-sub">{dzFeedSub}</small>
            {" "}
          </span>
          {" "}
        </a>
      </header>
      <div className="dz-feed-media" data-count="10" style={style}>
        <div className="dz-feed-track">
          {" "}
          <a className="dz-feed-slide" href={dzFeedSlideLink} data-fav-img={favImg} data-fav-thumb={favThumb} data-fav-title={favTitle} data-fav-proj={favProj} data-fav-projid={favProjid}>
            {" "}
            <img src={anh} alt={alt} loading="eager" />
            {" "}
          </a>
          {" "}
          {dzFeedSlides.map((m, i) => [i > 0 && ' ', (
            <a key={i} className="dz-feed-slide" href={m.link} data-fav-img={m.favImg} data-fav-thumb={m.favThumb} data-fav-title={m.favTitle} data-fav-proj={m.favProj} data-fav-projid={m.favProjid}>
              {" "}
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src={m.anh} alt={m.alt} loading="lazy" />
              {" "}
            </a>
          )])}
        </div>
        {" "}
        <button className="dz-feed-nav dz-feed-prev" aria-label="Trước" type="button">‹</button>
        {" "}
        <button className="dz-feed-nav dz-feed-next" aria-label="Sau" type="button">›</button>
        <div className="dz-feed-dots">
          {" "}
          <i className="on" />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        {" "}
        <span className="dz-feed-counter">1/10</span>
      </div>
      <div className="dz-feed-actions">
        {" "}
        <button className="dz-feed-heart" type="button" aria-label="Yêu thích" data-fav-img={dzFeedHeartFavImg} data-fav-thumb={dzFeedHeartFavThumb} data-fav-title={dzFeedHeartFavTitle} data-fav-proj={dzFeedHeartFavProj} data-fav-projid={dzFeedHeartFavProjid}>
          {" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          {" "}
        </button>
        {" "}
        <a className="dz-feed-act" href={dzFeedActLink} aria-label="Xem dự án">
          {" "}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          {" "}
        </a>
        {" "}
        <span className="dz-feed-spacer" />
      </div>
      <div className="dz-feed-caption">
        {" "}
        <a href={dzFeedCaptionLink}>
          <b>{dzFeedCaption}</b>
        </a>
        {" "}
        <span>{dzFeedCaption2}</span>
        {" "}
        <a className="dz-feed-more" href={dzFeedMoreLink}>Xem dự án</a>
      </div>
    </article>
  )
}
