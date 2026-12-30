// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /expert/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FormSelect2({ name, taxonomy, placeholder, formSelect }) {
  return (
    <select name={name} className="form-select fs-18 fw-medium partner-filter-select advise-select2" data-taxonomy={taxonomy} data-placeholder={placeholder}>
      <option value="">{formSelect}</option>
    </select>
  )
}
