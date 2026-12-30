// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (4 lần) ở: /du-an/appellation-healdsburg-resort/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ProjectRoomSection({ id, link, title, sectionLabel, gallerySourceItems }) {
  return (
    <div className="project-room-section" id={id}>
      <div className="container-fluid ps-0 pe-0">
        <div className="row align-items-center">
          <div className="col-lg-3 mb-3 mb-lg-0">
            <h3 className="section-label mb-0">
              {" "}
              <a href={link} className="text-reset text-decoration-none" title={title}>{sectionLabel}</a>
            </h3>
          </div>
          <div className="col-lg-9">
            <div className="raw-gallery-source" style={{
              position: "absolute",
              top: "-9999px",
              left: "-9999px",
              opacity: "0",
              visibility: "hidden",
              width: "1px",
              height: "1px",
              overflow: "hidden",
            }}>
              {gallerySourceItems.map((m, i) => (
                <div key={i} className="gallery-source-item">
                  {" "}
                  <a href={m.link} data-temp-fancybox="project-gallery-54782">
                    {" "}
                    <img className="skip-lazy" src={m.anh} alt="" />
                    {" "}
                  </a>
                </div>
              ))}
            </div>
            <div className="room-slider continuous-3-col-slider" />
          </div>
        </div>
      </div>
    </div>
  )
}
