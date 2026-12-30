// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv16({ text }) {
  return (
    <div style={{ border: "1px solid #E3E3E3", borderRadius: "10px", background: "#FFFFFF", overflow: "hidden" }}>
      {" "}
      <button type="button" style={{
        width: "100%",
        display: "flex",
        gap: "16px",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#FFFFFF",
        border: "none",
        padding: "18px 20px",
        cursor: "pointer",
        textAlign: "left",
      }}>
        {" "}
        <span style={{ fontSize: "15px", fontWeight: "700", letterSpacing: "-0.15px", color: "#0A0A0A", lineHeight: "1.45" }}>
          {text}
        </span>
        {" "}
        <span style={{ fontSize: "18px", fontWeight: "600", color: "#094BF4", flex: "none" }}>+</span>
        {" "}
      </button>
    </div>
  )
}
