// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ContractorCard({ link, bg, contractorBody, contractorCount }) {
  return (
    <a className="contractor-card" href={link}>
      <div className="lazyload contractor-photo" data-bg={bg} style={{
        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
      }} />
      <div className="contractor-body">
        <h4>{contractorBody}</h4>
        <div className="contractor-count">
          <b>{contractorCount}</b>
          {" công trình"}
        </div>
        <div className="contractor-go">Xem hồ sơ →</div>
      </div>
      {" "}
    </a>
  )
}
