// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (12 lần) ở: /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/, /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function DzMtkCtaCard({ link, anh, alt, dzMtkCtaName }) {
  return (
    <a className="dz-mtk-cta__card" href={link} style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
      {" "}
      <span className="dz-mtk-cta__thumb" style={{ display: "block", aspectRatio: "4/3", background: "#ececec", borderRadius: "6px", overflow: "hidden" }}>
        <noscript />
        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src={anh} alt={alt} loading="lazy" decoding="async" />
      </span>
      {" "}
      <span className="dz-mtk-cta__name" style={{ fontSize: "14px", fontWeight: "500", lineHeight: "1.4", textWrap: "pretty", color: "#1a1a1a" }}>
        {dzMtkCtaName}
      </span>
      {" "}
    </a>
  )
}
