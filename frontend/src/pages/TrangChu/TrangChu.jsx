// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang / (bản gốc: html/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SPLIDE_LIST, DS_MUC_LI, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_SLIDER_TRACK_3, DS_SLIDER_TRACK_4, DS_PROJECT_LIST_CONTAINER, DS_SLIDER_TRACK_5, DS_PROJECT_LIST_CONTAINER_2, DS_SLIDER_TRACK_6, DS_SLIDER_TRACK_7, DS_SLIDER_TRACK_8, DS_SLIDER_TRACK_9, DS_SLIDER_TRACK_10, DS_FORMAT_HORIZONTAL, DS_SECOND_HIGHLIGHT, DS_SLIDER_EXPLORE, DS_DZ_HMC_CHIP, DS_DZ_HMC_GRID, DS_DZ_HMC_CHIP_2, DS_DZ_HMC_CHIP_3, DS_DZ_HMC_GRID_2, DS_DZ_HMC_CHIP_4, DS_DZ_HMC_GRID_3, DS_DZ_HMC_CHIP_5, DS_DZ_HMC_GRID_4, DS_DZ_GEO_FAQ_LIST } from '../../data/trangChuData'
import SplideSlide from './components/SplideSlide'
import MucLi from '../../components/ui/MucLi'
import SlideItem from '../../components/ui/SlideItem'
import ItemPost from '../../components/ui/ItemPost'
import SlideItem2 from '../../components/ui/SlideItem2'
import ItemPost2 from '../../components/ui/ItemPost2'
import FormatHorizontal from './components/FormatHorizontal'
import SecondHighlight from '../../components/ui/SecondHighlight'
import MucDiv from './components/MucDiv'
import DzHmcChip from './components/DzHmcChip'
import DzHmcCard from './components/DzHmcCard'
import DzGeoFaqItem from './components/DzGeoFaqItem'

export default function TrangChu() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{"/* Tieu diem: giam chieu cao hero (~1/3 so voi cu), mobile van on */\n.decox_news .post_featured figure { padding-bottom: 0 !important; height: clamp(190px, 22vw, 300px) !important; }\n.decox_news .post_featured .meta_info { margin-top: -56px !important; }\n@media (max-width: 575.98px){ .decox_news .post_featured figure { height: 180px !important; } }"}</style>
      <h1 className="dz-sr-h1" style={{
        position: "absolute",
        width: "1px",
        height: "1px",
        overflow: "hidden",
        clip: "rect(0 0 0 0)",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
      }}>
        {"Dezon — Thư viện dữ liệu thiết kế kiến trúc & nội thất: công trình, studio & vật liệu thực tế"}
      </h1>
      <div className="slideCate">
        <div className="splide featured_cate">
          <div className="splide__track">
            <ul className="splide__list">
              {DS_SPLIDE_LIST.map((item, i) => <SplideSlide key={i} {...item} />)}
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
                <ul>
                  {DS_MUC_LI.map((item, i) => <MucLi key={i} {...item} />)}
                </ul>
              </div>
              <form className="dz-listing-search" method="get" action="/tim-kiem/" role="search">
                {" "}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                {" "}
                <input type="search" name="q" placeholder="Tìm dự án, studio, kiến trúc sư, nhà cung cấp, sản phẩm..." defaultValue="" aria-label="Tìm kiếm trên Dezon" />
              </form>
              <div className="list_project">
                <div id="project-list-container" className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-1024x683.jpg" data-fav-title="SCAD LUXE Savannah" data-fav-url="/du-an/scad-luxe-savannah/" data-fav-thumb="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="/studio/studio-tho/" className="post_studio">By STUDIO THO</a>
                        {" "}
                        <a href="/du-an/scad-luxe-savannah/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="SCAD LUXE Savannah" />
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
                        <div className="meta-bottom-left" />
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/truong-dai-hoc/">Trường Đại Học</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/truong-dai-hoc/">{" Trường Đại Học "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="/du-an/scad-luxe-savannah/">SCAD LUXE Savannah</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-1024x683.jpg" data-fav-title="Appellation Healdsburg Resort" data-fav-url="/du-an/appellation-healdsburg-resort/" data-fav-thumb="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="/studio/edg-design/" className="post_studio">By EDG Design</a>
                        {" "}
                        <a href="/du-an/appellation-healdsburg-resort/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Appellation Healdsburg Resort" />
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
                          <a href="https://dezon.vn/tp/khach-san/">Khách Sạn</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/khach-san/">{" Khách Sạn "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="/du-an/appellation-healdsburg-resort/">Appellation Healdsburg Resort</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/10/12-4-1024x576.jpg" data-fav-title="Nhà hàng Nước" data-fav-url="https://dezon.vn/du-an/nha-hang-nuoc/" data-fav-thumb="/wp-content/uploads/2026/10/12-4-1024x576.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/atelier-tho-a/" className="post_studio">By atelier tho.A</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/nha-hang-nuoc/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/10/12-4-720x405.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Nhà hàng Nước" />
                            </div>
                            {DS_SLIDER_TRACK_3.map((item, i) => <SlideItem key={i} {...item} />)}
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
                            {" 450"}
                          </div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/nha-hang/">Nhà Hàng</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-hang/">{" Nhà Hàng "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/nha-hang-nuoc/">Nhà hàng Nước</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/03/Heritage-Villa4banner1-1024x673.jpg" data-fav-title="Heritage Villa" data-fav-url="https://dezon.vn/du-an/heritage-villa/" data-fav-thumb="/wp-content/uploads/2026/03/Heritage-Villa4banner1-1024x673.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/indust/" className="post_studio">By Indust Interior</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/heritage-villa/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/03/865970436_122146250223221550_280792763018685727_n_3-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Heritage Villa" />
                            </div>
                            {DS_SLIDER_TRACK_4.map((item, i) => <SlideItem key={i} {...item} />)}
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
                            {" 198"}
                          </div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/biet-thu/">Biệt Thự</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/biet-thu/">{" Biệt Thự "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/heritage-villa/">Heritage Villa</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {DS_PROJECT_LIST_CONTAINER.map((item, i) => <ItemPost key={i} {...item} />)}
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/12/28-1-1-1024x683.jpg" data-fav-title="Crystal Galleria" data-fav-url="https://dezon.vn/du-an/crystal-galleria/" data-fav-thumb="/wp-content/uploads/2025/12/28-1-1-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/decox/" className="post_studio">By Decox</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/crystal-galleria/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_5.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                            {" 1.3k"}
                          </div>
                          <div className="post_ask_ai">Ask AI</div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/nha-o/">Nhà Ở</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-o/">{" Nhà Ở "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/crystal-galleria/">Crystal Galleria</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {DS_PROJECT_LIST_CONTAINER_2.map((item, i) => <ItemPost2 key={i} {...item} />)}
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/12/Alone-House39banner-1-1024x683.jpg" data-fav-title="Alone House" data-fav-url="https://dezon.vn/du-an/alone-house/" data-fav-thumb="/wp-content/uploads/2025/12/Alone-House39banner-1-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/story-architecture/" className="post_studio">By Story Architecture</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/alone-house/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_6.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                            {" 732"}
                          </div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/nha-pho/">Nhà Phố</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-pho/">{" Nhà Phố "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/alone-house/">Alone House</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/image-44-1024x726.png" data-fav-title="Vinhome Grandpark – The Origami" data-fav-url="https://dezon.vn/du-an/vinhome-grandpark-the-origami/" data-fav-thumb="/wp-content/uploads/2026/07/image-44-1024x726.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/du-an/vinhome-grandpark-the-origami/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_7.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                          <a href="https://dezon.vn/tp/can-ho/">Căn Hộ</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/can-ho/">{" Căn Hộ "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/vinhome-grandpark-the-origami/">Vinhome Grandpark – The Origami</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/image-74-1024x768.png" data-fav-title="Nhà mẫu Monrei Saigon" data-fav-url="https://dezon.vn/du-an/nha-mau-mitsubishi-thuan-an/" data-fav-thumb="/wp-content/uploads/2026/07/image-74-1024x768.png" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/decox/" className="post_studio">By Decox</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/nha-mau-mitsubishi-thuan-an/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_8.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                          <a href="https://dezon.vn/tp/can-ho/">Căn Hộ</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/can-ho/">{" Căn Hộ "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/nha-mau-mitsubishi-thuan-an/">Nhà mẫu Monrei Saigon</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/12/R2_DSC00166-3K-1024x683.jpg" data-fav-title={"H&H Townhouse Thạnh Mỹ Lợi"} data-fav-url="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/" data-fav-thumb="/wp-content/uploads/2025/12/R2_DSC00166-3K-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/decox/" className="post_studio">By Decox</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_9.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                            {" 565"}
                          </div>
                          <div className="post_ask_ai">Ask AI</div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/nha-pho/">Nhà Phố</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/nha-pho/">{" Nhà Phố "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/">{"H&H Townhouse Thạnh Mỹ Lợi"}</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/06/Chic-Vid-House-10-1024x683.jpg" data-fav-title="Chic Vid House" data-fav-url="https://dezon.vn/du-an/chic-vid-house/" data-fav-thumb="/wp-content/uploads/2026/06/Chic-Vid-House-10-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/std-design-consultant/" className="post_studio">
                          By STD Design Consultant
                        </a>
                        {" "}
                        <a href="https://dezon.vn/du-an/chic-vid-house/" className="slider-link">
                          <div className="slider-track">
                            {DS_SLIDER_TRACK_10.map((item, i) => <SlideItem2 key={i} {...item} />)}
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
                          <a href="https://dezon.vn/tp/biet-thu/">Biệt Thự</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/biet-thu/">{" Biệt Thự "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/chic-vid-house/">Chic Vid House</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="load_more_project fs-18 text-center mt-lg-5 mt-4">
                {" "}
                <a id="load-more-btn" className="btn btn-black" data-page="1" data-max="129" data-term="103" data-exclude="55676,54782,54017,24590,34423,31191,30280,34475,18042,18647" data-mode="interleave">
                  {" "}
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/more.svg" className="lazyload img-fluid" alt="More icon" />
                  {" Xem thêm "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="decox_podcast">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              <h3 className="fs-48 fw-semibold title_group">{" Podcast"}</h3>
            </div>
            <div className="col-auto">
              {" "}
              <a href="/" className="cl-blue fs-18 fw-medium">Xem tất cả</a>
            </div>
          </div>
          <div className="slider_podcast is-grid">
            <div className="row gy-lg-5 gy-4 gx-lg-4 gx-3">
              <div className="col-lg-4 col-md-6">
                <div className="item format-horizontal">
                  <figure>
                    {" "}
                    <a href="/podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc/">
                      {" "}
                      <img loading="lazy" width="1920" height="1080" src="/wp-content/uploads/2026/12/Thumb-no-text.png" className="img-fluid wp-post-image" alt="" decoding="async" fetchPriority="high" srcSet="/wp-content/uploads/2026/12/Thumb-no-text.png 1920w, /wp-content/uploads/2026/12/Thumb-no-text-720x405.png 720w, /wp-content/uploads/2026/12/Thumb-no-text-1024x576.png 1024w" sizes="(max-width: 1920px) 100vw, 1920px" />
                      {" "}
                    </a>
                  </figure>
                  <div className="meta_info">
                    <h4 className="fs-24 fw-medium">
                      {" "}
                      <a href="/podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc/">
                        {" Dezon Podcast 08 | Appellation Healdsburg Resort: Thiết kế không gian khách sạn từ câu chuyện ẩm thực "}
                      </a>
                    </h4>
                    <div className="row justify-content-between">
                      <div className="col-auto">
                        <ul className="controls">
                          <li>
                            {" "}
                            <a href="#" className="play-video-btn" data-video-url="https://www.youtube.com/watch?v=XRz12TUXn4c">
                              {" "}
                              <i className="fa fa-play" />
                              {" "}
                            </a>
                          </li>
                          <li>
                            {" "}
                            <span>67 phút</span>
                          </li>
                        </ul>
                      </div>
                      <div className="col-auto">
                        <div className="action">
                          {" "}
                          <a href="#">
                            {" "}
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/dots.svg" className="lazyload img-fluid" alt="" />
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {DS_FORMAT_HORIZONTAL.map((item, i) => <FormatHorizontal key={i} {...item} />)}
            </div>
          </div>
        </div>
      </div>
      <div className="decox_news">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="fs-48 fw-semibold title_group">Thiết kế</h3>
                </div>
                <div className="col-auto">
                  <div className="view_all">
                    {" "}
                    <a href="/mau-thiet-ke/" className="cl-blue fs-18">
                      {"Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="highlight">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="post_highlight">
                      <figure>
                        {" "}
                        <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                          {" "}
                          <noscript />
                          <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201451%201084%22%3E%3C/svg%3E" width="1451" height="1084" data-src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Chính diện khách sạn 3 tầng với hiên ngói đất nung, tường đá vàng và sảnh vòm giữa rừng thông" decoding="async" data-srcset="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg 1451w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-720x538.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-1024x765.jpg 1024w" data-sizes="(max-width: 1451px) 100vw, 1451px" />
                          {" "}
                        </a>
                        <div className="post_view">
                          <noscript />
                          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                          {" 9"}
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row">
                          <div className="col-auto">
                            <div className="post_cate">
                              {" "}
                              <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
                            </div>
                          </div>
                          <div className="col">
                            <div className="time_reading">10 phút đọc</div>
                          </div>
                        </div>
                        <h4 className="fs-24 fw-medium post_title">
                          <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                            Mẫu khách sạn Địa Trung Hải hiên ngói đất nung và tường đá vàng
                          </a>
                        </h4>
                        <div className="desc fs-16 cl-gray400">
                          <p>Phương án khách sạn 3 tầng giữa rừng thông, dùng hiên ngói đất nung và tường đá vàng để dẫn...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-7">
                    {DS_SECOND_HIGHLIGHT.map((item, i) => <SecondHighlight key={i} {...item} />)}
                  </div>
                </div>
              </div>
              <div className="space_post py-0">
                <div className="list_post mt-0">
                  <div className="row gy-lg-4" />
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
      <div className="decox_explore">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              <h3 className="fs-48 fw-semibold title_group">Dự án theo địa điểm</h3>
            </div>
            <div className="col-auto">
              <div className="explore__arrows">
                <div className="prev_arrow">
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Previous" />
                </div>
                <div className="next_arrow">
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Next" />
                </div>
              </div>
            </div>
          </div>
          <div className="slider_explore">
            {DS_SLIDER_EXPLORE.map((item, i) => <MucDiv key={i} {...item} />)}
          </div>
        </div>
      </div>
      <div className="dz-hmc" data-api="https://dezon.vn/wp-json/dz/v1/home-cluster" style={{
        maxWidth: "1440px",
        margin: "0 auto",
        padding: "56px clamp(20px,5vw,80px) 96px",
        display: "flex",
        flexDirection: "column",
        gap: "104px",
      }}>
        <section className="dz-hmc-sec" data-m="Studio" data-screen-label="Studio" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
          <div className="dz-hmc-side" style={{ flex: "1 1 260px", maxWidth: "340px", position: "sticky", top: "96px", display: "flex", gap: "28px" }}>
            <div style={{ width: "3px", alignSelf: "stretch", background: "#111", flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1.05",
                  fontWeight: "600",
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Studio
                </h2>
                <div style={{ fontSize: "14px", color: "#6b6b6b", textWrap: "pretty" }}>
                  {"441 văn phòng thiết kế & kiến trúc sư"}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <button type="button" className="dz-hmc-chip is-on" data-e="">
                  <span>Tất cả</span>
                </button>
                {" "}
                {DS_DZ_HMC_CHIP.map((item, i) => [i > 0 && ' ', <DzHmcChip key={i} {...item} />])}
              </div>
              {" "}
              <a href="/studio/" style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "4px",
                color: "#111",
              }}>
                {"Xem tất cả Studio "}
                <span>→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="dz-hmc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: "32px 24px" }}>
              {DS_DZ_HMC_GRID.map((item, i) => <DzHmcCard key={i} {...item} />)}
            </div>
          </div>
        </section>
        <section className="dz-hmc-sec" data-m="Supplier" data-screen-label="Supplier" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
          <div className="dz-hmc-side" style={{ flex: "1 1 260px", maxWidth: "340px", position: "sticky", top: "96px", display: "flex", gap: "28px" }}>
            <div style={{ width: "3px", alignSelf: "stretch", background: "#111", flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1.05",
                  fontWeight: "600",
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Supplier
                </h2>
                <div style={{ fontSize: "14px", color: "#6b6b6b", textWrap: "pretty" }}>
                  {"483 nhà cung cấp vật liệu, nội thất & thiết bị"}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <button type="button" className="dz-hmc-chip is-on" data-e="">
                  <span>Tất cả</span>
                </button>
                {" "}
                {DS_DZ_HMC_CHIP_2.map((item, i) => [i > 0 && ' ', <DzHmcChip key={i} {...item} />])}
              </div>
              {" "}
              <a href="/supplier/" style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "4px",
                color: "#111",
              }}>
                {"Xem tất cả Supplier "}
                <span>→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="dz-hmc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: "32px 24px" }}>
              <a href="https://dezon.vn/du-an/common-inn-binh-duong/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/12/common-inn-20-720x479.jpg" alt="Common Inn Bình Dương" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Common Inn Bình Dương</div>
                  <div className="dz-hmc-m">LYK Lighting · Khách Sạn</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/pullman-phu-quoc-2/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/07/The-Junction-Reception-720x480.jpg" alt="Pullman Phú Quốc" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Pullman Phú Quốc</div>
                  <div className="dz-hmc-m">Zegal · Khách Sạn</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/the-matrix-one/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/10/image-607-720x434.png" alt="The Matrix One" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                  <div className="dz-hmc-v">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>2</span>
                  </div>
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">The Matrix One</div>
                  <div className="dz-hmc-m">Bosch · Căn Hộ</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/hi-sea-villa-2/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/07/463667155_1591228998431479_7743364544154197608_n-1-720x484.jpg" alt="Hi Sea Villa" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                  <div className="dz-hmc-v">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>1</span>
                  </div>
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Hi Sea Villa</div>
                  <div className="dz-hmc-m">Ades Lighting · Biệt Thự</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/gm-villa-2/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/07/305057926_450481753786801_4728174577184511728_n-720x480.jpg" alt="Gm Villa" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Gm Villa</div>
                  <div className="dz-hmc-m">Croled · Biệt Thự</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/tuyen-son-sale-gallery/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/10/DHP0482-1-720x480.jpg" alt="Tuyên Sơn Sale Gallery" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                  <div className="dz-hmc-v">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>14</span>
                  </div>
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Tuyên Sơn Sale Gallery</div>
                  <div className="dz-hmc-m">Legrand · Thương Mại</div>
                </div>
              </a>
            </div>
          </div>
        </section>
        <section className="dz-hmc-sec" data-m="Thương hiệu" data-screen-label="Thương hiệu" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
          <div className="dz-hmc-side" style={{ flex: "1 1 260px", maxWidth: "340px", position: "sticky", top: "96px", display: "flex", gap: "28px" }}>
            <div style={{ width: "3px", alignSelf: "stretch", background: "#111", flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1.05",
                  fontWeight: "600",
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Thương hiệu
                </h2>
                <div style={{ fontSize: "14px", color: "#6b6b6b", textWrap: "pretty" }}>
                  {"Hồ sơ thương hiệu, dòng sản phẩm & công trình đã sử dụng"}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <button type="button" className="dz-hmc-chip is-on" data-e="">
                  <span>Tất cả</span>
                </button>
                {" "}
                {DS_DZ_HMC_CHIP_3.map((item, i) => [i > 0 && ' ', <DzHmcChip key={i} {...item} />])}
              </div>
              {" "}
              <a href="/brands/" style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "4px",
                color: "#111",
              }}>
                {"Xem tất cả Thương hiệu "}
                <span>→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="dz-hmc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: "32px 24px" }}>
              {DS_DZ_HMC_GRID_2.map((item, i) => <DzHmcCard key={i} {...item} />)}
            </div>
          </div>
        </section>
        <section className="dz-hmc-sec" data-m="Nhà thầu" data-screen-label="Nhà thầu" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
          <div className="dz-hmc-side" style={{ flex: "1 1 260px", maxWidth: "340px", position: "sticky", top: "96px", display: "flex", gap: "28px" }}>
            <div style={{ width: "3px", alignSelf: "stretch", background: "#111", flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1.05",
                  fontWeight: "600",
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Nhà thầu
                </h2>
                <div style={{ fontSize: "14px", color: "#6b6b6b", textWrap: "pretty" }}>
                  297 nhà thầu thi công từ dự án thực tế
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <button type="button" className="dz-hmc-chip is-on" data-e="">
                  <span>Tất cả</span>
                </button>
                {" "}
                {DS_DZ_HMC_CHIP_4.map((item, i) => [i > 0 && ' ', <DzHmcChip key={i} {...item} />])}
              </div>
              {" "}
              <a href="/nha-thau/" style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "4px",
                color: "#111",
              }}>
                {"Xem tất cả Nhà thầu "}
                <span>→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="dz-hmc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: "32px 24px" }}>
              <a href="https://dezon.vn/du-an/can-ho-penthouse-cao-cap-thuoc-khu-can-ho-compound-masteri-centre-point/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/10/image-690.png" alt="Căn hộ penthouse cao cấp thuộc khu căn hộ compound Masteri Centre Point" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                  <div className="dz-hmc-v">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>2</span>
                  </div>
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Căn hộ penthouse cao cấp thuộc khu căn hộ compound Masteri Centre Point</div>
                  <div className="dz-hmc-m">Coteccons · Căn Hộ</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/nha-mau-mitsubishi-thuan-an/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/07/image-74-720x540.png" alt="Nhà mẫu Monrei Saigon" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                  <div className="dz-hmc-v">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span>31</span>
                  </div>
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Nhà mẫu Monrei Saigon</div>
                  <div className="dz-hmc-m">Decox · Căn Hộ</div>
                </div>
              </a>
              <a href="https://dezon.vn/du-an/aqua-city-dong-nai-aqua-waterfront-city/" className="dz-hmc-card">
                <div className="dz-hmc-ph">
                  <noscript />
                  <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/10/image-53.png" alt="Aqua City Đồng Nai / Aqua Waterfront City" loading="lazy" decoding="async" data-dz-raw-onerror="this.style.visibility='hidden'" />
                </div>
                <div className="dz-hmc-tx">
                  <div className="dz-hmc-t">Aqua City Đồng Nai / Aqua Waterfront City</div>
                  <div className="dz-hmc-m">{"Ricons · Thương Mại & Văn Phòng"}</div>
                </div>
              </a>
              {DS_DZ_HMC_GRID_3.map((item, i) => <DzHmcCard key={i} {...item} />)}
            </div>
          </div>
        </section>
        <section className="dz-hmc-sec" data-m="Creator" data-screen-label="Creator" style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "flex-start" }}>
          <div className="dz-hmc-side" style={{ flex: "1 1 260px", maxWidth: "340px", position: "sticky", top: "96px", display: "flex", gap: "28px" }}>
            <div style={{ width: "3px", alignSelf: "stretch", background: "#111", flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h2 style={{
                  margin: "0",
                  fontSize: "44px",
                  lineHeight: "1.05",
                  fontWeight: "600",
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Creator
                </h2>
                <div style={{ fontSize: "14px", color: "#6b6b6b", textWrap: "pretty" }}>
                  {"124 nhiếp ảnh gia, nhà làm phim & khách mời podcast"}
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <button type="button" className="dz-hmc-chip is-on" data-e="">
                  <span>Tất cả</span>
                </button>
                {" "}
                {DS_DZ_HMC_CHIP_5.map((item, i) => [i > 0 && ' ', <DzHmcChip key={i} {...item} />])}
              </div>
              {" "}
              <a href="/creator/" style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "4px",
                color: "#111",
              }}>
                {"Xem tất cả Creator "}
                <span>→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: "3 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div className="dz-hmc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: "32px 24px" }}>
              {DS_DZ_HMC_GRID_4.map((item, i) => <DzHmcCard key={i} {...item} />)}
            </div>
          </div>
        </section>
      </div>
      <style id="dz-hmc-css">{".dz-hmc a{text-decoration:none}\n.dz-hmc a:hover{color:#555}\n.dz-hmc .dz-hmc-chip{display:flex;align-items:center;gap:6px;border:none;cursor:pointer;padding:7px 13px;border-radius:999px;font-family:inherit;font-size:14px;line-height:1.3;background:#f1f1f1;color:#111;transition:background .15s}\n.dz-hmc .dz-hmc-chip.is-on{background:#111;color:#fff}\n/* thẻ bài — số đo bê nguyên thiết kế (đưa ra class cho HTML gọn) */\n.dz-hmc .dz-hmc-card{display:flex;flex-direction:column;gap:12px;min-width:0;color:#111}\n.dz-hmc .dz-hmc-ph{position:relative;aspect-ratio:3/2;border-radius:4px;overflow:hidden;background:#ece9e4}\n.dz-hmc .dz-hmc-ph img{width:100%;height:100%;object-fit:cover;display:block}\n.dz-hmc .dz-hmc-v{position:absolute;left:10px;bottom:10px;display:flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:600}\n.dz-hmc .dz-hmc-tx{display:flex;flex-direction:column;gap:4px;min-width:0}\n.dz-hmc .dz-hmc-t{font-size:16px;line-height:1.35;font-weight:600;letter-spacing:-0.01em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.dz-hmc .dz-hmc-m{font-size:13px;color:#6b6b6b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dz-hmc .dz-hmc-grid.is-busy{opacity:.45;transition:opacity .15s}\n@media (max-width:991.98px){.dz-hmc .dz-hmc-side{position:static!important;max-width:none!important}}"}</style>
      <section className="dz-geo-faq" aria-label="Câu hỏi thường gặp">
        <div className="container">
          <h2 className="fs-48 fw-semibold dz-geo-faq__title">Câu hỏi thường gặp</h2>
          <div className="dz-geo-faq__list">
            {DS_DZ_GEO_FAQ_LIST.map((item, i) => <DzGeoFaqItem key={i} {...item} />)}
          </div>
        </div>
      </section>
      <style>{".dz-geo-faq{padding:56px 0}\n      .dz-geo-faq__title{margin-bottom:32px}\n      .dz-geo-faq__list{display:flex;flex-direction:column;gap:12px;max-width:820px}\n      .dz-geo-faq__item{border:1px solid var(--Greyscale-100,#eee);border-radius:12px;background:var(--Greyscale-0,#fff);padding:4px 20px}\n      .dz-geo-faq__q{cursor:pointer;list-style:none;font-weight:600;font-size:18px;padding:16px 0;color:var(--Greyscale-900,#111)}\n      .dz-geo-faq__q::-webkit-details-marker{display:none}\n      .dz-geo-faq__q::after{content:\"+\";float:right;font-weight:400;color:var(--Greyscale-300,#999)}\n      .dz-geo-faq__item[open] .dz-geo-faq__q::after{content:\"–\"}\n      .dz-geo-faq__a{padding:0 0 18px;color:var(--Greyscale-600,#555);line-height:1.6}\n      @media (max-width:991px){.dz-geo-faq{padding:3rem 0}.dz-geo-faq__title{font-size:32px}}"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2F"} rel="nofollow" data-dz-acctpop-go="">Đăng nhập</a>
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
