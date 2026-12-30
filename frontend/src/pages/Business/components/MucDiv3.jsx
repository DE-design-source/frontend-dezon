// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /business/project/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv3({ text, text2 }) {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <span style={{ flex: "none", color: "#FFFFFF", fontWeight: "800" }}>{text}</span>
      <span>{text2}</span>
    </div>
  )
}
