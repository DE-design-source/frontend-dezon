// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (36 lần) ở: /nha-cung-cap/ho-chi-minh/, /supplier/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ItemProjectSlide3({ link, title, anh, alt }) {
  return (
    <div className="item_project_slide px-2">
      {" "}
      <a href={link} className="d-block" title={title}>
        <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
          <noscript />
          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt={alt} />
        </figure>
        {" "}
      </a>
    </div>
  )
}
