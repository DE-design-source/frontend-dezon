// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /khu-vuc/tp-ho-chi-minh/ (bản gốc: html/khu-vuc/tp-ho-chi-minh/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_PROJECT_FILTER, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_SLIDER_TRACK_3, DS_SLIDER_TRACK_4, DS_SLIDER_TRACK_5, DS_SLIDER_TRACK_6, DS_PROJECT_LIST_CONTAINER } from '../../data/khuVucTpHoChiMinhData'
import FormSelect from '../../components/ui/FormSelect'
import SlideItem from '../../components/ui/SlideItem'
import SlideItem2 from '../../components/ui/SlideItem2'
import ItemPost from '../../components/ui/ItemPost'

export default function KhuVucTpHoChiMinh() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="project_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <h1 className="fs-48 fw-medium mb-3">{" Khu vực: TP. Hồ Chí Minh"}</h1>
              <div className="project_filter" data-base-url="/du-an/">
                {DS_PROJECT_FILTER.map((item, i) => <FormSelect key={i} {...item} />)}
                <select defaultValue={"tp-ho-chi-minh"} name="project_region" data-taxonomy="project_region" className="form-select fs-18 fw-medium project-filter-select project-select2" data-placeholder="Khu vực">
                  <option value="">Khu vực</option>
                  <option value="tp-ho-chi-minh">{" TP. Hồ Chí Minh"}</option>
                </select>
                <select name="project_material" data-taxonomy="project_material" className="form-select fs-18 fw-medium project-filter-select project-select2" data-placeholder="Vật liệu">
                  <option value="">Vật liệu</option>
                </select>
              </div>
              <div className="project_list">
                <div id="project-list-container" className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/06/THE-VILLA-68-MAS-64-scaled-1-1024x683.jpg" data-fav-title="The Villa 68" data-fav-url="https://dezon.vn/du-an/the-villa-68/" data-fav-thumb="/wp-content/uploads/2026/06/THE-VILLA-68-MAS-64-scaled-1-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/mas-architecture-vietnam/" className="post_studio">
                          By MAS Architecture
                        </a>
                        {" "}
                        <a href="https://dezon.vn/du-an/the-villa-68/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/05/villa-68-16-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="The Villa 68" />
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
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="Lượt xem" />
                            {" 1.7k"}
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
                              <a href="https://dezon.vn/du-an/the-villa-68/">The Villa 68</a>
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
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2025/12/28-1-1-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Crystal Galleria" />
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
                  <div className="col-lg-4 col-6">
                    <div className="item_post">
                      <figure className="project-slide-wrapper">
                        {" "}
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/01/12-1024x683.jpg" data-fav-title="La Maison Douce" data-fav-url="https://dezon.vn/du-an/la-maison-douce/" data-fav-thumb="/wp-content/uploads/2026/01/12-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/decox/" className="post_studio">By Decox</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/la-maison-douce/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/01/12-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="La Maison Douce" />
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
                            {" 1.2k"}
                          </div>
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
                              <a href="https://dezon.vn/du-an/la-maison-douce/">La Maison Douce</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/05/68-1024x667.jpg" data-fav-title="The One Penthouse" data-fav-url="https://dezon.vn/du-an/the-one-penthouse/" data-fav-thumb="/wp-content/uploads/2026/05/68-1024x667.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/converarchi/" className="post_studio">By Converarchi</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/the-one-penthouse/" className="slider-link">
                          <div className="slider-track">
                            <div className="slide-item active">
                              {" "}
                              <img src="/wp-content/uploads/2026/05/04-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="The One Penthouse" />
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
                            {" 1.1k"}
                          </div>
                        </div>
                        <div className="post_cate d-none d-lg-flex">
                          {" "}
                          <a href="https://dezon.vn/tp/penthouse/">Penthouse</a>
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row single-line-force">
                          <div className="col">
                            <div className="project-cat-mobile d-block d-lg-none">
                              {" "}
                              <a href="https://dezon.vn/tp/penthouse/">{" Penthouse "}</a>
                            </div>
                            <h4 className="fs-14 fw-semibold post_title single-line-title">
                              {" "}
                              <a href="https://dezon.vn/du-an/the-one-penthouse/">The One Penthouse</a>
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
                  {DS_PROJECT_LIST_CONTAINER.map((item, i) => <ItemPost key={i} {...item} />)}
                </div>
                <div id="pagination-container" className="mt-lg-5 mt-4">
                  <div className="j_paging mt-4">
                    <div className="wp-pagenavi" role="navigation">
                      <span aria-current="page" className="page larger current">1</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/du-an/page/2/">2</a>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/du-an/page/3/">3</a>
                      {" "}
                      <span className="page larger dots">…</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/du-an/page/26/">26</a>
                      {" "}
                      <a className="nextpostslink" href="https://dezon.vn/du-an/page/2/">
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fkhu-vuc%2Ftp-ho-chi-minh%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fkhu-vuc%2Ftp-ho-chi-minh%2F"} rel="nofollow" data-dz-acctpop-go="">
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
