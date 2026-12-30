// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /business/contractor/, /business/studio/, /business/supplier/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function Panel({ panel, lead }) {
  return (
    <div className="panel">
      <h4>{panel}</h4>
      <p className="lead" style={{ margin: "0" }}>{lead}</p>
    </div>
  )
}
