// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /planning/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DezonAiFeatureItem({ anh, alt, dezonAiFeatureItem, dezonAiFeatureItem2 }) {
  return (
    <div className="dezon-ai-feature-item">
      <div className="dezon-ai-feature-icon">
        {" "}
        <img loading="lazy" decoding="async" src={anh} alt={alt} />
        {" "}
      </div>
      <h3>{dezonAiFeatureItem}</h3>
      <p>{dezonAiFeatureItem2}</p>
    </div>
  )
}
