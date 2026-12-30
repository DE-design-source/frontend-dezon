// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /tu-van-dong-hanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucButton2({ style, style2, text, style3, text2, style4, text3 }) {
  return (
    <button type="button" style={style} className="dzs12">
      {" "}
      <span style={style2}>{text}</span>
      {" "}
      <span style={{ display: "block" }}>
        {" "}
        <span style={style3}>{text2}</span>
        {" "}
        <span style={style4}>{text3}</span>
        {" "}
      </span>
      {" "}
    </button>
  )
}
