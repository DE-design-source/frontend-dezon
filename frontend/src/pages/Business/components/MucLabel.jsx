// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /business/project/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLabel({ text, field, onChange, placeholder, className }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {" "}
      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>{text}</span>
      {" "}
      <input type="number" defaultValue="" data-field={field} data-on-change={onChange} placeholder={placeholder} style={{
        width: "100%",
        boxSizing: "border-box",
        height: "44px",
        padding: "10px 12px",
        border: "1px solid #E3E3E3",
        borderRadius: "6px",
        font: "inherit",
        fontSize: "14.5px",
        color: "#0A0A0A",
        background: "#FFFFFF",
        outline: "none",
      }} className={className} />
      {" "}
    </label>
  )
}
