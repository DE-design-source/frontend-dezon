// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /planning/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function BoxInput4({ boxInput, name, id }) {
  return (
    <div className="row align-items-center box-input">
      <div className="col-md-4">
        <p className="mb-0 fs-16 fw-500 text-md-end">{boxInput}</p>
      </div>
      <div className="col-md-8">
        <div className="input-field date-select">
          {" "}
          <span className="date-text" />
          {" "}
          <input className="dateInput" type="date" name={name} id={id} />
          {" "}
        </div>
      </div>
    </div>
  )
}
