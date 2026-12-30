// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (8 lần) ở: /du-an-moi-thau/, /moi-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FormCheck({ id, min, max, forVal, formCheckLabel }) {
  return (
    <div className="form-check">
      {" "}
      <input className="form-check-input" type="radio" name="radioPrice" id={id} data-min={min} data-max={max} />
      {" "}
      <label className="form-check-label" htmlFor={forVal}>{formCheckLabel}</label>
    </div>
  )
}
