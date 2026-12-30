// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (6 lần) ở: /business/contractor/, /business/supplier/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucDetails({ text, ans, ans2, ans3, ans4, ans5, ans6 }) {
  return (
    <details>
      <summary>{text}</summary>
      <div className="ans">
        <p>{ans}</p>
        <ul>
          {" "}
          <li>{ans2}</li>
          {" "}
          <li>{ans3}</li>
          {" "}
          <li>{ans4}</li>
          {" "}
          <li>{ans5}</li>
          {" "}
        </ul>
        <p>{ans6}</p>
      </div>
    </details>
  )
}
