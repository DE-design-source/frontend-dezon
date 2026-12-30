// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (7 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucTr2({ text, no, yes }) {
  return (
    <tr>
      <td>{text}</td>
      <td className="no">{no}</td>
      <td className="yes">{yes}</td>
    </tr>
  )
}
