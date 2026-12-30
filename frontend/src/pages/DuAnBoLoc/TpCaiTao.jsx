// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /tp/cai-tao/ (bản gốc: html/tp/cai-tao/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SPLIDE_LIST, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_PROJECT_LIST_CONTAINER, DS_SLIDER_TRACK_3, DS_SLIDER_TRACK_4, DS_CTS_GRID, DS_RSF_TABS, DS_ROOM_SHOP_FURN, DS_CAT_FAQ_LIST } from '../../data/tpCaiTaoData'
import SplideSlide2 from '../../components/ui/SplideSlide2'
import SlideItem from '../../components/ui/SlideItem'
import ItemPost4 from './components/ItemPost4'
import SlideItem2 from '../../components/ui/SlideItem2'
import CtsCard from './components/CtsCard'
import RsfTab from './components/RsfTab'
import RsfPanel from './components/RsfPanel'
import CatFaqItem from './components/CatFaqItem'

export default function TpCaiTao() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style id="dz-mobile-3tier">{"/* Mobile: gom 3 cấp lọc (loại / loại con / phòng) thành 1 dòng cuộn ngang gọn */\n@media (max-width:991px){\n  .slideCate{ padding:14px 0 4px; }\n  .slideCate .featured_cate .item a{ padding:5px 12px; font-size:12px; }\n  .decox_project .menu_cate ul{ flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:none; -ms-overflow-style:none; padding:6px 0; gap:6px; }\n  .decox_project .menu_cate ul::-webkit-scrollbar{ display:none; }\n  .decox_project .menu_cate ul li{ flex:0 0 auto; }\n  .decox_project .menu_cate ul li a{ padding:5px 12px; font-size:13px; white-space:nowrap; }\n  .cat-room-filter{ margin:0 0 8px; }\n  .cat-room-filter .crf-scroll{ gap:6px; }\n  .cat-room-filter .crf-tab{ padding:5px 12px; font-size:13px; }\n  .decox_project .list_project{ padding-top:14px; }\n}"}</style>
      <div className="container">
        <h1 className="fs-36 fw-semibold mb-2 mt-4 dz-title-visually-hidden">Mẫu thiết kế Cải Tạo đẹp</h1>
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
              <div className="cat-room-filter" data-cat="cai-tao" data-ajaxurl="https://dezon.vn/wp-admin/admin-ajax.php" data-nonce="1bb9942008" data-room-nonce="ff4b46f357" data-base-url="/">
                <div className="crf-scroll">
                  {" "}
                  <button type="button" className="crf-tab active" data-room="">Tất cả phòng</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="phong-khach">Phòng khách</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="phong-ngu">Phòng ngủ</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="phong-bep">Phòng bếp</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khu-an-uong">Khu ăn uống</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="phong-tam">Phòng tắm</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="phong-lam-viec">Phòng làm việc</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="quay-bar">Quầy bar</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="reception">Reception</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="sanh-chinh">Sảnh chính</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="ban-cong">Ban công</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="mat-tien">Mặt tiền</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="ngoai-that">Ngoại thất</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="kien-truc-tong-the">Kiến trúc tổng thể</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="san-vuon">Sân vườn</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="canh-quan">Cảnh quan</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khong-gian-chung">Không gian chung</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khong-gian-khac">Không gian khác</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="layout">Layout</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khong-gian-thuong-mai">Không gian thương mại</button>
                  {" "}
                  <button type="button" className="crf-tab" data-room="khu-trung-bay">Khu trưng bày</button>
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
                <input type="hidden" name="project_category" value="cai-tao" />
              </form>
              <div className="list_project">
                <div id="project-list-container" className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/11/dom-ino-banner-2-1024x683.jpg" data-fav-title="Dom-Ino Hub" data-fav-url="https://dezon.vn/du-an/dom-ino-hub/" data-fav-thumb="/wp-content/uploads/2025/11/dom-ino-banner-2-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/atelier-tho-a/" className="post_studio">By atelier tho.A</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/dom-ino-hub/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2025/11/dom-ino-5-457x720.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="Dom-Ino Hub" />
                            </div>
                            <div className="slide-item ">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/dom-ino-15-720x480.jpg" className="lazyload img-fluid" alt="" />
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
                        <div className="meta-bottom-left">
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="Lượt xem" />
                            {" 106"}
                          </div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/du-an/dom-ino-hub/">Dom-Ino Hub</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/dom-ino-hub/">Dom-Ino Hub</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/02/Ekta30-scaled-1-1024x685.jpg" data-fav-title="Ekta House" data-fav-url="https://dezon.vn/du-an/ekta-house/" data-fav-thumb="/wp-content/uploads/2026/02/Ekta30-scaled-1-1024x685.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/pau-architects/" className="post_studio">By PAU Architects</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/ekta-house/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/02/Ekta30-scaled-1-720x482.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Ekta House" />
                            </div>
                          </div>
                          {" "}
                        </a>
                        <div className="meta-bottom-left" />
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/du-an/ekta-house/">Ekta House</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/ekta-house/">Ekta House</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/01/481953449_673936058628375_158851732535695221_n-1024x683.jpg" data-fav-title="Quin Hill Camp" data-fav-url="https://dezon.vn/du-an/quin-hill-camp/" data-fav-thumb="/wp-content/uploads/2026/01/481953449_673936058628375_158851732535695221_n-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/idee-artchitects/" className="post_studio">By IDEE ARTCHITECTS</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/quin-hill-camp/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/01/481953449_673936058628375_158851732535695221_n-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Quin Hill Camp" />
                            </div>
                            {DS_SLIDER_TRACK.map((item, i) => <SlideItem key={i} {...item} />)}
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
                          <div className="post_ask_ai">Ask AI</div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/du-an/quin-hill-camp/">Quin Hill Camp</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/quin-hill-camp/">Quin Hill Camp</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/12/HT-Apartmentbanner-1-1024x683.jpg" data-fav-title="HT Apartment" data-fav-url="https://dezon.vn/du-an/ht-apartment/" data-fav-thumb="/wp-content/uploads/2025/12/HT-Apartmentbanner-1-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/landmark-architecture/" className="post_studio">
                          By Landmark Architecture
                        </a>
                        {" "}
                        <a href="https://dezon.vn/du-an/ht-apartment/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2025/12/HT-Apartmentbanner-1-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="HT Apartment" />
                            </div>
                            {DS_SLIDER_TRACK_2.map((item, i) => <SlideItem key={i} {...item} />)}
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
                          <a href="https://dezon.vn/du-an/ht-apartment/">HT Apartment</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/ht-apartment/">HT Apartment</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {DS_PROJECT_LIST_CONTAINER.map((item, i) => <ItemPost4 key={i} {...item} />)}
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/image-1075-768x1024.png" data-fav-title="Toàn nhà Sun city" data-fav-url="https://dezon.vn/du-an/toan-nha-sun-city/" data-fav-thumb="/wp-content/uploads/2026/07/image-1075-768x1024.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/du-an/toan-nha-sun-city/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/image-1075-540x720.png" className="lazyload img-fluid" alt="Toàn nhà Sun city" />
                            </div>
                          </div>
                          {" "}
                        </a>
                        <div className="meta-bottom-left" />
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/du-an/toan-nha-sun-city/">Toàn nhà Sun city</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/toan-nha-sun-city/">Toàn nhà Sun city</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/image-134-1024x683.png" data-fav-title="Vista Apartment Renovation" data-fav-url="https://dezon.vn/du-an/vista-apartment-renovation/" data-fav-thumb="/wp-content/uploads/2026/07/image-134-1024x683.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/du-an/vista-apartment-renovation/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_3.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                          <a href="https://dezon.vn/du-an/vista-apartment-renovation/">Vista Apartment Renovation</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/vista-apartment-renovation/">Vista Apartment Renovation</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/image-196-1024x682.png" data-fav-title="Pieces House" data-fav-url="https://dezon.vn/du-an/pieces-house/" data-fav-thumb="/wp-content/uploads/2026/07/image-196-1024x682.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/atelier-tas/" className="post_studio">By Atelier TAs</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/pieces-house/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_4.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                          <a href="https://dezon.vn/du-an/pieces-house/">Pieces House</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/pieces-house/">Pieces House</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/dz-apply/54490/DSC04288-1024x683.jpg" data-fav-title="INSIZE Flagship Store" data-fav-url="https://dezon.vn/du-an/insize-flagship-store/" data-fav-thumb="/wp-content/uploads/dz-apply/54490/DSC04288-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/28creative/" className="post_studio">By 28'Creative</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/insize-flagship-store/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/dz-apply/54490/DSC04288-720x480.jpg" className="lazyload img-fluid" alt="INSIZE Flagship Store" />
                            </div>
                            <div className="slide-item ">
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/dz-apply/54490/28Creative4119-720x480.jpg" className="lazyload img-fluid" alt="" />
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
                          <a href="https://dezon.vn/du-an/insize-flagship-store/">INSIZE Flagship Store</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/insize-flagship-store/">INSIZE Flagship Store</a>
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
                <h2 className="rsf-title">Top công ty thiết kế thi công Cải Tạo uy tín</h2>
                <p className="rsf-sub">Những đơn vị có nhiều công trình cải tạo thực tế nhất trên Dezon.</p>
                <div className="cts-grid">
                  {" "}
                  {DS_CTS_GRID.map((item, i) => [i > 0 && ' ', <CtsCard key={i} {...item} />])}
                </div>
                <div className="cts-all">
                  <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/cai-tao/">
                    Xem tất cả 11 công ty thiết kế thi công cải tạo →
                  </a>
                </div>
              </div>
              <style>{".cat-top-studio{ margin-top:56px; padding-top:44px; border-top:1px solid #ececec; }\n    .cat-top-studio .rsf-title{ font-size:26px; font-weight:600; color:#1a1a1a; margin:0 0 6px; }\n    .cat-top-studio .rsf-sub{ color:#888; font-size:15px; margin-bottom:22px; }\n    .cts-grid{ display:grid; grid-template-columns:repeat(5,1fr); gap:16px; }\n    .cts-card{ display:flex; flex-direction:column; align-items:center; text-align:center; text-decoration:none; padding:18px 12px; border:1px solid #ececec; border-radius:14px; background:#fff; transition:box-shadow .2s, transform .2s; position:relative; }\n    .cts-card:hover{ box-shadow:0 8px 26px rgba(0,0,0,.10); transform:translateY(-3px); }\n    .cts-rank{ position:absolute; top:10px; left:12px; font-size:12px; font-weight:700; color:#bbb; }\n    .cts-thumb{ width:74px; height:74px; border-radius:50%; background:#f3f3f3 center/cover no-repeat; display:flex; align-items:center; justify-content:center; font-size:26px; font-weight:600; color:#999; margin-bottom:12px; }\n    .cts-name{ font-size:15px; font-weight:600; color:#1a1a1a; line-height:1.3; }\n    .cts-meta{ font-size:12.5px; color:#999; margin-top:4px; }\n    @media(max-width:900px){ .cts-grid{ grid-template-columns:repeat(3,1fr); } }\n    @media(max-width:560px){ .cts-grid{ grid-template-columns:repeat(2,1fr); } }\n    .cts-all{ text-align:center; margin-top:24px; }\n    .cts-all a{ display:inline-block; padding:11px 24px; border:1px solid #1a1a1a; border-radius:999px; color:#1a1a1a; font-weight:600; font-size:15px; text-decoration:none; transition:all .15s; }\n    .cts-all a:hover{ background:#1a1a1a; color:#fff; }"}</style>
              <style>{".cat-shop-furn{ margin-top:56px; padding-top:44px; border-top:1px solid #ececec; }\n    .cat-shop-furn .rsf-title{ font-size:26px; font-weight:600; color:#1a1a1a; margin:0 0 6px; }\n    .cat-shop-furn .rsf-sub{ color:#888; font-size:15px; margin-bottom:22px; }\n    .cat-shop-furn .rsf-sub a{ color:#1a1a1a; text-decoration:underline; }\n    .cat-shop-furn .rsf-tabs{ display:flex; gap:8px; overflow-x:auto; padding-bottom:12px; margin-bottom:18px; scrollbar-width:none; }\n    .cat-shop-furn .rsf-tabs::-webkit-scrollbar{ display:none; }\n    .cat-shop-furn .rsf-tab{ flex:0 0 auto; background:#f3f3f3; border:1px solid transparent; border-radius:999px; padding:8px 16px; font-size:14px; font-weight:500; color:#555; cursor:pointer; white-space:nowrap; transition:all .15s; }\n    .cat-shop-furn .rsf-tab:hover{ color:#1a1a1a; }\n    .cat-shop-furn .rsf-tab.active{ background:#1a1a1a; color:#fff; }\n    .cat-shop-furn .rsf-cnt{ opacity:.55; font-size:12px; margin-left:5px; }\n    .cat-shop-furn .rsf-panel{ display:none; }\n    .cat-shop-furn .rsf-panel.active{ display:block; }\n    .cat-shop-furn .rsf-grid{ display:grid; grid-template-columns:repeat(6, 1fr); gap:16px; }\n    .cat-shop-furn .rsf-prod{ text-decoration:none; color:#1a1a1a; }\n    .cat-shop-furn .rsf-prod figure{ aspect-ratio:4/3; background:#fff; border:1px solid #f0f0f0; border-radius:10px; overflow:hidden; margin:0 0 8px; display:flex; align-items:center; justify-content:center; }\n    .cat-shop-furn .rsf-prod figure img{ width:100%; height:100%; object-fit:contain; padding:8px; transition:transform .4s; }\n    .cat-shop-furn .rsf-prod:hover figure img{ transform:scale(1.05); }\n    .cat-shop-furn .rsf-name{ font-size:13px; line-height:1.35; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }\n    .cat-shop-furn .rsf-more{ text-align:right; margin-top:16px; }\n    .cat-shop-furn .rsf-more a{ color:#C8A45C; font-weight:600; font-size:14px; text-decoration:none; }\n    @media(max-width:1199px){ .cat-shop-furn .rsf-grid{ grid-template-columns:repeat(4, 1fr); } }\n    @media(max-width:767px){ .cat-shop-furn .rsf-grid{ grid-template-columns:repeat(2, 1fr); } }"}</style>
              <section className="room-shop-furn cat-shop-furn">
                <h2 className="rsf-title">{"Đồ nội thất & vật liệu cho cải tạo"}</h2>
                <p className="rsf-sub">
                  {"Gợi ý sản phẩm chính hãng từ "}
                  <a href="https://shop.dezon.vn/" target="_blank" rel="noopener">Dezon Shop</a>
                  {" — chọn danh mục để xem mẫu."}
                </p>
                <div className="rsf-tabs">
                  {" "}
                  {DS_RSF_TABS.map((item, i) => [i > 0 && ' ', <RsfTab key={i} {...item} />])}
                </div>
                {DS_ROOM_SHOP_FURN.map((item, i) => <RsfPanel key={i} {...item} />)}
              </section>
              <style>{".cat-seo-block{ max-width:980px; margin-top:56px; padding-top:44px; border-top:1px solid #ececec; }\n    .cat-seo-intro{ font-size:17px; line-height:1.75; color:#404040; }\n    .cat-seo-intro p{ margin-bottom:14px; }\n    .cat-seo-intro strong{ color:#1a1a1a; font-weight:600; }\n    .cat-seo-faq{ margin-top:40px; padding-top:32px; border-top:1px solid #ececec; }\n    .cat-seo-faq h2{ font-size:32px; font-weight:500; margin:0 0 24px; }\n    .cat-faq-item{ border-bottom:1px solid #ececec; }\n    .cat-faq-item summary{ list-style:none; cursor:pointer; padding:18px 40px 18px 0; font-size:17px; font-weight:500; color:#1a1a1a; position:relative; }\n    .cat-faq-item summary::-webkit-details-marker{ display:none; }\n    .cat-faq-item summary::after{ content:\"+\"; position:absolute; right:4px; top:15px; font-size:24px; color:#999; font-weight:300; line-height:1; }\n    .cat-faq-item[open] summary::after{ content:\"\\2212\"; }\n    .cat-faq-answer{ padding:0 40px 18px 0; color:#555; line-height:1.7; font-size:15.5px; }"}</style>
              <div className="cat-seo-block">
                <div className="cat-seo-intro">
                  <p>
                    <strong>Thiết kế nội thất Cải Tạo</strong>
                    {" là một trong những giải pháp tối ưu cho không gian sống và làm việc, giúp biến những công trình cũ kỹ trở nên hiện đại và tiện nghi hơn. Đặc điểm của loại hình thiết kế này thường chú trọng đến công năng sử dụng, tổ chức ánh sáng tự nhiên, lựa chọn vật liệu phù hợp và bố cục hài hòa, nhằm tạo ra một không gian sống thoải mái và ấn tượng."}
                  </p>
                  <p>
                    Thư viện mẫu Cải Tạo đẹp trên Dezon là nơi bạn có thể tìm thấy những ý tưởng thiết kế phong phú, được tổng hợp từ các dự án thực tế. Với đa dạng phong cách như hiện đại, tối giản, tân cổ điển, mỗi mẫu thiết kế đều mang đến cho bạn nguồn cảm hứng mới mẻ để cải tạo không gian sống của mình.
                  </p>
                </div>
                <section className="cat-seo-faq">
                  <h2>Câu hỏi thường gặp</h2>
                  <div className="cat-faq-list">
                    <details className="cat-faq-item" open>
                      <summary>Chi phí cho thiết kế nội thất cải tạo là bao nhiêu?</summary>
                      <div className="cat-faq-answer">
                        Chi phí thiết kế nội thất cải tạo phụ thuộc vào nhiều yếu tố như diện tích, phong cách và vật liệu sử dụng. Thông thường, chi phí này có thể dao động từ 500.000 VNĐ/m2 trở lên.
                      </div>
                    </details>
                    {DS_CAT_FAQ_LIST.map((item, i) => <CatFaqItem key={i} {...item} />)}
                  </div>
                </section>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftp%2Fcai-tao%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftp%2Fcai-tao%2F"} rel="nofollow" data-dz-acctpop-go="">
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
