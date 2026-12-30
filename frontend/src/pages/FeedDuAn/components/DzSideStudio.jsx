// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /feed-du-an/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzSideStudio({ link, bg, dzSideMeta, dzSideMeta2 }) {
  return (
    <a className="dz-side-studio" href={link}>
      {" "}
      <span className="lazyload dz-side-ava" data-bg={bg} style={{
        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
      }} />
      {" "}
      <span className="dz-side-meta">
        <b>{dzSideMeta}</b>
        <small>{dzSideMeta2}</small>
      </span>
      {" "}
      <span className="dz-side-go">Xem</span>
      {" "}
    </a>
  )
}
