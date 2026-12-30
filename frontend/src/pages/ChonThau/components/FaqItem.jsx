// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (5 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function FaqItem({ faqQ, faqA }) {
  return (
    <div className="faq-item">
      {" "}
      <button className="faq-q">
        {faqQ}
        <span className="plus">+</span>
      </button>
      <div className="faq-a">
        <p>{faqA}</p>
      </div>
    </div>
  )
}
