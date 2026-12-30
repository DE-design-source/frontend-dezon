// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /nha-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucA({ link, text, text2, text3, text4 }) {
  return (
    <a href={link} style={{
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "18px 4px",
      borderBottom: "1px solid #ECECEC",
      color: "#0A0A0A",
      transition: "background 200ms ease",
    }} className="dcx-4">
      <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
          <h3 style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: "16px",
            fontWeight: "600",
            lineHeight: "1.3",
            margin: "0",
            color: "#1A1A1A",
          }}>
            {text}
          </h3>
          {" "}
          <span style={{ fontSize: "14px", color: "#888888" }}>{text2}</span>
        </div>
        <p style={{
          fontSize: "14px",
          lineHeight: "1.4",
          color: "#555555",
          margin: "0",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>
          {text3}
        </p>
      </div>
      <div style={{ flex: "none", textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
        {" "}
        <strong style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: "20px",
          fontWeight: "600",
          lineHeight: "1.1",
          color: "#0A0A0A",
        }}>
          {text4}
        </strong>
        {" "}
        <span style={{ fontSize: "12.5px", color: "#888888" }}>công trình</span>
      </div>
      {" "}
      <span style={{
        flex: "none",
        width: "36px",
        height: "36px",
        borderRadius: "9999px",
        border: "1px solid #E5E5E5",
        display: "grid",
        placeItems: "center",
        color: "#0A0A0A",
      }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 8h10" />
          <path d="M9 4l4 4-4 4" />
        </svg>
      </span>
      {" "}
    </a>
  )
}
