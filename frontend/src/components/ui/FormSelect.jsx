// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (30 lần) ở: /contractor/bac-giang/, /khu-vuc/ha-noi/, /khu-vuc/tp-ho-chi-minh/ và 4 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FormSelect({ name, taxonomy, placeholder, formSelect }) {
  return (
    <select name={name} data-taxonomy={taxonomy} className="form-select fs-18 fw-medium project-filter-select project-select2" data-placeholder={placeholder}>
      <option value="">{formSelect}</option>
    </select>
  )
}
