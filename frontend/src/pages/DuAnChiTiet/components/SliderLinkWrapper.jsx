// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (9 lần) ở: /du-an/appellation-healdsburg-resort/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SliderLinkWrapper({ link, anh }) {
  return (
    <div className="item">
      <figure style={{ position: "relative" }}>
        {" "}
        <a href={link} data-fancybox="project-gallery-54782" className="slider-link-wrapper">
          {" "}
          <img src={anh} alt="" className="img-fluid skip-lazy w-100" />
          {" "}
        </a>
      </figure>
    </div>
  )
}
