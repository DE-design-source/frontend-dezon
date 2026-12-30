// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (8 lần) ở: /nha-thau/tiem-nang/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucButton({ dcTag, text, text2 }) {
  return (
    <button data-dc-tag={dcTag} style={{
      appearance: "none",
      fontFamily: "inherit",
      fontSize: "13px",
      fontWeight: "400",
      color: "#555555",
      background: "#FFFFFF",
      border: "1px solid #E5E5E5",
      borderRadius: "9999px",
      padding: "8px 16px",
      cursor: "pointer",
      transition: "all 200ms ease",
    }} className="dcx-0">
      {text}
      <span style={{ color: "#A3A3A3" }}>{text2}</span>
    </button>
  )
}
