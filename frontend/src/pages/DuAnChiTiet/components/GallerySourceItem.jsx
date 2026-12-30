// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (18 lần) ở: /du-an/scad-luxe-savannah/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function GallerySourceItem({ link, anh }) {
  return (
    <div className="gallery-source-item">
      {" "}
      <a href={link} data-temp-fancybox="project-gallery-55676">
        {" "}
        <img className="skip-lazy" src={anh} alt="" />
        {" "}
      </a>
    </div>
  )
}
