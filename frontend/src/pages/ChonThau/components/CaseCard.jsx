// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function CaseCard({ tenderCard, tenderRows, tValue }) {
  return (
    <div className="case-card">
      <div className="tender-card">
        <h4>{tenderCard}</h4>
        {tenderRows.map((m, i) => (
          <div key={i} className="tender-row">
            <span className="t-label">{m.tLabel}</span>
            <span className="t-value">{m.tValue}</span>
          </div>
        ))}
        <div className="tender-row category">
          <span className="t-label">Hạng mục</span>
          <span className="t-value">{tValue}</span>
        </div>
        <div className="tender-row status">
          <span className="t-label">Trạng thái</span>
          <span className="t-value">
            <span className="t-badge">Đang mời thầu</span>
          </span>
        </div>
      </div>
    </div>
  )
}
