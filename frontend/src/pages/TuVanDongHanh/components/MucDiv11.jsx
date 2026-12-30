// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv11({ style, text, text2 }) {
  return (
    <div style={style}>
      <div style={{ fontSize: "38px", fontWeight: "800", letterSpacing: "-0.8px", color: "#0A0A0A" }}>{text}</div>
      <div style={{ fontSize: "14px", fontWeight: "600", color: "#68686B", marginTop: "4px" }}>{text2}</div>
    </div>
  )
}
