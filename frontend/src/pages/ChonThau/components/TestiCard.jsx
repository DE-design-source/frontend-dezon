// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (13 lần) ở: /chon-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function TestiCard({ testiCard, testiWho, testiWho2 }) {
  return (
    <div className="testi-card">
      <div className="testi-stars">★★★★★</div>
      <p>{testiCard}</p>
      <div className="testi-who">
        <div>
          <b>{testiWho}</b>
          <span>{testiWho2}</span>
        </div>
      </div>
    </div>
  )
}
