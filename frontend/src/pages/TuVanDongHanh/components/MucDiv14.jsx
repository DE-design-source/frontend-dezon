// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv14({ className, text, text2 }) {
  return (
    <div style={{ border: "1px solid #E3E3E3", background: "#FFFFFF", borderRadius: "14px", padding: "30px 30px 26px 30px" }} className={className}>
      <div style={{ fontSize: "19px", fontWeight: "800", letterSpacing: "-0.19px", color: "#0A0A0A" }}>{text}</div>
      <p style={{ margin: "12px 0 0 0", fontSize: "14.5px", lineHeight: "1.65", color: "#68686B", fontWeight: "400" }}>{text2}</p>
    </div>
  )
}
