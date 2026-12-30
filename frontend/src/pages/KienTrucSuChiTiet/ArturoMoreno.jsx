// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /architects/arturo-moreno/ (bản gốc: html/architects/arturo-moreno/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_TR, DS_MUC_LI, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_SLIDER_TRACK_3, DS_SLIDER_TRACK_4, DS_SLIDER_TRACK_5 } from '../../data/arturoMorenoData'
import MucTr from '../../components/ui/MucTr'
import MucLi from '../../components/ui/MucLi'
import SlideItem3 from './components/SlideItem3'
import SlideItem4 from './components/SlideItem4'
import SlideItem5 from './components/SlideItem5'
import SlideItem6 from './components/SlideItem6'
import SlideItem7 from './components/SlideItem7'

export default function ArturoMoreno() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="cover" />
      <div className="profile_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row gx-lg-5">
                <div className="col-lg-3">
                  <div className="profile_sidebar">
                    <figure className="user_avatar">
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/default-image-1.png" className="lazyload img-fluid" alt="" />
                    </figure>
                    <h1 className="fs-24 fw-medium mb-2">Arturo Moreno</h1>
                    <ul className="fw-medium user_info" />
                    <table className="table fs-16 table-borderless">
                      <tbody>
                        {DS_MUC_TR.map((item, i) => <MucTr key={i} {...item} />)}
                      </tbody>
                    </table>
                    <h4 className="fs-16 fw-semibold">ABOUT</h4>
                    <div className="desc fs-16" />
                  </div>
                </div>
                <div className="col-lg-9">
                  <ul className="menu_profile fs-18">
                    <li className="active">
                      <a href="">Dự án (5)</a>
                    </li>
                  </ul>
                  <div className="decox_project" style={{ padding: "0 0 20px 0" }}>
                    <div className="menu_cate">
                      <ul>
                        {DS_MUC_LI.map((item, i) => <MucLi key={i} {...item} />)}
                      </ul>
                    </div>
                  </div>
                  <div className="project_list">
                    <div className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                      <div className="col-lg-6 col-6">
                        <div className="item_post">
                          <figure className="project-slide-wrapper">
                            {" "}
                            <a href="https://dezon.vn/du-an/yunka-restaurant-club/" className="slider-link">
                              <div className="slider-track">
                                {DS_SLIDER_TRACK.map((item, i) => <SlideItem3 key={i} {...item} />)}
                              </div>
                              {" "}
                            </a>
                            <div className="slider-nav">
                              {" "}
                              <span className="nav-arrow prev-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                {" "}
                              </span>
                              {" "}
                              <span className="nav-arrow next-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                {" "}
                              </span>
                            </div>
                            <div className="meta-bottom-left">
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="View icon" />
                                {" 38"}
                              </div>
                            </div>
                            <div className="post_cate d-none d-lg-flex">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-hang/" rel="tag">Nhà Hàng</a>
                            </div>
                          </figure>
                          <div className="post_cate d-none d-lg-flex">
                            {" "}
                            <a href="https://dezon.vn/tp/nha-hang/" rel="tag">Nhà Hàng</a>
                          </div>
                          <div className="meta_info">
                            <div className="row single-line-force">
                              <div className="col">
                                <div className="d-block d-lg-none" style={{ fontSize: "16px", color: "#6f6f6f", marginBottom: "4px", lineHeight: "1.2" }}>
                                  {" "}
                                  <a href="https://dezon.vn/tp/nha-hang/" style={{ color: "#6f6f6f" }}>{" Nhà Hàng "}</a>
                                </div>
                                <h4 className="fs-18 fw-semibold post_title single-line-title">
                                  {" "}
                                  <a href="https://dezon.vn/du-an/yunka-restaurant-club/">Yunka Restaurant-Club</a>
                                </h4>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="item_post">
                          <figure className="project-slide-wrapper">
                            {" "}
                            <a href="https://dezon.vn/du-an/clay-saigon/" className="slider-link">
                              <div className="slider-track">
                                {DS_SLIDER_TRACK_2.map((item, i) => <SlideItem4 key={i} {...item} />)}
                              </div>
                              {" "}
                            </a>
                            <div className="slider-nav">
                              {" "}
                              <span className="nav-arrow prev-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                {" "}
                              </span>
                              {" "}
                              <span className="nav-arrow next-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                {" "}
                              </span>
                            </div>
                            <div className="meta-bottom-left">
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="View icon" />
                                {" 36"}
                              </div>
                            </div>
                            <div className="post_cate d-none d-lg-flex">
                              {" "}
                              <a href="https://dezon.vn/tp/quan-bar/" rel="tag">Quán Bar</a>
                            </div>
                          </figure>
                          <div className="post_cate d-none d-lg-flex">
                            {" "}
                            <a href="https://dezon.vn/tp/quan-bar/" rel="tag">Quán Bar</a>
                          </div>
                          <div className="meta_info">
                            <div className="row single-line-force">
                              <div className="col">
                                <div className="d-block d-lg-none" style={{ fontSize: "16px", color: "#6f6f6f", marginBottom: "4px", lineHeight: "1.2" }}>
                                  {" "}
                                  <a href="https://dezon.vn/tp/quan-bar/" style={{ color: "#6f6f6f" }}>{" Quán Bar "}</a>
                                </div>
                                <h4 className="fs-18 fw-semibold post_title single-line-title">
                                  {" "}
                                  <a href="https://dezon.vn/du-an/clay-saigon/">Clay Saigon</a>
                                </h4>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="item_post">
                          <figure className="project-slide-wrapper">
                            {" "}
                            <a href="https://dezon.vn/du-an/tropical-penthouse/" className="slider-link">
                              <div className="slider-track">
                                {DS_SLIDER_TRACK_3.map((item, i) => <SlideItem5 key={i} {...item} />)}
                              </div>
                              {" "}
                            </a>
                            <div className="slider-nav">
                              {" "}
                              <span className="nav-arrow prev-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                {" "}
                              </span>
                              {" "}
                              <span className="nav-arrow next-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                {" "}
                              </span>
                            </div>
                            <div className="meta-bottom-left">
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="View icon" />
                                {" 93"}
                              </div>
                            </div>
                            <div className="post_cate d-none d-lg-flex">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-o/" rel="tag">Nhà Ở</a>
                              {" "}
                              <a href="https://dezon.vn/tp/penthouse/" rel="tag">Penthouse</a>
                            </div>
                          </figure>
                          <div className="post_cate d-none d-lg-flex">
                            {" "}
                            <a href="https://dezon.vn/tp/nha-o/" rel="tag">Nhà Ở</a>
                            {", "}
                            <a href="https://dezon.vn/tp/penthouse/" rel="tag">Penthouse</a>
                          </div>
                          <div className="meta_info">
                            <div className="row single-line-force">
                              <div className="col">
                                <div className="d-block d-lg-none" style={{ fontSize: "16px", color: "#6f6f6f", marginBottom: "4px", lineHeight: "1.2" }}>
                                  {" "}
                                  <a href="https://dezon.vn/tp/nha-o/" style={{ color: "#6f6f6f" }}>{" Nhà Ở "}</a>
                                </div>
                                <h4 className="fs-18 fw-semibold post_title single-line-title">
                                  {" "}
                                  <a href="https://dezon.vn/du-an/tropical-penthouse/">Tropical Penthouse</a>
                                </h4>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="item_post">
                          <figure className="project-slide-wrapper">
                            {" "}
                            <a href="https://dezon.vn/du-an/tinto-nikkei-cuisine-bar/" className="slider-link">
                              <div className="slider-track">
                                {DS_SLIDER_TRACK_4.map((item, i) => <SlideItem6 key={i} {...item} />)}
                              </div>
                              {" "}
                            </a>
                            <div className="slider-nav">
                              {" "}
                              <span className="nav-arrow prev-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                {" "}
                              </span>
                              {" "}
                              <span className="nav-arrow next-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                {" "}
                              </span>
                            </div>
                            <div className="meta-bottom-left">
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="View icon" />
                                {" 47"}
                              </div>
                            </div>
                            <div className="post_cate d-none d-lg-flex">
                              {" "}
                              <a href="https://dezon.vn/tp/quan-bar/" rel="tag">Quán Bar</a>
                            </div>
                          </figure>
                          <div className="post_cate d-none d-lg-flex">
                            {" "}
                            <a href="https://dezon.vn/tp/quan-bar/" rel="tag">Quán Bar</a>
                          </div>
                          <div className="meta_info">
                            <div className="row single-line-force">
                              <div className="col">
                                <div className="d-block d-lg-none" style={{ fontSize: "16px", color: "#6f6f6f", marginBottom: "4px", lineHeight: "1.2" }}>
                                  {" "}
                                  <a href="https://dezon.vn/tp/quan-bar/" style={{ color: "#6f6f6f" }}>{" Quán Bar "}</a>
                                </div>
                                <h4 className="fs-18 fw-semibold post_title single-line-title">
                                  {" "}
                                  <a href="https://dezon.vn/du-an/tinto-nikkei-cuisine-bar/">{"TINTO Nikkei Cuisine & Bar"}</a>
                                </h4>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 col-6">
                        <div className="item_post">
                          <figure className="project-slide-wrapper">
                            {" "}
                            <a href="https://dezon.vn/du-an/the-brix-restaurant-momentum-living-showroom/" className="slider-link">
                              <div className="slider-track">
                                {DS_SLIDER_TRACK_5.map((item, i) => <SlideItem7 key={i} {...item} />)}
                              </div>
                              {" "}
                            </a>
                            <div className="slider-nav">
                              {" "}
                              <span className="nav-arrow prev-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6" />
                                </svg>
                                {" "}
                              </span>
                              {" "}
                              <span className="nav-arrow next-slide">
                                {" "}
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                {" "}
                              </span>
                            </div>
                            <div className="meta-bottom-left">
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="View icon" />
                                {" 31"}
                              </div>
                            </div>
                            <div className="post_cate d-none d-lg-flex">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-hang/" rel="tag">Nhà Hàng</a>
                              {" "}
                              <a href="https://dezon.vn/tp/phong-trung-bay/" rel="tag">Phòng trưng bày</a>
                            </div>
                          </figure>
                          <div className="post_cate d-none d-lg-flex">
                            {" "}
                            <a href="https://dezon.vn/tp/nha-hang/" rel="tag">Nhà Hàng</a>
                            {", "}
                            <a href="https://dezon.vn/tp/phong-trung-bay/" rel="tag">Phòng trưng bày</a>
                          </div>
                          <div className="meta_info">
                            <div className="row single-line-force">
                              <div className="col">
                                <div className="d-block d-lg-none" style={{ fontSize: "16px", color: "#6f6f6f", marginBottom: "4px", lineHeight: "1.2" }}>
                                  {" "}
                                  <a href="https://dezon.vn/tp/nha-hang/" style={{ color: "#6f6f6f" }}>{" Nhà Hàng "}</a>
                                </div>
                                <h4 className="fs-18 fw-semibold post_title single-line-title">
                                  {" "}
                                  <a href="https://dezon.vn/du-an/the-brix-restaurant-momentum-living-showroom/">
                                    {"The Brix Restaurant & Momentum Living Showroom"}
                                  </a>
                                </h4>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Farchitects%2Farturo-moreno%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Farchitects%2Farturo-moreno%2F"} rel="nofollow" data-dz-acctpop-go="">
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
