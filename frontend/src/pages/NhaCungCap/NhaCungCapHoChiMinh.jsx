// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-cung-cap/ho-chi-minh/ (bản gốc: html/nha-cung-cap/ho-chi-minh/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_LI, DS_ADVISE_GALLERY, DS_ADVISE_GALLERY_2, DS_PARTNER_LIST_CONTAINER, DS_ADVISE_GALLERY_3, DS_PARTNER_LIST_CONTAINER_2, DS_MUC_LI_2, DS_MUC_LI_3 } from '../../data/nhaCungCapHoChiMinhData'
import MucLi from '../../components/ui/MucLi'
import ItemProjectSlide3 from './components/ItemProjectSlide3'
import ItemAdvise2 from './components/ItemAdvise2'
import ItemProjectSlide4 from './components/ItemProjectSlide4'
import ItemAdvise3 from './components/ItemAdvise3'
import MucLi2 from '../../components/ui/MucLi2'

export default function NhaCungCapHoChiMinh() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="expert_page">
        <h1 id="partner-page-title" className="fs-48 fw-semibold text-center mt-5 mb-3">
          Nhà cung cấp vật liệu xây dựng tại TP.HCM
        </h1>
        <div className="decox_project" style={{ paddingBottom: "0" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="menu_cate mb-3">
                  <ul>
                    {DS_MUC_LI.map((item, i) => <MucLi key={i} {...item} />)}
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
                <form role="search" method="get" id="supplier-search-form" action="/supplier/">
                  {" "}
                  <button type="submit" className="btn-search-overlay" aria-label="Tìm kiếm" />
                  {" "}
                  <input type="hidden" name="location" value="ho-chi-minh" />
                  <div className="input-group">
                    {" "}
                    <input type="search" className="form-control" placeholder="Khám phá..." defaultValue="" name="s" autoComplete="off" />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="supplier-filter-bar pb-2">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <form method="get" action="/supplier/" id="supplier-filter-form">
                  {" "}
                  <input type="hidden" name="location" value="ho-chi-minh" />
                  <style>{"/* Trên mobile hai ô lọc trước đây rơi xuống hai dòng vì mỗi ô cứng 220px.\n                           Ép về 50% để \"Hạng mục\" và \"Loại công trình\" nằm chung một dòng;\n                           nút bỏ lọc tự xuống dòng dưới. */\n                        @media (max-width: 767.98px) {\n                            #supplier-filter-form .d-flex.flex-wrap { gap: .5rem !important; }\n                            #supplier-filter-form .select2-container,\n                            #supplier-filter-form .supplier-filter-select {\n                                width: calc(50% - .25rem) !important;\n                                min-width: 0 !important;\n                            }\n                        }"}</style>
                  <div className="d-flex flex-wrap gap-3 align-items-center justify-content-center">
                    <select name="category" data-taxonomy="category" className="form-select supplier-filter-select supplier-select2" data-placeholder="Hạng mục" style={{ width: "220px" }}>
                      <option value="" />
                      <option value="bang-hieu">{" Bảng hiệu"}</option>
                      <option value="bao-chay">{" Báo cháy"}</option>
                      <option value="bep-vo-hinh">{" Bếp vô hình"}</option>
                      <option value="cach-am-cach-nhiet">{" Cách âm cách nhiệt"}</option>
                      <option value="canh-quan-san-vuon">{" Cảnh quan sân vườn"}</option>
                      <option value="cay-xanh">{" Cây xanh"}</option>
                      <option value="cong-tac-o-cam">{" Công tắc ổ cắm"}</option>
                      <option value="cua">{" Cửa"}</option>
                      <option value="cua-chong-ngap-tu-dong">{" Cửa chống ngập tự động"}</option>
                      <option value="cua-di">{" Cửa đi"}</option>
                      <option value="cua-giau-khuon">{" Cửa giấu khuôn"}</option>
                      <option value="cua-kien-truc">{" Cửa kiến trúc"}</option>
                      <option value="cua-nhom">{" Cửa nhôm"}</option>
                      <option value="cua-so">{" Cửa sổ"}</option>
                      <option value="cua-tu-dong">{" Cửa tự động"}</option>
                      <option value="da">{" Đá"}</option>
                      <option value="da-kien-truc">{" Đá kiến trúc"}</option>
                      <option value="da-kinh-nghe-thuat">{" Đá, kính nghệ thuật"}</option>
                      <option value="den-chieu-sang">{" Đèn chiếu sáng"}</option>
                      <option value="den-chong-choi">{" Đèn chóng chói"}</option>
                      <option value="den-ngoai-that">{" Đèn ngoại thất"}</option>
                      <option value="den-trang-tri">{" Đèn trang trí"}</option>
                      <option value="do-trang-tri">{" Đồ trang trí"}</option>
                      <option value="gach">{" Gạch"}</option>
                      <option value="gach-bong">{" Gạch bông"}</option>
                      <option value="gach-trang-tri">{" Gạch trang trí"}</option>
                      <option value="giai-phap-am-thanh">{" Giải pháp âm thanh"}</option>
                      <option value="giay-dan-tuong">{" Giấy dán tường"}</option>
                      <option value="ho-ca-koi">{" Hồ cá koi"}</option>
                      <option value="hotel-rcu">{" Hotel RCU"}</option>
                      <option value="hvac">{" HVAC"}</option>
                      <option value="khac">{" Khác"}</option>
                      <option value="knx-system">{" KNX System"}</option>
                      <option value="lighting-solution-products">{" Lighting solution & products"}</option>
                      <option value="loc-khong-khi">{" Lọc không khí"}</option>
                      <option value="may-lanh">{" Máy lạnh"}</option>
                      <option value="may-loc-nuoc">{" Máy lọc nước"}</option>
                      <option value="may-nuoc-nong">{" Máy nước nóng"}</option>
                      <option value="mep">{" MEP"}</option>
                      <option value="mosaic">{" Mosaic"}</option>
                      <option value="ngoai-that">{" Ngoại thất"}</option>
                      <option value="nhom-kinh">{" Nhôm kính"}</option>
                      <option value="noi-that">{" Nội thất"}</option>
                      <option value="noi-that-ho-boi">{" Nội thất hồ bơi"}</option>
                      <option value="noi-that-lien-tuong">{" Nội thất liền tường"}</option>
                      <option value="noi-that-roi">{" Nội thất rời"}</option>
                      <option value="noi-that-van-phong">{" Nội thất văn phòng"}</option>
                      <option value="phao-chi">{" Phào chỉ"}</option>
                      <option value="phong-xong-hoi">{" Phòng xông hơi"}</option>
                      <option value="phu-kien-bep">{" Phụ kiện bếp"}</option>
                      <option value="phu-kien-cua">{" Phụ kiện cửa"}</option>
                      <option value="phu-kien-tu">{" Phụ kiện tủ"}</option>
                      <option value="rem-cua">{" Rèm cửa"}</option>
                      <option value="rem-nghe-thuat">{" Rèm nghệ thuật"}</option>
                      <option value="san-go">{" Sàn gỗ"}</option>
                      <option value="san-go-ky-thuat">{" Sàn gỗ kỹ thuật"}</option>
                      <option value="san-vuon">{" Sân vườn"}</option>
                      <option value="smarthome">{" Smarthome"}</option>
                      <option value="son-hieu-ung">{" Sơn hiệu ứng"}</option>
                      <option value="thach-cao">{" Thạch cao"}</option>
                      <option value="tham">{" Thảm"}</option>
                      <option value="thang-may">{" Thang máy"}</option>
                      <option value="thiet-bi-bep">{" Thiết bị bếp"}</option>
                      <option value="thiet-bi-cong-nghe">{" Thiết bị công nghệ"}</option>
                      <option value="thiet-bi-nha-bep">{" Thiết bị nhà bếp"}</option>
                      <option value="thiet-bi-phong-tam">{" Thiết bị phòng tắm"}</option>
                      <option value="thiet-bi-ve-sinh">{" Thiết bị vệ sinh"}</option>
                      <option value="tong-thau">{" Tổng thầu"}</option>
                      <option value="tran-xuyen-sang">{" Trần xuyên sáng"}</option>
                      <option value="tu-bep">{" Tủ bếp"}</option>
                      <option value="tuong-kinh">{" Tường kính"}</option>
                      <option value="vach-ngan-khong-gian">{" Vách ngăn không gian"}</option>
                      <option value="van-cong-nghiep">{" Ván công nghiệp"}</option>
                      <option value="van-san-go-tu-nhien">{" Ván sàn gỗ tự nhiên"}</option>
                      <option value="vat-lieu-go">{" Vật liệu gỗ"}</option>
                      <option value="vat-lieu-hoan-thien-be-tong">{" Vật liệu hoàn thiện bê tông"}</option>
                      <option value="vat-lieu-op-ngoai-that">{" Vật liệu ốp ngoại thất"}</option>
                      <option value="vat-lieu-op-tuong">{" Vật liệu ốp tường"}</option>
                      <option value="vat-lieu-tu-nhien">{" Vật liệu tự nhiên"}</option>
                      <option value="vetrite">{" Vetrite"}</option>
                      <option value="vua-chong-tham">{" Vữa & chống thấm"}</option>
                    </select>
                    <select name="project_type" data-taxonomy="project_type" className="form-select supplier-filter-select supplier-select2" data-placeholder="Loại công trình" style={{ width: "220px" }}>
                      <option value="" />
                      <option value="benh-vien">{" Bệnh viện"}</option>
                      <option value="biet-thu">{" Biệt Thự"}</option>
                      <option value="cai-tao">{" Cải Tạo"}</option>
                      <option value="can-ho">{" Căn Hộ"}</option>
                      <option value="can-ho-dich-vu">{" Căn Hộ Dịch Vụ"}</option>
                      <option value="canh-quan">{" Cảnh Quan"}</option>
                      <option value="cong-cong">{" Công Cộng"}</option>
                      <option value="cong-nghiep">{" Công Nghiệp"}</option>
                      <option value="cong-vien">{" Công Viên"}</option>
                      <option value="cua-hang">{" Cửa Hàng"}</option>
                      <option value="dinh-thu">{" Dinh Thự"}</option>
                      <option value="du-lich">{" Du Lịch"}</option>
                      <option value="duplex">{" Duplex"}</option>
                      <option value="giao-duc">{" Giáo Dục"}</option>
                      <option value="home-stay">{" Home Stay"}</option>
                      <option value="hon-hop">{" Hỗn Hợp"}</option>
                      <option value="khach-san">{" Khách Sạn"}</option>
                      <option value="khu-vui-choi">{" Khu Vui Chơi"}</option>
                      <option value="nha-hang">{" Nhà Hàng"}</option>
                      <option value="nha-o">{" Nhà Ở"}</option>
                      <option value="nha-pho">{" Nhà Phố"}</option>
                      <option value="nha-tho">{" Nhà Thờ"}</option>
                      <option value="penthouse">{" Penthouse"}</option>
                      <option value="phong-trung-bay">{" Phòng trưng bày"}</option>
                      <option value="quan-bar">{" Quán Bar"}</option>
                      <option value="quan-ca-phe">{" Quán Cà Phê"}</option>
                      <option value="quan-ruou">{" Quán Rượu"}</option>
                      <option value="rap-chieu-phim">{" Rạp Chiếu Phim"}</option>
                      <option value="spa">{" Spa"}</option>
                      <option value="suc-khoe">{" Sức Khỏe"}</option>
                      <option value="the-thao">{" Thể Thao"}</option>
                      <option value="thu-vien">{" Thư Viện"}</option>
                      <option value="thuong-mai">{" Thương Mại"}</option>
                      <option value="thuong-mai-van-phong">{" Thương Mại & Văn Phòng"}</option>
                      <option value="toa-nha-to-chuc">{" Tòa Nhà Tổ Chức"}</option>
                      <option value="ton-giao">{" Tôn Giáo"}</option>
                      <option value="trang-tri">{" Trang Trí"}</option>
                      <option value="truong-dai-hoc">{" Trường Đại Học"}</option>
                      <option value="truong-hoc">{" Trường học"}</option>
                      <option value="van-hoa">{" Văn Hóa"}</option>
                      <option value="van-phong">{" Văn Phòng"}</option>
                    </select>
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
                <div className="advise_list" id="partner-list-container">
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/482348972_1280410476881515_8843447957931019647_n-300x168.jpg" className="lazyload img-fluid" alt="LYK Lighting" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/lyk-lighting/" target="_blank" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">LYK Lighting</h5>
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
                        <div className="partner_prev_arrow prev_supplier_slider_5597" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_supplier_slider_5597" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="supplier_slider_5597">
                        {DS_ADVISE_GALLERY.map((item, i) => <ItemProjectSlide3 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium mt-3">
                      <li>
                        <span>Cung cấp đèn LED thắp sáng không gian - khơi nguồn cảm hứng</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="https://shop.dezon.vn/wp-content/uploads/2026/07/502458726_122210332232105145_7626877811319241694_n-300x300.jpg" className="lazyload img-fluid" alt="Camila Ceramic" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/camila-ceramic/" target="_blank" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Camila Ceramic</h5>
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
                      <div className="advise_gallery partner-project-slider" id="supplier_slider_40674">
                        {DS_ADVISE_GALLERY_2.map((item, i) => <ItemProjectSlide3 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium mt-3">
                      <li>
                        <span>Cung cấp vật liệu và các giải pháp toàn diện - tối ưu cho công trình</span>
                      </li>
                    </ul>
                  </div>
                  {DS_PARTNER_LIST_CONTAINER.map((item, i) => <ItemAdvise2 key={i} {...item} />)}
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="https://shop.dezon.vn/wp-content/uploads/2026/03/croledlogo-300x300.jpg" className="lazyload img-fluid" alt="Croled" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/croled/" target="_blank" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Croled</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh, Hà Nội"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery_wrapper" style={{ position: "relative" }}>
                      <div className="partner_arrows_container d-flex gap-2 justify-content-end mb-2">
                        <div className="partner_prev_arrow prev_supplier_slider_2018" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <div className="partner_next_arrow next_supplier_slider_2018" style={{ cursor: "pointer" }}>
                          {" "}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                      <div className="advise_gallery partner-project-slider" id="supplier_slider_2018">
                        {DS_ADVISE_GALLERY_3.map((item, i) => <ItemProjectSlide4 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium mt-3">
                      <li>
                        <span>Thiết kế chiếu sáng kiến trúc</span>
                      </li>
                      <li>
                        <span>Cung cấp đèn LED chiếu sáng trong nhà và ngoài trời</span>
                      </li>
                    </ul>
                  </div>
                  {DS_PARTNER_LIST_CONTAINER_2.map((item, i) => <ItemAdvise3 key={i} {...item} />)}
                </div>
                <div id="partner-pagination-container">
                  <div className="j_paging mt-4">
                    <div className="wp-pagenavi" role="navigation">
                      <span aria-current="page" className="current">1</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/nha-cung-cap/ho-chi-minh/page/2/">2</a>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/nha-cung-cap/ho-chi-minh/page/3/">3</a>
                      {" "}
                      <a className="nextpostslink" href="https://dezon.vn/nha-cung-cap/ho-chi-minh/page/2/">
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
      <style>{".dz-onpage{max-width:1200px;margin:48px auto 8px;padding:0 15px;color:#111}\n.dz-onpage h2{font-size:28px;font-weight:600;margin:32px 0 12px;line-height:1.3}\n.dz-onpage h3{font-size:19px;font-weight:600;margin:22px 0 10px}\n.dz-onpage p{font-size:16px;line-height:1.75;margin:0 0 12px;color:#333}\n.dz-onpage ul{margin:0 0 14px;padding-left:20px}\n.dz-onpage li{font-size:16px;line-height:1.9;color:#333}\n.dz-onpage a{color:#094BF4;text-decoration:none}\n.dz-onpage a:hover{text-decoration:underline}\n.dz-onpage .dz-onpage-faq p{margin-bottom:16px}\n@media(max-width:767px){.dz-onpage h2{font-size:23px}.dz-onpage{margin-top:32px}}"}</style>
      <section className="dz-onpage">
        <h2>Nhà cung cấp vật liệu xây dựng tại TP.HCM</h2>
        <p>
          {"Dezon đang có "}
          <strong>85 nhà cung cấp</strong>
          {" vật liệu, nội thất và thiết bị công trình đặt tại TP.HCM. Mỗi hồ sơ gồm danh mục sản phẩm, thông số kỹ thuật và công trình đã tham gia — đối chiếu được trước khi hỏi giá."}
        </p>
        <h3>Nhóm hàng có nhiều nhà cung cấp nhất tại TP.HCM</h3>
        <ul>
          {DS_MUC_LI_2.map((item, i) => <MucLi2 key={i} {...item} />)}
        </ul>
        <h3>Nhà cung cấp theo khu vực</h3>
        <ul>
          {DS_MUC_LI_3.map((item, i) => <MucLi2 key={i} {...item} />)}
        </ul>
        <h2>Câu hỏi thường gặp</h2>
        <div className="dz-onpage-faq">
          <h3>Dezon có bao nhiêu nhà cung cấp tại TP.HCM?</h3>
          <p>
            85 nhà cung cấp vật liệu, nội thất và thiết bị công trình có hồ sơ tại TP.HCM, xem được danh mục sản phẩm và công trình đã tham gia.
          </p>
          <h3>Xem thông số sản phẩm và báo giá ở đâu?</h3>
          <p>
            Mỗi hồ sơ nhà cung cấp dẫn sang trang sản phẩm trên shop.dezon.vn, nơi có thông số kỹ thuật, catalogue và đầu mối liên hệ để hỏi giá.
          </p>
          <h3>Nhà cung cấp trên Dezon đã tham gia công trình nào?</h3>
          <p>
            Hồ sơ liệt kê các dự án thực tế mà nhà cung cấp đã cấp vật tư, mở ra xem được ảnh hoàn thiện và đơn vị thiết kế – thi công.
          </p>
        </div>
      </section>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fnha-cung-cap%2Fho-chi-minh%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fnha-cung-cap%2Fho-chi-minh%2F"} rel="nofollow" data-dz-acctpop-go="">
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
