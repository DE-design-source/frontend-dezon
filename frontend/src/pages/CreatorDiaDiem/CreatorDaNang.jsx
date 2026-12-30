// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /creator-location/da-nang/ (bản gốc: html/creator-location/da-nang/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_LI, DS_ADVISE_GALLERY, DS_CC_VIDEO_ROW } from '../../data/creatorDaNangData'
import MucLi from '../../components/ui/MucLi'
import ItemProjectSlide2 from '../../components/ui/ItemProjectSlide2'
import CcVideoSlide from '../../components/ui/CcVideoSlide'

export default function CreatorDaNang() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="expert_page">
        <h1 className="fs-48 fw-semibold text-center mt-5 mb-3">{" Creator tại Đà Nẵng"}</h1>
        <div className="decox_project" style={{ paddingBottom: "0" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="menu_cate mb-3">
                  <ul>
                    <li>
                      <a href="/creator/">Tất cả khu vực</a>
                    </li>
                    {DS_MUC_LI.map((item, i) => <MucLi key={i} {...item} />)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="advise_partner">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="advise_list" id="creator-list-container">
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/06/326544536_747693230345421_7167629628540857905_n-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="85 Design" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/85-design/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">85 Design</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href="mailto:info@85architecture.com" target="_blank" rel="noopener noreferrer">
                                  {" info@85architecture.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_34895">
                        {DS_ADVISE_GALLERY.map((item, i) => <ItemProjectSlide2 key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/08/DSC00615-e1786005762292-500x500.png" className="lazyload img-fluid" loading="lazy" alt="Nguyễn Công Thành" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/nguyen-cong-thanh/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Nguyễn Công Thành</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cc_video_gallery_wrapper advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_cc_video_slider_47034" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_cc_video_slider_47034" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="cc_video_row cc-video-slider" id="cc_video_slider_47034">
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/the-villa-68-kien-truc-tinh-lang-giua-long-do-thi-kts-nguyen-cong-thanh-dezon-podcast-04/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title="Dezon Podcast 04 | The Villa 68: Kiến trúc tĩnh lặng giữa lòng đô thị">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/05/DSC00615.png" alt="Dezon Podcast 04 | The Villa 68: Kiến trúc tĩnh lặng giữa lòng đô thị" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Dezon Podcast 04 | The Villa 68: Kiến trúc tĩnh lặng giữa lòng đô thị
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>33</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        {DS_CC_VIDEO_ROW.map((item, i) => <CcVideoSlide key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/466632933_2948959388592800_4080243019140968103_n-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Khanh Nguyen" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/khanh-nguyen/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Khanh Nguyen</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_23970">
                        <div className="item_project_slide px-2">
                          {" "}
                          <a href="https://dezon.vn/du-an/boi-bong-house/" className="d-block">
                            <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
                              <noscript />
                              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/06/boi-bong-house-8.jpg" className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt="Bối Bống House" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                        <div className="item_project_slide px-2">
                          {" "}
                          <a href="https://dezon.vn/du-an/yuzu-omakase/" className="d-block">
                            <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
                              <noscript />
                              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/615450512_1404454144801128_5557123104222851030_n.jpg" className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt="Yuzu Omakase" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/06/690635645_2213376752764721_908113861776966390_n.jpg" className="lazyload img-fluid" loading="lazy" alt="Nguyễn Quốc Đạt" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/nguyen-quoc-dat/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Nguyễn Quốc Đạt</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href="mailto:Nguyendat108nlb@gmail.com" target="_blank" rel="noopener noreferrer">
                                  {" Nguyendat108nlb@gmail.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_34920">
                        <div className="item_project_slide px-2">
                          {" "}
                          <a href="https://dezon.vn/du-an/maison-piaggio/" className="d-block">
                            <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
                              <noscript />
                              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/maison-piaggio-nha-ong-5x20-co-dien-mao-nhu-nha-dang-xay-nhung-thuc-te-da-hoan-thien-o-da-nang_14.jpg" className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt="Maison Piaggio" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/06/536252975_122109316454970614_5355216237920299256_n.jpg" className="lazyload img-fluid" loading="lazy" alt="Phuanh Frames" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/phuanh-frames/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Phuanh Frames</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_40063">
                        <div className="item_project_slide px-2">
                          {" "}
                          <a href="https://dezon.vn/du-an/hippo-kitchen/" className="d-block">
                            <figure className="mb-0 position-relative" style={{ paddingBottom: "75%", overflow: "hidden", borderRadius: "8px" }}>
                              <noscript />
                              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/06/553610794_122120519756970614_7270547912517011657_n-1.jpg" className="lazyload img-fluid position-absolute w-100 h-100" style={{ objectFit: "cover", top: "0", left: "0" }} loading="lazy" alt="Hippo Kitchen" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="decox_planning" className="decox_planning">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="content_center">
                <div className="row justify-content-center">
                  <div className="col-xxl-6 col-lg-8">
                    <div className="text-center">
                      <div className="mb-3">
                        {" "}
                        <span className="btn btn-black">{"Design & Build Planning"}</span>
                      </div>
                      <h3 className="fs-36 fw-semibold mb-3 cl-gray900">{" Từng bước lập kế hoạch cho dự án"}</h3>
                      <form id="planning-form">
                        <div className="input-group">
                          {" "}
                          <input type="text" className="form-control" name="contact_info" placeholder="Mọi thứ bắt đầu từ một cuộc trò chuyện" required />
                          {" "}
                          <input type="submit" className="btn btn-fullblack fs-18 fw-medium" value="Bắt đầu" />
                        </div>
                      </form>
                      <div id="form-message" style={{ marginTop: "15px", fontWeight: "500" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade product-quickview-modal" id="productQuickViewModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content">
            {" "}
            <button type="button" className="btn-close-custom" data-bs-dismiss="modal" aria-label="Close">X</button>
            <div className="qv-breadcrumb fs-12" id="qv-breadcrumb" />
            <div className="modal-body" id="qv-modal-body">
              <div className="text-center py-5">
                <div className="spinner-border text-dark" role="status">
                  {" "}
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            </div>
            <div className="qv-footer text-center py-2">
              {" "}
              <a href="#" id="qv-view-detail" className="fs-18 text-dark text-decoration-none">Xem chi tiết</a>
            </div>
          </div>
        </div>
      </div>
      <div id="video-popup-overlay" className="video-popup">
        <div className="video-popup-content">
          {" "}
          <span className="video-popup-close">×</span>
          <div className="video-popup-iframe-wrapper">
            {" "}
            <iframe id="youtube-player-iframe" data-dz-raw-src="" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      </div>
      <Footer />
      <div id="decox-gemini-widget">
        {" "}
        <a href="/planning/" target="_blank" id="decox-chat-toggle" className="mode-dark" style={{ textDecoration: "none" }}>
          {" "}
          <span className="toggle-text">Ask Dezon</span>
          {" "}
        </a>
      </div>
      <noscript />
      <div id="dz-acctpop" className="dz-acctpop" role="dialog" aria-modal="true" aria-labelledby="dz-acctpop-title" hidden>
        <div className="dz-acctpop__overlay" data-dz-acctpop-close="" />
        <div className="dz-acctpop__card" role="document">
          {" "}
          <button type="button" className="dz-acctpop__close" aria-label="Đóng" data-dz-acctpop-close="">×</button>
          <div className="dz-acctpop__logo">
            <noscript />
            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20118%2026%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="Dezon" width="118" height="26" />
          </div>
          <h3 id="dz-acctpop-title" className="dz-acctpop__title">Tạo tài khoản miễn phí</h3>
          <p className="dz-acctpop__desc">Lưu ý tưởng, nhận báo giá, và kết nối đến các chuyên gia, nhà cung cấp.</p>
          {" "}
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator-location%2Fda-nang%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator-location%2Fda-nang%2F"} rel="nofollow" data-dz-acctpop-go="">
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
      <style>{".dz-acctpop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}\n.dz-acctpop[hidden]{display:none;}\n.dz-acctpop__overlay{position:absolute;inset:0;background:rgba(10,10,10,.55);opacity:0;transition:opacity .25s ease;}\n.dz-acctpop__card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease;font-family:inherit;}\n.dz-acctpop.is-open .dz-acctpop__overlay{opacity:1;}\n.dz-acctpop.is-open .dz-acctpop__card{transform:none;opacity:1;}\n.dz-acctpop__close{position:absolute;top:12px;right:16px;border:0;background:transparent;font-size:26px;line-height:1;color:#9a9a9a;cursor:pointer;padding:4px;}\n.dz-acctpop__close:hover{color:#0a0a0a;}\n/* Logo GỐC Dezon (SVG) thay vì chữ \"DEZON\" — deck UxUi S13 */\n.dz-acctpop__logo{margin-bottom:18px;line-height:0;}\n.dz-acctpop__logo img{height:26px;width:auto;display:inline-block;}\n.dz-acctpop__title{font-size:22px;font-weight:700;color:#0a0a0a;margin:0 0 10px;}\n.dz-acctpop__desc{font-size:15px;line-height:1.5;color:#555;margin:0 0 22px;}\n.dz-acctpop__cta{display:block;width:100%;background:#0a0a0a;color:#fff;font-weight:600;font-size:16px;padding:13px 16px;border-radius:999px;text-decoration:none;transition:background .2s ease;}\n.dz-acctpop__cta:hover{background:#000;color:#fff;}\n.dz-acctpop__login{margin-top:16px;font-size:14px;color:#555;}\n.dz-acctpop__login a{color:#0a0a0a;font-weight:600;text-decoration:underline;}\n@media (max-width:420px){.dz-acctpop__card{padding:30px 22px 24px;}}\n/* 28/10: trên điện thoại hộp giữa màn che gần hết nội dung (màn 375px, hộp rộng tới 420px).\n   Đổi thành DẢI DƯỚI ĐÁY: nội dung phía trên vẫn đọc được, lớp mờ nhạt hơn và không chặn\n   thao tác. Giữ nguyên kiểu hộp giữa màn trên máy tính. */\n@media (max-width:640px){\n  .dz-acctpop{align-items:flex-end;padding:0;}\n  .dz-acctpop__overlay{background:rgba(10,10,10,.22);pointer-events:none;}\n  .dz-acctpop__card{max-width:none;border-radius:18px 18px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));\n    text-align:left;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(100%);}\n  .dz-acctpop.is-open .dz-acctpop__card{transform:none;}\n  .dz-acctpop__logo{margin-bottom:10px;}\n  .dz-acctpop__logo img{height:22px;}\n  .dz-acctpop__title{font-size:18px;margin:0 0 6px;}\n  .dz-acctpop__desc{font-size:14px;margin:0 0 14px;}\n  .dz-acctpop__cta{padding:12px 16px;font-size:15px;}\n  .dz-acctpop__login{margin-top:10px;font-size:13px;}\n  .dz-acctpop__close{top:10px;right:12px;font-size:24px;}\n}"}</style>
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
    </PageShell>
  )
}
