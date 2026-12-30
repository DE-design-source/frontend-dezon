// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /tp/cai-tao/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function CtsCard({ link, title, favImg, favTitle, favUrl, favThumb, ctsRank, bg, ctsName, ctsMeta }) {
  return (
    <a className="cts-card" href={link} title={title}>
      {" "}
      <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img={favImg} data-fav-title={favTitle} data-fav-url={favUrl} data-fav-thumb={favThumb} aria-label="Yêu thích">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>
      {" "}
      <span className="cts-rank">{ctsRank}</span>
      {" "}
      <span className="lazyload cts-thumb" data-bg={bg} style={{
        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
      }} />
      {" "}
      <span className="cts-name">{ctsName}</span>
      {" "}
      <span className="cts-meta">{ctsMeta}</span>
      {" "}
    </a>
  )
}
