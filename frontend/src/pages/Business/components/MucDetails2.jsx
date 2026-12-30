// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /business/studio/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDetails2({ text }) {
  return (
    <details>
      <summary>{text}</summary>
      <div className="ans">
        <div className="todo">{"Nội dung đang được cập nhật — chờ team gửi tài liệu Q&A dành cho Studio."}</div>
      </div>
    </details>
  )
}
