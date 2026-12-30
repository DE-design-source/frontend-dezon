// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (288 lần) ở: /nha-thau/du-an-moi/, /nha-thau/tiem-nang/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzntPcard({ link, anh, alt, dzntPcard, dzntPcardLink, dzntPcard2, link2, dzntPcard3, link3 }) {
  return (
    <article data-pcard="" style={{
      border: "1px solid #E8E8E8",
      borderRadius: "14px",
      background: "#FFFFFF",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      transition: "box-shadow 200ms ease",
    }} className="dznt-pcard">
      {" "}
      <a href={link} style={{ position: "relative", display: "block", aspectRatio: "4 / 3", background: "#F2F2F2" }}>
        {" "}
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src={anh} alt={alt} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        {" "}
        <span style={{
          position: "absolute",
          right: "12px",
          bottom: "12px",
          fontSize: "11px",
          fontWeight: "600",
          color: "#FFFFFF",
          background: "linear-gradient(90deg, #60A5FA, #1A56DB)",
          borderRadius: "6px",
          padding: "4px 9px",
          whiteSpace: "nowrap",
        }}>
          {dzntPcard}
        </span>
        {" "}
      </a>
      <div style={{ padding: "18px 16px 20px", display: "flex", flexDirection: "column", gap: "8px", flex: "1" }}>
        <h3 style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: "16px",
          fontWeight: "600",
          lineHeight: "1.35",
          margin: "0",
          color: "#1A1A1A",
        }}>
          <a href={dzntPcardLink} style={{ color: "inherit", textDecoration: "none" }}>{dzntPcard2}</a>
        </h3>
        <div style={{
          marginTop: "auto",
          borderTop: "1px solid #F0F0F0",
          paddingTop: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          fontSize: "13px",
          color: "#666666",
        }}>
          {" "}
          <span style={{ minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {"Nhà thầu: "}
            <a href={link2} style={{ color: "#0A0A0A", fontWeight: "600" }}>{dzntPcard3}</a>
          </span>
          {" "}
          <a href={link3} style={{ fontWeight: "600", color: "#0A0A0A", whiteSpace: "nowrap" }}>Chi tiết ›</a>
        </div>
      </div>
    </article>
  )
}
