// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /tp/benh-vien/ (bản gốc: html/tp/benh-vien/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SPLIDE_LIST } from '../../data/tpBenhVienData'
import SplideSlide2 from '../../components/ui/SplideSlide2'

export default function TpBenhVien() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style id="dz-mobile-3tier">{"/* Mobile: gom 3 cấp lọc (loại / loại con / phòng) thành 1 dòng cuộn ngang gọn */\n@media (max-width:991px){\n  .slideCate{ padding:14px 0 4px; }\n  .slideCate .featured_cate .item a{ padding:5px 12px; font-size:12px; }\n  .decox_project .menu_cate ul{ flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:none; -ms-overflow-style:none; padding:6px 0; gap:6px; }\n  .decox_project .menu_cate ul::-webkit-scrollbar{ display:none; }\n  .decox_project .menu_cate ul li{ flex:0 0 auto; }\n  .decox_project .menu_cate ul li a{ padding:5px 12px; font-size:13px; white-space:nowrap; }\n  .cat-room-filter{ margin:0 0 8px; }\n  .cat-room-filter .crf-scroll{ gap:6px; }\n  .cat-room-filter .crf-tab{ padding:5px 12px; font-size:13px; }\n  .decox_project .list_project{ padding-top:14px; }\n}"}</style>
      <div className="container">
        <h1 className="fs-36 fw-semibold mb-2 mt-4 dz-title-visually-hidden">Mẫu thiết kế Bệnh viện đẹp</h1>
      </div>
      <div className="slideCate">
        <div className="splide featured_cate">
          <div className="splide__track">
            <ul className="splide__list">
              {DS_SPLIDE_LIST.map((item, i) => <SplideSlide2 key={i} {...item} />)}
            </ul>
          </div>
          <div className="splide__arrows">
            {" "}
            <button className="splide__arrow splide__arrow--prev">
              {" "}
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Previous" />
              {" "}
            </button>
            {" "}
            <button className="splide__arrow splide__arrow--next">
              {" "}
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Next" />
              {" "}
            </button>
          </div>
        </div>
      </div>
      <div className="decox_project">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="menu_cate">
                <ul />
              </div>
              <div className="cat-room-filter" data-cat="benh-vien" data-ajaxurl="https://dezon.vn/wp-admin/admin-ajax.php" data-nonce="1bb9942008" data-room-nonce="ff4b46f357" data-base-url="/">
                <div className="crf-scroll">
                  {" "}
                  <button type="button" className="crf-tab active" data-room="">Tất cả phòng</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khu-an-uong">Khu ăn uống</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="sanh-chinh">Sảnh chính</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khu-trung-bay">Khu trưng bày</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khong-gian-thuong-mai">Không gian thương mại</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="ngoai-that">Ngoại thất</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="canh-quan">Cảnh quan</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khong-gian-khac">Không gian khác</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khu-lam-viec">Khu làm việc</button>
                </div>
              </div>
              <style>{".cat-room-filter{ margin:0 0 24px; }\n    .cat-room-filter .crf-scroll{ display:flex; flex-wrap:nowrap; gap:8px; overflow-x:auto; scrollbar-width:none; padding-bottom:4px; }\n    .cat-room-filter .crf-scroll::-webkit-scrollbar{ display:none; }\n    .cat-room-filter .crf-tab{ flex:0 0 auto; padding:7px 16px; border:1px solid #e5e5e5; border-radius:999px; background:#fff; font-size:14px; color:#404040; cursor:pointer; white-space:nowrap; transition:all .15s ease; }\n    .cat-room-filter .crf-tab:hover{ border-color:#1a1a1a; color:#1a1a1a; }\n    .cat-room-filter .crf-tab.active{ background:#1a1a1a; color:#fff; border-color:#1a1a1a; }\n    .cat-room-filter.is-loading{ opacity:.6; pointer-events:none; }"}</style>
              <form className="dz-listing-search" method="get" action="/du-an/" role="search">
                {" "}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                {" "}
                <input type="search" name="s" placeholder="Tìm kiếm dự án, phong cách, khu vực..." defaultValue="" />
                {" "}
                <input type="hidden" name="project_category" value="benh-vien" />
              </form>
              <div className="list_project">
                <div id="project-list-container" className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-03-1024x657.png" data-fav-title="Bệnh Viện Hồng Ngọc – Phúc Trường Minh" data-fav-url="https://dezon.vn/du-an/benh-vien-hong-ngoc-phuc-truong-minh/" data-fav-thumb="/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-03-1024x657.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/mpnpartners/" className="post_studio">By MPN+Partners</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/benh-vien-hong-ngoc-phuc-truong-minh/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-26-720x522.png" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="Bệnh Viện Hồng Ngọc – Phúc Trường Minh" />
                            </div>
                            <div className="slide-item ">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/05/kienviet-giai-thuong-kien-truc-quoc-gia-benh-vien-da-khoa-hong-ngoc-phuc-truong-minh-28-1748919834-720x492.jpg" className="lazyload img-fluid" alt="" />
                            </div>
                            <div className="slide-item ">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-27-720x523.png" className="lazyload img-fluid" alt="" />
                            </div>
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
                        <div className="meta-bottom-left" />
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/du-an/benh-vien-hong-ngoc-phuc-truong-minh/">
                            Bệnh Viện Hồng Ngọc – Phúc Trường Minh
                          </a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/benh-vien-hong-ngoc-phuc-truong-minh/">
                                Bệnh Viện Hồng Ngọc – Phúc Trường Minh
                              </a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="load_more_project fs-18 text-center mt-lg-5 mt-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="decox_project">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="cat-top-studio" id="cong-ty">
                <h2 className="rsf-title">Top công ty thiết kế thi công Bệnh viện uy tín</h2>
                <p className="rsf-sub">Những đơn vị có nhiều công trình bệnh viện thực tế nhất trên Dezon.</p>
                <div className="cts-grid">
                  {" "}
                  <a className="cts-card" href="https://dezon.vn/studio/mpnpartners/" title="MPN+Partners">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" data-fav-title="MPN+Partners" data-fav-url="https://dezon.vn/studio/mpnpartners/" data-fav-thumb="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <span className="cts-rank">#1</span>
                    {" "}
                    <span className="lazyload cts-thumb" data-bg="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" style={{
                      backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                    }} />
                    {" "}
                    <span className="cts-name">MPN+Partners</span>
                    {" "}
                    <span className="cts-meta">1 công trình bệnh viện</span>
                    {" "}
                  </a>
                  {" "}
                  <a className="cts-card" href="https://dezon.vn/studio/ndc/" title="NDC">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" data-fav-title="NDC" data-fav-url="https://dezon.vn/studio/ndc/" data-fav-thumb="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <span className="cts-rank">#2</span>
                    {" "}
                    <span className="lazyload cts-thumb" data-bg="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" style={{
                      backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                    }} />
                    {" "}
                    <span className="cts-name">NDC</span>
                    {" "}
                    <span className="cts-meta">1 công trình bệnh viện</span>
                    {" "}
                  </a>
                </div>
                <div className="cts-all">
                  <a href="/cong-ty-thiet-ke-thi-cong/benh-vien/">Xem tất cả 2 công ty thiết kế thi công bệnh viện →</a>
                </div>
              </div>
              <style>{".cat-top-studio{ margin-top:56px; padding-top:44px; border-top:1px solid #ececec; }\n    .cat-top-studio .rsf-title{ font-size:26px; font-weight:600; color:#1a1a1a; margin:0 0 6px; }\n    .cat-top-studio .rsf-sub{ color:#888; font-size:15px; margin-bottom:22px; }\n    .cts-grid{ display:grid; grid-template-columns:repeat(5,1fr); gap:16px; }\n    .cts-card{ display:flex; flex-direction:column; align-items:center; text-align:center; text-decoration:none; padding:18px 12px; border:1px solid #ececec; border-radius:14px; background:#fff; transition:box-shadow .2s, transform .2s; position:relative; }\n    .cts-card:hover{ box-shadow:0 8px 26px rgba(0,0,0,.10); transform:translateY(-3px); }\n    .cts-rank{ position:absolute; top:10px; left:12px; font-size:12px; font-weight:700; color:#bbb; }\n    .cts-thumb{ width:74px; height:74px; border-radius:50%; background:#f3f3f3 center/cover no-repeat; display:flex; align-items:center; justify-content:center; font-size:26px; font-weight:600; color:#999; margin-bottom:12px; }\n    .cts-name{ font-size:15px; font-weight:600; color:#1a1a1a; line-height:1.3; }\n    .cts-meta{ font-size:12.5px; color:#999; margin-top:4px; }\n    @media(max-width:900px){ .cts-grid{ grid-template-columns:repeat(3,1fr); } }\n    @media(max-width:560px){ .cts-grid{ grid-template-columns:repeat(2,1fr); } }\n    .cts-all{ text-align:center; margin-top:24px; }\n    .cts-all a{ display:inline-block; padding:11px 24px; border:1px solid #1a1a1a; border-radius:999px; color:#1a1a1a; font-weight:600; font-size:15px; text-decoration:none; transition:all .15s; }\n    .cts-all a:hover{ background:#1a1a1a; color:#fff; }"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftp%2Fbenh-vien%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftp%2Fbenh-vien%2F"} rel="nofollow" data-dz-acctpop-go="">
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
