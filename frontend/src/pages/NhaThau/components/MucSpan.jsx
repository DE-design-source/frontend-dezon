// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /nha-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucSpan({ dcAnchor, text }) {
  return (
    <span>
      {" "}
      <button data-dc-anchor={dcAnchor} style={{
        appearance: "none",
        border: "0",
        background: "none",
        padding: "14px 18px 15px",
        whiteSpace: "nowrap",
        fontFamily: "inherit",
        fontSize: "16px",
        fontWeight: "500",
        color: "#888888",
        cursor: "pointer",
        transition: "color 200ms ease",
      }} className="dcx-0">
        {text}
      </button>
      {" "}
    </span>
  )
}
