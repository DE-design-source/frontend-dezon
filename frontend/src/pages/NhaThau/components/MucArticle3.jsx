// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /nha-thau/tiem-nang/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucArticle3({
  name,
  tags,
  link,
  ariaLabel,
  anh,
  alt,
  dzntNameLink,
  dzntName,
  text,
  text2,
  text3,
  text4,
  text5,
  link2,
}) {
  return (
    <article data-card="" data-name={name} data-tags={tags} style={{
      border: "1px solid #ECECEC",
      borderRadius: "14px",
      background: "#FFFFFF",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      transition: "transform 200ms ease, border-color 200ms ease",
    }} className="dcx-1">
      <div style={{
        position: "relative",
        aspectRatio: "4 / 3",
        background: "#F2F2F2",
        display: "grid",
        placeItems: "center",
        fontSize: "14px",
        color: "#A3A3A3",
      }}>
        <a className="dznt-cover" href={link} aria-label={ariaLabel} />
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src={anh} alt={alt} loading="lazy" decoding="async" />
        {" "}
        <span data-verified="" style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          fontSize: "13px",
          fontWeight: "500",
          color: "#0D6EFD",
          background: "#FFFFFF",
          borderRadius: "9999px",
          padding: "4px 12px",
          whiteSpace: "nowrap",
          opacity: "0",
          transform: "translateY(-4px)",
          transition: "opacity 200ms ease-out, transform 200ms ease-out",
        }}>
          Đề xuất
        </span>
      </div>
      <div style={{
        padding: "20px 18px 22px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "12px",
        flex: "1",
      }}>
        <div>
          <h3 style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: "16px",
            fontWeight: "600",
            lineHeight: "1.3",
            margin: "0 0 6px",
            color: "#1A1A1A",
            textWrap: "balance",
          }}>
            <a className="dznt-name" href={dzntNameLink}>{dzntName}</a>
          </h3>
          <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
            {text}
            <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>{text2}</strong>
            {" công trình · "}
            <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>{text3}</strong>
            {" năm"}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
          {" "}
          <span style={{
            fontSize: "12.5px",
            lineHeight: "1.4",
            color: "#555555",
            border: "1px solid #E5E5E5",
            borderRadius: "9999px",
            padding: "3px 10px",
            whiteSpace: "nowrap",
          }}>
            Nhà phố
          </span>
          {" "}
          <span style={{
            fontSize: "12.5px",
            lineHeight: "1.4",
            color: "#555555",
            border: "1px solid #E5E5E5",
            borderRadius: "9999px",
            padding: "3px 10px",
            whiteSpace: "nowrap",
          }}>
            {text4}
          </span>
          {" "}
          <span style={{
            fontSize: "12.5px",
            lineHeight: "1.4",
            color: "#555555",
            border: "1px solid #E5E5E5",
            borderRadius: "9999px",
            padding: "3px 10px",
            whiteSpace: "nowrap",
          }}>
            {text5}
          </span>
        </div>
        {" "}
        <a href={link2} style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
          Xem hồ sơ →
        </a>
      </div>
    </article>
  )
}
