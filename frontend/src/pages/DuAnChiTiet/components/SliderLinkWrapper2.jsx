// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /du-an/scad-luxe-savannah/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function SliderLinkWrapper2({ link, anh }) {
  return (
    <div className="item">
      <figure style={{ position: "relative" }}>
        {" "}
        <a href={link} data-fancybox="project-gallery-55676" className="slider-link-wrapper">
          {" "}
          <img src={anh} alt="" className="img-fluid skip-lazy w-100" />
          {" "}
        </a>
      </figure>
    </div>
  )
}
