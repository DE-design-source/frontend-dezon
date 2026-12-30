// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv12({ style, text, text2, text3 }) {
  return (
    <div style={style}>
      {" "}
      <span style={{ fontSize: "13px", fontWeight: "700", color: "#094BF4", paddingTop: "3px", flex: "none" }}>{text}</span>
      {" "}
      <span style={{ display: "block" }}>
        {" "}
        <span style={{
          display: "block",
          fontSize: "18px",
          fontWeight: "700",
          letterSpacing: "-0.18px",
          color: "#0A0A0A",
          lineHeight: "1.35",
        }}>
          {text2}
        </span>
        {" "}
        <span style={{ display: "block", fontSize: "13.5px", lineHeight: "1.65", color: "#68686B", marginTop: "6px" }}>
          {text3}
        </span>
        {" "}
      </span>
    </div>
  )
}
