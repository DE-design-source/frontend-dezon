// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (13 lần) ở: /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function InforEle({ inforEle, inforEle2 }) {
  return (
    <div className="infor-ele mb-2">
      <div className="row">
        <div className="col-md-6">
          <p className="mb-0 fs-15 fw-500">{inforEle}</p>
        </div>
        <div className="col-md-6">
          <p className="mb-0 fs-15 cl-gray-2">{inforEle2}</p>
        </div>
      </div>
    </div>
  )
}
