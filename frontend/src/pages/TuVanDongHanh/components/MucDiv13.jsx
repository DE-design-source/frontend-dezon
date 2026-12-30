// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv13({ text, text2, text3 }) {
  return (
    <div style={{
      border: "1px solid rgba(255,255,255,0.14)",
      background: "rgba(255,255,255,0.04)",
      borderRadius: "14px",
      padding: "26px 28px",
    }}>
      <div style={{ fontSize: "13.5px", fontWeight: "600", color: "rgba(250,250,250,0.62)" }}>{text}</div>
      <div style={{ fontSize: "30px", fontWeight: "800", letterSpacing: "-0.6px", color: "#FFFFFF", marginTop: "8px" }}>
        {text2}
      </div>
      <div style={{ fontSize: "12px", color: "rgba(250,250,250,0.45)", marginTop: "6px" }}>{text3}</div>
    </div>
  )
}
