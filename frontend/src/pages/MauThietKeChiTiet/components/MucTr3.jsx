// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucTr3({ text, text2, text3 }) {
  return (
    <tr>
      <td>{text}</td>
      <td>{text2}</td>
      <td>{text3}</td>
    </tr>
  )
}
