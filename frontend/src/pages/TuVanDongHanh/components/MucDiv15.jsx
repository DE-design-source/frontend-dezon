// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (8 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDiv15({ style, style2, text, style3, text2, style4, text3 }) {
  return (
    <div style={style}>
      <div style={style2}>{text}</div>
      <div style={style3}>{text2}</div>
      <div style={style4}>{text3}</div>
    </div>
  )
}
