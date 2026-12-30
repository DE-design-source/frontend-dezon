// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (478 lần) ở: /nha-thau/, /nha-thau/loai/nha-o/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzctCard({ link, title, cats, name, bg, dzctName, dzctCnt }) {
  return (
    <a className="dzct-card" href={link} title={title} data-cats={cats} data-name={name}>
      {" "}
      <span className="lazyload dzct-cover" data-bg={bg} style={{
        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
      }} />
      {" "}
      <span className="dzct-body">
        {" "}
        <span className="dzct-name">{dzctName}</span>
        {" "}
        <span className="dzct-cnt">
          <b>{dzctCnt}</b>
          {" công trình"}
        </span>
        {" "}
        <span className="dzct-go">Xem hồ sơ →</span>
        {" "}
      </span>
      {" "}
    </a>
  )
}
