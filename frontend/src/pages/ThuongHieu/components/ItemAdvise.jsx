// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (14 lần) ở: /brands/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ItemAdvise({
  link,
  anh,
  alt,
  jtitleLink,
  jtitle,
  jcontact,
  className,
  partnerNextArrowClassName,
  id,
  itemProjectSlides,
  adviseCate,
}) {
  return (
    <div className="item_advise">
      <div className="row align-items-end">
        <div className="col-lg order-lg-0">
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            {" "}
            <a href={link} target="_blank" rel="noopener">
              <figure className="avatar">
                <noscript />
                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload img-fluid" alt={alt} />
                {" "}
                <span>
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                </span>
              </figure>
              {" "}
            </a>
            <div>
              <div className="d-flex jtitle gap-2 align-items-center mb-1">
                {" "}
                <a href={jtitleLink} target="_blank" rel="noopener" className="text-decoration-none text-reset">
                  <h5 className="fw-semibold fs-20 mb-0">{jtitle}</h5>
                  {" "}
                </a>
              </div>
              <div className="jcontact fw-medium">
                <div>
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                  {jcontact}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
        <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
          <div className={className} style={{ cursor: "pointer" }}>
            {" "}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className={partnerNextArrowClassName} style={{ cursor: "pointer" }}>
            {" "}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="advise_gallery partner-project-slider" id={id}>
          {itemProjectSlides.map((m, i) => (
            <div key={i} className="item_project_slide px-2">
              {" "}
              <a href={m.link} target="_blank" className="d-block" title={m.title}>
                <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={m.anh} className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt={m.alt} />
                </figure>
                {" "}
              </a>
            </div>
          ))}
        </div>
      </div>
      <ul className="advise_cate fw-medium mt-3">
        <li>
          <span>{adviseCate}</span>
        </li>
      </ul>
    </div>
  )
}
