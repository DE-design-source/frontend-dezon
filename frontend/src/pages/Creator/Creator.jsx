// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /creator/ (bản gốc: html/creator/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_LI, DS_MUC_LI_2, DS_ADVISE_GALLERY, DS_ADVISE_GALLERY_2, DS_CC_VIDEO_ROW, DS_ADVISE_GALLERY_3, DS_CC_VIDEO_ROW_2, DS_ADVISE_GALLERY_4, DS_CC_VIDEO_ROW_3, DS_ADVISE_GALLERY_5, DS_CC_VIDEO_ROW_4 } from '../../data/creatorData'
import MucLi8 from '../../components/ui/MucLi8'
import MucLi7 from '../../components/ui/MucLi7'
import ItemProjectSlide2 from '../../components/ui/ItemProjectSlide2'
import CcVideoSlide from '../../components/ui/CcVideoSlide'
import CcVideoSlide2 from './components/CcVideoSlide2'

export default function Creator() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="expert_page">
        <h1 id="creator-page-title" className="fs-48 fw-semibold text-center mt-5 mb-3">{" Creators"}</h1>
        <div className="decox_project" style={{ paddingBottom: "0" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="menu_cate mb-2">
                  <ul>
                    {DS_MUC_LI.map((item, i) => <MucLi8 key={i} {...item} />)}
                  </ul>
                </div>
                <div className="menu_cate mb-3">
                  <ul>
                    <li className="active">
                      {" "}
                      <a href="/creator/">Tất cả khu vực</a>
                    </li>
                    {DS_MUC_LI_2.map((item, i) => <MucLi7 key={i} {...item} />)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-1 explore_form">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <form role="search" method="get" id="creator-search-form" action="/creator/">
                  {" "}
                  <button type="submit" className="btn-search-overlay" aria-label="Tìm kiếm" />
                  <div className="input-group">
                    {" "}
                    <input type="search" className="form-control" placeholder="Khám phá..." defaultValue="" name="s" autoComplete="off" />
                  </div>
                </form>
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
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/448627818_2127699530940931_81442392962835578_n.jpg" className="lazyload img-fluid" loading="lazy" alt="Hiroyuki Oki" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/hiroyuki-oki/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Hiroyuki Oki</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href="mailto:deconphotostudio@gmail.com">{" deconphotostudio@gmail.com "}</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_creator_slider_21534" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_creator_slider_21534" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_21534">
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
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/09/DSC00670-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Nguyễn Gia Minh" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/nguyen-gia-minh/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Nguyễn Gia Minh</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hà Nội, Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cc_video_gallery_wrapper advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="cc_video_row cc-video-slider" id="cc_video_slider_48390">
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/kawasei-japanese-restaurant-tao-hinh-khong-gian-nha-hang-tu-tinh-than-nhat-ban-dezon-podcast-05/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title="Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/09/20260909-144555.png" alt="Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>23</span>
                              </div>
                            </div>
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
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/554081087_25379624688291636_8073775489974992421_n-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Triệu Chiến" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/trieu-chien/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Triệu Chiến</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_creator_slider_21535" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_creator_slider_21535" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_21535">
                        {DS_ADVISE_GALLERY_2.map((item, i) => <ItemProjectSlide2 key={i} {...item} />)}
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
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/309102589_503220748477572_8528709789197975923_n-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Hoang Le" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/hoang-le/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Hoang Le</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hà Nội"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href="mailto:chimnonstudio@gmail.com">{" chimnonstudio@gmail.com "}</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_creator_slider_21522" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_creator_slider_21522" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_21522">
                        {DS_ADVISE_GALLERY_3.map((item, i) => <ItemProjectSlide2 key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/20260724-172032-scaled-e1784888524492-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Cao Hưng" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/cao-hung/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Cao Hưng</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cc_video_gallery_wrapper advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_cc_video_slider_45994" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_cc_video_slider_45994" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="cc_video_row cc-video-slider" id="cc_video_slider_45994">
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/cau-chuyen-tu-do-cua-cong-trinh-penthouse-ecopark-kts-trong-lee-dezon-podcast-01/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title="Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/05/20260618-114045-scaled.jpg" alt="Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>10</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        {DS_CC_VIDEO_ROW_2.map((item, i) => <CcVideoSlide key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/652153224_3359584140871189_5767152909745496679_n-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Phú Đào" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/phu-dao/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Phú Đào</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_creator_slider_21519" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_creator_slider_21519" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_21519">
                        {DS_ADVISE_GALLERY_4.map((item, i) => <ItemProjectSlide2 key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/DSC04338-scaled-e1784886807834-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Nguyễn Tăng Quang" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/nguyen-tang-quang/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Nguyễn Tăng Quang</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cc_video_gallery_wrapper advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_cc_video_slider_45990" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_cc_video_slider_45990" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="cc_video_row cc-video-slider" id="cc_video_slider_45990">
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
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/cau-chuyen-ky-thuat-sau-mang-tuong-be-tong-lo-lung-the-villa-68-dezon-podcast-04/" className="cc_video_item format-video-doc" style={{ width: "146px" }} title="Câu chuyện kỹ thuật sau mảng tường bê tông “lơ lửng” | The Villa 68 – Dezon Podcast 04">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/08/DSC00635-1.png" alt="Câu chuyện kỹ thuật sau mảng tường bê tông “lơ lửng” | The Villa 68 – Dezon Podcast 04" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Câu chuyện kỹ thuật sau mảng tường bê tông “lơ lửng” | The Villa 68 – Dezon Podcast 04
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>7</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/nguyen-li-hop-trong-hop-can-bang-vi-khi-hau-va-suc-khoe-tinh-than-the-villa-68-dezon-podcast-04/" className="cc_video_item format-video-doc" style={{ width: "146px" }} title="Nguyên lí “hộp trong hộp” cân bằng vi khí hậu và sức khỏe tinh thần | The Villa 68 – Dezon Podcast 04">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/08/DSC00635.png" alt="Nguyên lí “hộp trong hộp” cân bằng vi khí hậu và sức khỏe tinh thần | The Villa 68 – Dezon Podcast 04" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Nguyên lí “hộp trong hộp” cân bằng vi khí hậu và sức khỏe tinh thần | The Villa 68 – Dezon Podcast 04
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>6</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/30637/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title={"The One Penthouse: Giao thoa kỹ thuật & nhịp sống – KTS Nguyễn Văn Quang | Dezon Podcast 02"}>
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/05/20260618-114040-scaled.jpg" alt={"The One Penthouse: Giao thoa kỹ thuật & nhịp sống – KTS Nguyễn Văn Quang | Dezon Podcast 02"} loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                {"The One Penthouse: Giao thoa kỹ thuật & nhịp sống – KTS Nguyễn Văn Quang | Dezon Podcast 02"}
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>23</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        {DS_CC_VIDEO_ROW_3.map((item, i) => <CcVideoSlide key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/0A0BHumQ-500x500.jpeg" className="lazyload img-fluid" loading="lazy" alt="Quang Dam" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/quang-dam/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Quang Dam</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href="mailto:wangnhat@gmail.com">{" wangnhat@gmail.com "}</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_creator_slider_21524" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_creator_slider_21524" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="creator_slider_21524">
                        {DS_ADVISE_GALLERY_5.map((item, i) => <ItemProjectSlide2 key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/DSC01443-scaled-e1784886271833-500x500.jpg" className="lazyload img-fluid" loading="lazy" alt="Trọng Lee" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/creator/trong-lee/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Trọng Lee</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hà Nội, Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="cc_video_gallery_wrapper advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_cc_video_slider_45981" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_cc_video_slider_45981" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="cc_video_row cc-video-slider" id="cc_video_slider_45981">
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/kawasei-japanese-restaurant-tao-hinh-khong-gian-nha-hang-tu-tinh-than-nhat-ban-dezon-podcast-05/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title="Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/09/20260909-144555.png" alt="Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Kawasei Japanese Restaurant: Tạo hình không gian nhà hàng từ tinh thần Nhật Bản | Dezon Podcast 05
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>23</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/tai-hien-tinh-than-nhat-ban-qua-khong-gian-am-thuc-kawasei-japanese-restaurant-dezon-podcast-05/" className="cc_video_item format-video-doc" style={{ width: "146px" }} title="Dezon Podcast 05 | Kawasei Japanese Restaurant: Tái hiện tinh thần Nhật Bản qua không gian ẩm thực">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/09/thumb-web-scaled.jpg" alt="Dezon Podcast 05 | Kawasei Japanese Restaurant: Tái hiện tinh thần Nhật Bản qua không gian ẩm thực" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Dezon Podcast 05 | Kawasei Japanese Restaurant: Tái hiện tinh thần Nhật Bản qua không gian ẩm thực
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>7</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/chat-lieu-may-dan-trong-khong-gian-nha-hang-nhat-ban-kawasei-japanese-restaurant-dezon-podcast-05/" className="cc_video_item format-video-doc" style={{ width: "146px" }} title="Chất liệu mây đan trong không gian nhà hàng Nhật Bản  |  Kawasei Japanese Restaurant – Dezon Podcast 05">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/09/thumb-web-scaled.jpg" alt="Chất liệu mây đan trong không gian nhà hàng Nhật Bản  |  Kawasei Japanese Restaurant – Dezon Podcast 05" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Chất liệu mây đan trong không gian nhà hàng Nhật Bản | Kawasei Japanese Restaurant – Dezon Podcast 05
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>8</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        <div className="cc_video_slide">
                          {" "}
                          <a href="https://dezon.vn/podcast/cau-chuyen-tu-do-cua-cong-trinh-penthouse-ecopark-kts-trong-lee-dezon-podcast-01/" className="cc_video_item format-video-ngang" style={{ width: "462px" }} title="Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01">
                            {" "}
                            <noscript />
                            <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/05/20260618-114045-scaled.jpg" alt="Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01" loading="lazy" />
                            <div className="cc_video_meta">
                              <h4 className="cc_video_title">
                                Câu chuyện tự do của công trình Penthouse Ecopark – KTS Trọng Lee | Dezon Podcast 01
                              </h4>
                              <div className="cc_video_view">
                                {" "}
                                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                                  <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                                </svg>
                                {" "}
                                <span>10</span>
                              </div>
                            </div>
                            {" "}
                          </a>
                        </div>
                        {DS_CC_VIDEO_ROW_4.map((item, i) => <CcVideoSlide2 key={i} {...item} />)}
                      </div>
                    </div>
                  </div>
                </div>
                <div id="partner-pagination-container">
                  <div className="j_paging mt-4">
                    <div className="wp-pagenavi" role="navigation">
                      <span aria-current="page" className="current">1</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/creator/page/2/">2</a>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/creator/page/3/">3</a>
                      {" "}
                      <span className="page larger dots">…</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/creator/page/14/">14</a>
                      {" "}
                      <a className="nextpostslink" href="https://dezon.vn/creator/page/2/">
                        <noscript />
                        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                      </a>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator%2F"} rel="nofollow" data-dz-acctpop-go="">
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
