// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /nha-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucArticle({ text, link, dzntName, text2, text3, link2 }) {
  return (
    <article data-card="" style={{
      position: "relative",
      border: "1px solid #ECECEC",
      borderRadius: "14px",
      background: "#FFFFFF",
      padding: "16px 22px 14px",
      display: "flex",
      flexDirection: "column",
      transition: "transform 200ms ease, border-color 200ms ease",
    }} className="dcx-1">
      {" "}
      <span data-verified="" style={{
        position: "absolute",
        top: "16px",
        right: "18px",
        fontSize: "11px",
        fontWeight: "500",
        color: "#0D6EFD",
        border: "1px solid #0D6EFD",
        borderRadius: "9999px",
        padding: "1px 8px",
        whiteSpace: "nowrap",
        opacity: "0",
        transform: "translateY(-4px)",
        transition: "opacity 200ms ease-out, transform 200ms ease-out",
      }}>
        Đề xuất
      </span>
      <p style={{ fontSize: "13px", lineHeight: "1.4", color: "#888888", margin: "0 0 4px" }}>{text}</p>
      <h3 style={{
        fontFamily: "'Inter Tight', sans-serif",
        fontSize: "20px",
        fontWeight: "500",
        lineHeight: "1.25",
        margin: "0 0 6px",
        color: "#0A0A0A",
        textWrap: "balance",
      }}>
        <a className="dznt-name" href={link}>{dzntName}</a>
      </h3>
      <p style={{ fontSize: "14px", lineHeight: "1.4", color: "#555555", margin: "0 0 12px" }}>{text2}</p>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        borderTop: "1px solid #ECECEC",
        paddingTop: "11px",
        marginTop: "auto",
      }}>
        {" "}
        <span style={{ fontSize: "14px", color: "#666666" }}>
          <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>{text3}</strong>
          {" công trình"}
        </span>
        {" "}
        <a href={link2} style={{ fontSize: "14px", fontWeight: "400", color: "#0A0A0A", whiteSpace: "nowrap" }} className="dcx-2">
          Xem hồ sơ →
        </a>
      </div>
    </article>
  )
}
