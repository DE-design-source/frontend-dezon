// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv10({ className, text, text2 }) {
  return (
    <div style={{ border: "1px solid #E3E3E3", background: "#FFFFFF", borderRadius: "14px", padding: "26px 28px" }} className={className}>
      <div style={{ fontSize: "17px", fontWeight: "700", color: "#0A0A0A", letterSpacing: "-0.17px" }}>{text}</div>
      <p style={{ margin: "10px 0 0 0", fontSize: "13.5px", lineHeight: "1.65", color: "#68686B" }}>{text2}</p>
    </div>
  )
}
