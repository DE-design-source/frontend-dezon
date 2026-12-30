// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /du-an/ (bản gốc: html/du-an/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SPLIDE_LIST, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_SLIDER_TRACK_3, DS_SLIDER_TRACK_4, DS_PROJECT_LIST_CONTAINER, DS_SLIDER_TRACK_5, DS_SLIDER_TRACK_6, DS_SLIDER_TRACK_7, DS_SLIDER_TRACK_8, DS_SLIDER_TRACK_9, DS_SLIDER_TRACK_10, DS_PROJECT_LIST_CONTAINER_2, DS_SLIDER_PARTNER, DS_SECOND_HIGHLIGHT, DS_POST_ITEM } from '../../data/duAnData'
import SplideSlide2 from '../../components/ui/SplideSlide2'
import SlideItem from '../../components/ui/SlideItem'
import ItemPost from '../../components/ui/ItemPost'
import SlideItem2 from '../../components/ui/SlideItem2'
import MucDiv4 from '../../components/ui/MucDiv4'
import SecondHighlight from '../../components/ui/SecondHighlight'
import PostItem2 from '../../components/ui/PostItem2'

export default function DuAn() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="project_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="slideCate dz-room-catmenu">
                <div className="splide featured_cate">
                  <div className="splide__track">
                    <ul className="splide__list">
                      {DS_SPLIDE_LIST.map((item, i) => <SplideSlide2 key={i} {...item} />)}
                    </ul>
                  </div>
                  <div className="splide__arrows">
                    {" "}
                    <button className="splide__arrow splide__arrow--prev">
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Previous" />
                    </button>
                    {" "}
                    <button className="splide__arrow splide__arrow--next">
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Next" />
                    </button>
                  </div>
                </div>
              </div>
              <h1 className="fs-48 fw-medium mb-3 dz-title-visually-hidden">Những dự án thiết kế vừa được công bố trên Dezon</h1>
              <div className="fs-18 fw-medium prdesc cl-gray600">
                Kiến trúc nhà ở, thiết kế nội thất, cảnh quan, v.v. đầy cảm hứng từ những kiến trúc sư hàng đầu Việt Nam
              </div>
              <div className="proj-filter-tabs" data-ajaxurl="https://dezon.vn/wp-admin/admin-ajax.php" data-nonce="1bb9942008">
                <div className="pft-row">
                  <div className="pft-scroll">
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="nha-o" data-haschild="1">Nhà Ở</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="khach-san">Khách Sạn</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="thuong-mai-van-phong" data-haschild="1">
                      {"Thương Mại & Văn Phòng"}
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="hon-hop">Hỗn Hợp</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="nha-hang">Nhà Hàng</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="quan-ca-phe">Quán Cà Phê</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="du-lich">Du Lịch</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="giao-duc" data-haschild="1">
                      Giáo Dục
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="cai-tao">Cải Tạo</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="thuong-mai">Thương Mại</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="van-hoa" data-haschild="1">
                      Văn Hóa
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="quan-bar">Quán Bar</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="cong-nghiep">Công Nghiệp</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="cong-cong">Công Cộng</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="home-stay">Home Stay</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="canh-quan">Cảnh Quan</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="quan-ruou">Quán Rượu</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="suc-khoe" data-haschild="1">
                      Sức Khỏe
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="can-ho-dich-vu">Căn Hộ Dịch Vụ</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="ton-giao" data-haschild="1">
                      Tôn Giáo
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="benh-vien">Bệnh viện</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="cong-vien">Công Viên</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="trang-tri">Trang Trí</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="cat" data-slug="the-thao">Thể Thao</button>
                  </div>
                </div>
                <div className="pft-row pft-children-row" style={{ display: "none" }}>
                  <div className="pft-scroll pft-child-group" data-parent="nha-o" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="biet-thu">
                      Biệt Thự
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="can-ho">
                      Căn Hộ
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="nha-pho">
                      Nhà Phố
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="penthouse">
                      Penthouse
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="dinh-thu">
                      Dinh Thự
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="nha-o" data-slug="duplex">
                      Duplex
                    </button>
                  </div>
                  <div className="pft-scroll pft-child-group" data-parent="thuong-mai-van-phong" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="thuong-mai-van-phong" data-slug="van-phong">
                      Văn Phòng
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="thuong-mai-van-phong" data-slug="cua-hang">
                      Cửa Hàng
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="thuong-mai-van-phong" data-slug="toa-nha-to-chuc">
                      Tòa Nhà Tổ Chức
                    </button>
                  </div>
                  <div className="pft-scroll pft-child-group" data-parent="giao-duc" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="giao-duc" data-slug="truong-dai-hoc">
                      Trường Đại Học
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="giao-duc" data-slug="truong-hoc">
                      Trường học
                    </button>
                  </div>
                  <div className="pft-scroll pft-child-group" data-parent="van-hoa" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="van-hoa" data-slug="phong-trung-bay">
                      Phòng trưng bày
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="van-hoa" data-slug="rap-chieu-phim">
                      Rạp Chiếu Phim
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="van-hoa" data-slug="khu-vui-choi">
                      Khu Vui Chơi
                    </button>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="van-hoa" data-slug="thu-vien">
                      Thư Viện
                    </button>
                  </div>
                  <div className="pft-scroll pft-child-group" data-parent="suc-khoe" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="suc-khoe" data-slug="spa">
                      Spa
                    </button>
                  </div>
                  <div className="pft-scroll pft-child-group" data-parent="ton-giao" style={{ display: "none" }}>
                    {" "}
                    <button type="button" className="pft-tab pft-child" data-axis="cat" data-parent="ton-giao" data-slug="nha-tho">
                      Nhà Thờ
                    </button>
                  </div>
                </div>
                <div className="pft-row">
                  <div className="pft-scroll">
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-khach">Phòng khách</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-ngu">Phòng ngủ</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-bep">Phòng bếp</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-tam">Phòng tắm</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-lam-viec">Phòng làm việc</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-tho">Phòng thờ</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-be-trai">Phòng bé trai</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-be-gai">Phòng bé gái</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="quay-bar">Quầy bar</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="reception">Reception</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="sanh-chinh">Sảnh chính</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="loi-vao">Lối vào</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="ban-cong">Ban công</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="mat-tien">Mặt tiền</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="ngoai-that">Ngoại thất</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="kien-truc-tong-the">
                      Kiến trúc tổng thể
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="chi-tiet-kien-truc">
                      Chi tiết kiến trúc
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="san-vuon">Sân vườn</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="ho-boi">Hồ bơi</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="canh-quan">Cảnh quan</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="canh-quan-tong-the">
                      Cảnh quan tổng thể
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khong-gian-ngoai-troi">
                      Không gian ngoài trời
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="noi-that">Nội thất</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khong-gian-chung">
                      Không gian chung
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khong-gian-khac">
                      Không gian khác
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="layout">Layout</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khu-an-uong">Khu ăn uống</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khong-gian-thuong-mai">
                      Không gian thương mại
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khu-lam-viec">Khu làm việc</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khu-trung-bay">Khu trưng bày</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="san-khau-su-kien">
                      Sân khấu / Sự kiện
                    </button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="logia">Logia</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-ve-sinh">Phòng vệ sinh</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="phong-hop">Phòng họp</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="dj-booth">DJ Booth</button>
                    {" "}
                    <button type="button" className="pft-tab" data-axis="room" data-slug="khong-gian-tien-ich">
                      Không gian tiện ích
                    </button>
                  </div>
                </div>
              </div>
              <form className="dz-listing-search" method="get" action="/du-an/" role="search">
                {" "}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                {" "}
                <input type="search" name="s" placeholder="Tìm kiếm dự án, phong cách, khu vực..." defaultValue="" />
              </form>
              <div className="project_list">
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/11/linh-trung-house-ha_banner-1-1024x684.jpg" data-fav-title="Linh Trung House" data-fav-url="https://dezon.vn/du-an/linh-trung-house/" data-fav-thumb="/wp-content/uploads/2025/11/linh-trung-house-ha_banner-1-1024x684.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/h-a/" className="post_studio">By H.a</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/linh-trung-house/" className="slider-link">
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
                        <div className="meta-bottom-left">
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="Lượt xem" />
                            {" 386"}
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
                              <a href="https://dezon.vn/du-an/linh-trung-house/">Linh Trung House</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/02/Decox2522-1024x683.jpg" data-fav-title="Townhouse Phú Mỹ Hưng" data-fav-url="https://dezon.vn/du-an/townhouse-phu-my-hung/" data-fav-thumb="/wp-content/uploads/2026/02/Decox2522-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/studio/decox/" className="post_studio">By Decox</a>
                        {" "}
                        <a href="https://dezon.vn/du-an/townhouse-phu-my-hung/" className="slider-link">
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
                            {" 367"}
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
                              <a href="https://dezon.vn/du-an/townhouse-phu-my-hung/">Townhouse Phú Mỹ Hưng</a>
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
                        <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/04/z4575088613784_73a873e7529a24a960615a3b6472762c-1024x683.jpg" data-fav-title="Villa Thạnh Mỹ Lợi" data-fav-url="https://dezon.vn/du-an/villa-thanh-my-loi/" data-fav-thumb="/wp-content/uploads/2026/04/z4575088613784_73a873e7529a24a960615a3b6472762c-1024x683.jpg" aria-label="Yêu thích">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                          </svg>
                        </button>
                        {" "}
                        <a href="https://dezon.vn/du-an/villa-thanh-my-loi/" className="slider-link">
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
                        <div className="meta-bottom-left">
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="Lượt xem" />
                            {" 260"}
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
                              <a href="https://dezon.vn/du-an/villa-thanh-my-loi/">Villa Thạnh Mỹ Lợi</a>
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {DS_PROJECT_LIST_CONTAINER_2.map((item, i) => <ItemPost key={i} {...item} />)}
                </div>
                <div className="mt-lg-5 mt-4" id="pagination-container">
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
                      <a className="page larger" href="https://dezon.vn/du-an/page/134/">134</a>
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
      <div className="decox_partner">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="fs-48 fw-semibold title_group">Đối tác thiết kế đề xuất</h3>
                </div>
                <div className="col-auto">
                  <div className="partner__arrows">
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
              <div className="slider_partner">
                {DS_SLIDER_PARTNER.map((item, i) => <MucDiv4 key={i} {...item} />)}
              </div>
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
                  <h3 className="fs-48 fw-semibold title_group">Tiêu điểm</h3>
                </div>
                <div className="col-auto">
                  <div className="view_all">
                    {" "}
                    <a href="/tin-tuc/" className="cl-blue fs-18">
                      {"Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="post_featured">
                <figure>
                  {" "}
                  <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                    {" "}
                    <img loading="lazy" width="1451" height="1084" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg" className="attachment-full size-full wp-post-image" alt="Chính diện khách sạn 3 tầng với hiên ngói đất nung, tường đá vàng và sảnh vòm giữa rừng thông" decoding="async" fetchPriority="high" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg 1451w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-720x538.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-1024x765.jpg 1024w" sizes="(max-width: 1451px) 100vw, 1451px" />
                    {" "}
                  </a>
                </figure>
                <div className="meta_info">
                  <h4 className="fs-48 fw-medium">
                    <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                      Mẫu khách sạn Địa Trung Hải hiên ngói đất nung và tường đá vàng
                    </a>
                  </h4>
                </div>
              </div>
              <div className="highlight">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="post_highlight">
                      <figure>
                        {" "}
                        <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/">
                          {" "}
                          <noscript />
                          <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201452%201083%22%3E%3C/svg%3E" width="1452" height="1083" data-src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Mặt tiền đối xứng của khách sạn 2 tầng với sảnh vòm gỗ ở giữa và dải ban công phủ xanh" decoding="async" data-srcset="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg 1452w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-720x537.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg 1024w" data-sizes="(max-width: 1452px) 100vw, 1452px" />
                          {" "}
                        </a>
                        <div className="post_view">
                          <noscript />
                          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                          {" 8"}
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
                          <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/">
                            Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh
                          </a>
                        </h4>
                        <div className="desc fs-16 cl-gray400">
                          <p>Phương án khách sạn 2 tầng lấy sảnh vòm làm trục đối xứng, nối hai cánh bằng dải ban công...</p>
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
                  <div className="row gy-lg-4">
                    {DS_POST_ITEM.map((item, i) => <PostItem2 key={i} {...item} />)}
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
      <style>{"/* dz-feedback 0707: /du-an/ khớp /tp/nha-o/ — ẩn dòng mô tả (title đã ẩn qua dz-title-visually-hidden) */\n.prdesc { display: none !important; }\n/* Ẩn hàng pill \"loại công trình\" của pft (trùng carousel featured_cate ở trên) → giống /tp/: carousel điều hướng + hàng kiểu dáng + phòng */\n.proj-filter-tabs > .pft-row:first-child { display: none !important; }\n/* Carousel loại công trình TRÀN FULL-WIDTH + nhích lên, giống trang chủ (feedback deck UxUi S3).\n   Trước đây carousel bị bó trong container .col-lg-11 (lề ~163px mỗi bên); full-bleed để mép\n   chạm 2 cạnh viewport như front-page.php. Công thức chuẩn cho phần tử con của container căn giữa. */\n.dz-room-catmenu {\n    width: 100vw;\n    margin-left: calc(50% - 50vw);\n    margin-right: calc(50% - 50vw);\n    margin-top: -30px; /* nhích lên gần header cho khớp trang chủ */\n}\n/* Tab filter dự án (loại công trình + loại phòng) */\n.proj-filter-tabs { margin: 0 0 1.75rem; }\n/* justify-content:center → căn giữa cụm chip trong hàng (feedback deck UxUi slide 8).\n   .pft-scroll là flex-item rộng bằng nội dung; khi ít chip (loại công trình) sẽ nằm giữa,\n   khi nhiều chip (hàng phòng) nó chạm max-width:100% + min-width:0 nên cuộn trong, không lệch. */\n.proj-filter-tabs .pft-row { display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 10px; }\n.proj-filter-tabs .pft-label {\n    flex: 0 0 auto; font-size: 14px; font-weight: 600; color: #999;\n    width: 110px; text-transform: uppercase; letter-spacing: .02em;\n}\n.proj-filter-tabs .pft-scroll {\n    display: flex; flex-wrap: nowrap; gap: 8px; overflow-x: auto;\n    scrollbar-width: none; -webkit-overflow-scrolling: touch; padding-bottom: 4px;\n    max-width: 100%; min-width: 0; /* hàng phòng tràn → cuộn trong .pft-scroll, không đẩy lệch */\n    /* Khi CHÍNH .pft-scroll bị tràn, safe center giữ chip đầu không bị cắt (fallback về trái). */\n    justify-content: safe center;\n}\n.proj-filter-tabs .pft-scroll::-webkit-scrollbar { display: none; }\n.proj-filter-tabs .pft-tab {\n    flex: 0 0 auto; padding: 5px 13px; border: 1px solid #e5e5e5; border-radius: 999px;\n    background: #fff; color: #333; font-size: 14px; cursor: pointer;\n    white-space: nowrap; transition: all .15s ease;\n}\n.proj-filter-tabs .pft-tab:hover { border-color: #999; }\n.proj-filter-tabs .pft-tab.active { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }\n@media (max-width: 767px) {\n    .proj-filter-tabs .pft-row { flex-direction: column; align-items: flex-start; gap: 6px; }\n    .proj-filter-tabs .pft-label { width: auto; }\n    .proj-filter-tabs .pft-scroll { width: 100%; }\n}\n#pft-load-more { cursor: pointer; }\n/* hàng cấp con (drill-down loại công trình) */\n/* deck UxUi 06/08 (slide 14): bỏ nét gạch dọc bên trái hàng loại con */\n.proj-filter-tabs .pft-children-row { margin-top: -2px; margin-bottom: 12px; padding-left: 0; border-left: 0; }\n.proj-filter-tabs .pft-child { font-size: 14px; padding: 5px 13px; background: #f6f6f6; border-color: #ececec; }\n.proj-filter-tabs .pft-child:hover { border-color: #999; }\n.proj-filter-tabs .pft-child.active { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2F"} rel="nofollow" data-dz-acctpop-go="">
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
