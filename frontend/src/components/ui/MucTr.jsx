// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (17 lần) ở: /architects/arturo-moreno/, /creator/nguyen-van-quang/, /creator/tran-huy/ và 2 trang khác.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucTr({ text, text2 }) {
  return (
    <tr>
      <td>{text}</td>
      <td>{text2}</td>
    </tr>
  )
}
