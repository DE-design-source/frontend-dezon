// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzjbRow({ forVal, dzjbRow, type, id, name, placeholder }) {
  return (
    <div className="dzjb-row">
      {" "}
      <label htmlFor={forVal}>
        {dzjbRow}
        <span className="req">*</span>
      </label>
      {" "}
      <input type={type} id={id} name={name} placeholder={placeholder} required />
    </div>
  )
}
