// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /phong/phong-khach/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function RoomFaqItem({ roomFaqItem, roomFaqAnswer }) {
  return (
    <details className="room-faq-item">
      <summary>{roomFaqItem}</summary>
      <div className="room-faq-answer">{roomFaqAnswer}</div>
    </details>
  )
}
