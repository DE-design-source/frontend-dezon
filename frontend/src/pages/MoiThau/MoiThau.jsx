// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /moi-thau/ (bản gốc: html/moi-thau/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_BIDDING_ITEM, DS_WRAP_PRICES, DS_WRAP_INPUT, DS_WRAP_INPUT_2 } from '../../data/moiThauData'
import BiddingItem from '../../components/ui/BiddingItem'
import FormCheck from '../../components/ui/FormCheck'
import BoxInput from './components/BoxInput'
import BoxInput2 from './components/BoxInput2'

export default function MoiThau() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <section className="list-project-bidding">
        <div className="heading-bidding">
          <div className="container">
            <div className="dz-bid-head">
              <h1 className="fs-36 fw-600 dz-bid-title">Dự án đang mời thầu</h1>
              {" "}
              <button type="button" className="dz-bid-add" id="dz-bid-add">
                {" "}
                <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2.5v11M2.5 8h11" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                {" Thêm dự án "}
              </button>
            </div>
            <style>{".dz-bid-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:40px}\n            .dz-bid-head .dz-bid-title{margin:0;text-align:left}\n            .dz-bid-add{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 20px;border:none;border-radius:999px;background:linear-gradient(90deg,#4aa3f2 0%,#1f5ff0 100%);font-family:'Be Vietnam Pro',system-ui,sans-serif;font-size:15px;font-weight:600;color:#fff;cursor:pointer;white-space:nowrap;transition:filter .15s,box-shadow .15s}\n            .dz-bid-add:hover{filter:brightness(1.05);box-shadow:0 4px 14px rgba(61,123,245,.3)}\n            .dz-bid-add svg{flex-shrink:0}\n            @media (max-width:575px){.dz-bid-head{margin-bottom:24px}.dz-bid-add{width:100%;justify-content:center}}"}</style>
            <form method="GET" action="/du-an-moi-thau/" id="bidding-filter-form">
              <div className="filter-heading">
                <div className="row">
                  <div className="col-lg-7 col-md-5">
                    <div className="search-bidding mb-md-0 mb-3">
                      {" "}
                      <input type="text" name="bidding_s" placeholder="Số thông báo mời thầu hoặc tên gói thầu" />
                    </div>
                  </div>
                  <div className="col-lg-5 col-md-7">
                    <div className="date-filter-wrap">
                      <div className="date-bidding">
                        {" "}
                        <span className="date-text">Từ ngày</span>
                        <div>
                          {" "}
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8 4H16V2H18V4H19C19.5304 4 20.0391 4.21071 20.4142 4.58579C20.7893 4.96086 21 5.46957 21 6V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4H6V2H8V4ZM5 8V20H19V8H5ZM7 11H9V13H7V11ZM11 11H13V13H11V11ZM15 11H17V13H15V11ZM15 15H17V17H15V15ZM11 15H13V17H11V15ZM7 15H9V17H7V15Z" fill="#989898" />
                          </svg>
                        </div>
                        {" "}
                        <input className="dateInput" type="date" name="date_from" id="filter_date_from" />
                      </div>
                      <div style={{ margin: "0 21px" }}>
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="24" viewBox="0 0 12 24" fill="none">
                          <path fillRule="evenodd" clipRule="evenodd" d="M10.1569 12.711L4.49994 18.368L3.08594 16.954L8.03594 12.004L3.08594 7.054L4.49994 5.64L10.1569 11.297C10.3444 11.4845 10.4497 11.7388 10.4497 12.004C10.4497 12.2692 10.3444 12.5235 10.1569 12.711Z" fill="#989898" />
                        </svg>
                      </div>
                      <div className="date-bidding">
                        {" "}
                        <span className="date-text">Đến ngày</span>
                        <div>
                          {" "}
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8 4H16V2H18V4H19C19.5304 4 20.0391 4.21071 20.4142 4.58579C20.7893 4.96086 21 5.46957 21 6V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V6C3 5.46957 3.21071 4.96086 3.58579 4.58579C3.96086 4.21071 4.46957 4 5 4H6V2H8V4ZM5 8V20H19V8H5ZM7 11H9V13H7V11ZM11 11H13V13H11V11ZM15 11H17V13H15V11ZM15 15H17V17H15V15ZM11 15H13V17H11V15ZM7 15H9V17H7V15Z" fill="#989898" />
                          </svg>
                        </div>
                        {" "}
                        <input className="dateInput" type="date" name="date_to" id="filter_date_to" />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="filter-selects">
                      <div className="select-box">
                        <select defaultValue={"Địa điểm"} name="location" data-dz-raw-onchange="this.form.submit()">
                          <option disabled>Địa điểm</option>
                          <option value="an-giang">An Giang</option>
                          <option value="ba-ria-vung-tau">Bà Rịa - Vũng Tàu</option>
                          <option value="bac-giang">Bắc Giang</option>
                          <option value="bac-ninh">Bắc Ninh</option>
                          <option value="binh-dinh">Bình Định</option>
                          <option value="binh-duong">Bình Dương</option>
                          <option value="binh-thuan">Bình Thuận</option>
                          <option value="ca-mau">Cà Mau</option>
                          <option value="can-tho">Cần Thơ</option>
                          <option value="da-nang">Đà Nẵng</option>
                          <option value="dak-lak">Đắk Lắk</option>
                          <option value="dien-bien">Điện Biên</option>
                          <option value="dong-nai">Đồng Nai</option>
                          <option value="dong-thap">Đồng Tháp</option>
                          <option value="gia-lai">Gia Lai</option>
                          <option value="ha-long">Hạ Long</option>
                          <option value="ha-noi">Hà Nội</option>
                          <option value="ha-tinh">Hà Tĩnh</option>
                          <option value="hai-duong">Hải Dương</option>
                          <option value="hai-phong">Hải Phòng</option>
                          <option value="hau-giang">Hậu Giang</option>
                          <option value="hoi-an">Hội An</option>
                          <option value="hue">Huế</option>
                          <option value="hung-yen">Hưng Yên</option>
                          <option value="khanh-hoa">Khánh Hòa</option>
                          <option value="kon-tum">Kon Tum</option>
                          <option value="lam-dong">Lâm Đồng</option>
                          <option value="long-an">Long An</option>
                          <option value="my-tho">Mỹ Tho</option>
                          <option value="nghe-an">Nghệ An</option>
                          <option value="nha-trang">Nha Trang</option>
                          <option value="ninh-binh">Ninh Bình</option>
                          <option value="phan-rang">Phan Rang</option>
                          <option value="phan-thiet">Phan Thiết</option>
                          <option value="phu-tho">Phú Thọ</option>
                          <option value="phu-yen">Phú Yên</option>
                          <option value="quang-binh">Quảng Bình</option>
                          <option value="quang-ninh">Quảng Ninh</option>
                          <option value="soc-trang">Sóc Trăng</option>
                          <option value="son-la">Sơn La</option>
                          <option value="tay-ninh">Tây Ninh</option>
                          <option value="thai-nguyen">Thái Nguyên</option>
                          <option value="thanh-hoa">Thanh Hóa</option>
                          <option value="tien-giang">Tiền Giang</option>
                          <option value="tp-da-nang">TP. Đà Nẵng</option>
                          <option value="tp-ho-chi-minh">TP. Hồ Chí Minh</option>
                          <option value="tra-vinh">Trà Vinh</option>
                          <option value="vinh">Vinh</option>
                          <option value="vinh-phuc">Vĩnh Phúc</option>
                        </select>
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none">
                          <path d="M4.76318 6.75L9.52632 0H4.3869e-05L4.76318 6.75Z" fill="#D9D9D9" />
                        </svg>
                      </div>
                      <div className="select-box">
                        <select defaultValue={"Hạng mục"} name="category" data-dz-raw-onchange="this.form.submit()">
                          <option disabled>Hạng mục</option>
                          <option value="biet-thu">Biệt thự</option>
                          <option value="cung-cap-thiet-bi">Cung cấp thiết bị</option>
                          <option value="nha-pho">Nhà phố</option>
                          <option value="thi-cong">Thi công</option>
                          <option value="thiet-ke">Thiết kế</option>
                          <option value="thiet-ke-thi-cong-tron-goi">Thiết kế thi công trọn gói</option>
                        </select>
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none">
                          <path d="M4.76318 6.75L9.52632 0H4.3869e-05L4.76318 6.75Z" fill="#D9D9D9" />
                        </svg>
                      </div>
                      <div className="select-box">
                        <select defaultValue={"Trạng thái"} name="status" data-dz-raw-onchange="this.form.submit()">
                          <option disabled>Trạng thái</option>
                          <option value="da-thong-bao-ket-qua">Đã thông báo kết quả</option>
                          <option value="dang-moi-thau">Đang mời thầu</option>
                          <option value="sap-mo-thau">Sắp mở thầu</option>
                        </select>
                        {" "}
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none">
                          <path d="M4.76318 6.75L9.52632 0H4.3869e-05L4.76318 6.75Z" fill="#D9D9D9" />
                        </svg>
                      </div>
                      <div className="filter-price">
                        {" "}
                        <a data-bs-toggle="modal" href="#popup_price">
                          {" "}
                          <span className="cl-black fw-500">Giá trị gói thầu</span>
                          {" "}
                          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="7" viewBox="0 0 10 7" fill="none">
                            <path d="M4.76318 6.75L9.52632 0H4.3869e-05L4.76318 6.75Z" fill="#D9D9D9" />
                          </svg>
                          {" "}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {" "}
              <input type="hidden" name="price_min" id="hidden_price_min" value="" />
              {" "}
              <input type="hidden" name="price_max" id="hidden_price_max" value="" />
            </form>
          </div>
        </div>
        <div className="project_bidding">
          <div className="container">
            <div className="row g-md-4">
              {DS_BIDDING_ITEM.map((item, i) => <BiddingItem key={i} {...item} />)}
            </div>
            <div className="d-flex justify-content-center">
              <div className="j_paging mt-md-5">
                <div className="wp-pagenavi" role="navigation">
                  {" "}
                  <span aria-current="page" className="page-numbers current">1</span>
                  {" "}
                  <a className="page-numbers" href="https://dezon.vn/moi-thau/page/2/">2</a>
                  {" "}
                  <a className="next page-numbers" href="https://dezon.vn/moi-thau/page/2/">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="modal fade" id="popup_price" aria-hidden="true" aria-labelledby="popup_priceLabel" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {" "}
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            <h5 className="text-center fs-15 fw-500 py-3">Khoảng giá</h5>
            <div className="wrap_prices">
              <div className="price-typing">
                <div className="price-type">
                  <p className="mb-0 fs-12 fw-500">Giá thấp nhất</p>
                  {" "}
                  <input type="text" id="lowestPrice" placeholder="Từ" />
                </div>
                <noscript />
                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload mb-2 mx-2" alt="" />
                <div className="price-type">
                  <p className="mb-0 fs-12 fw-500">Giá cao nhất</p>
                  {" "}
                  <input type="text" id="maxPrice" placeholder="Đến" />
                </div>
              </div>
              <div className="slider mt-3">
                <div className="progress" />
              </div>
              <div className="range-input mb-3">
                {" "}
                <input type="range" className="range-min" min="1" max="100000000000" defaultValue="0" step="1000000" />
                {" "}
                <input type="range" className="range-max" min="0" max="100000000000" defaultValue="50000000000" step="1000000" />
              </div>
              <div className="form-check">
                {" "}
                <input className="form-check-input" type="radio" name="radioPrice" id="price-1" data-min="" data-max="" defaultChecked />
                {" "}
                <label className="form-check-label" htmlFor="price-1">Tất cả khoảng giá</label>
              </div>
              {DS_WRAP_PRICES.map((item, i) => <FormCheck key={i} {...item} />)}
            </div>
            <div className="btn-filter">
              <div className="btn-reset">
                {" "}
                <a href="#" className="fs-12 fw-bold cl-black" id="btn-price-reset">Đặt lại</a>
              </div>
              <div>
                {" "}
                <button className="btn-apply" id="btn-price-apply">Áp dụng</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="popup_bidding" style={{ display: "none" }}>
        <div className="wrap-form-content">
          {" "}
          <span className="close-bidding">✕</span>
          <div className="intro">
            <noscript />
            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1.png" className="lazyload logo-bidding" alt="Dezon" />
            <h5 className="fw-500 text-center">Thông tin mời thầu</h5>
            <p style={{ color: "#7b7b7b", fontSize: "18px" }} className="mb-0 text-center">
              Nhập thông tin để mời thầu trên Dezon
            </p>
          </div>
          <div className="box_form">
            <div className="tag-form active">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Thông tin khách hàng</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/close-form.png" className="lazyload close-form" alt="" />
                    {" "}
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/open-form.png" className="lazyload open-form" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input">
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">
                    Tên khách hàng / Chủ đầu tư:
                    <span className="ms-1" style={{ color: "red" }}>*</span>
                  </p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="customer_name" className="form-control" placeholder="Nhập tên khách hàng" defaultValue="" />
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Email:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="email" name="email" className="form-control" placeholder="example@email.com" defaultValue="" />
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">
                    Số điện thoại:
                    <span className="ms-1" style={{ color: "red" }}>*</span>
                  </p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="tel" name="phone" className="form-control" placeholder="0xxxxxxxxx" defaultValue="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_form">
            <div className="tag-form">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Thông tin mời thầu</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/close-form.png" className="lazyload close-form" alt="" />
                    {" "}
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/open-form.png" className="lazyload open-form" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input" style={{ display: "none" }}>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Tên dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="project_name" className="form-control" placeholder="Nhập tên dự án" />
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Loại hình dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="project_type" className="form-control">
                      <option value="">Chọn loại hình</option>
                      <option value="can_ho">Căn hộ</option>
                      <option value="penthouse">Duplex / Penthouse</option>
                      <option value="nha_pho">Nhà phố</option>
                      <option value="biet_thu">Biệt thự</option>
                      <option value="khach_san">Khách sạn</option>
                      <option value="resort">Resort</option>
                      <option value="can_ho_dich_vu">Căn hộ dịch vụ</option>
                      <option value="van_phong">Văn phòng</option>
                      <option value="showroom">Showroom / Cửa hàng bán lẻ</option>
                      <option value="nha_hang">Nhà hàng / Quán cà phê / Bar</option>
                      <option value="spa_gym">Spa / Salon / Phòng gym</option>
                      <option value="truong_hoc">Trường học / Trung tâm đào tạo</option>
                      <option value="phong_kham">Phòng khám / Nha khoa</option>
                      <option value="nha_lien_ke">Nhà liền kề / Shophouse</option>
                      <option value="chung_cu_mini">Chung cư mini / Officetel</option>
                      <option value="homestay">Homestay / Nhà nghỉ dưỡng</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Giá trị dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="project_value" className="form-control" placeholder="VD: 5,000,000,000" />
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Tỉnh/ thành phố:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="province" className="form-control">
                      <option value="">Chọn tỉnh/ thành phố</option>
                      <option value="An Giang">An Giang</option>
                      <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
                      <option value="Bắc Giang">Bắc Giang</option>
                      <option value="Bắc Ninh">Bắc Ninh</option>
                      <option value="Bình Định">Bình Định</option>
                      <option value="Bình Dương">Bình Dương</option>
                      <option value="Bình Thuận">Bình Thuận</option>
                      <option value="Cà Mau">Cà Mau</option>
                      <option value="Cần Thơ">Cần Thơ</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Đắk Lắk">Đắk Lắk</option>
                      <option value="Điện Biên">Điện Biên</option>
                      <option value="Đồng Nai">Đồng Nai</option>
                      <option value="Đồng Tháp">Đồng Tháp</option>
                      <option value="Gia Lai">Gia Lai</option>
                      <option value="Hạ Long">Hạ Long</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Hà Tĩnh">Hà Tĩnh</option>
                      <option value="Hải Dương">Hải Dương</option>
                      <option value="Hải Phòng">Hải Phòng</option>
                      <option value="Hậu Giang">Hậu Giang</option>
                      <option value="Hội An">Hội An</option>
                      <option value="Huế">Huế</option>
                      <option value="Hưng Yên">Hưng Yên</option>
                      <option value="Khánh Hòa">Khánh Hòa</option>
                      <option value="Kon Tum">Kon Tum</option>
                      <option value="Lâm Đồng">Lâm Đồng</option>
                      <option value="Long An">Long An</option>
                      <option value="Mỹ Tho">Mỹ Tho</option>
                      <option value="Nghệ An">Nghệ An</option>
                      <option value="Nha Trang">Nha Trang</option>
                      <option value="Ninh Bình">Ninh Bình</option>
                      <option value="Phan Rang">Phan Rang</option>
                      <option value="Phan Thiết">Phan Thiết</option>
                      <option value="Phú Thọ">Phú Thọ</option>
                      <option value="Phú Yên">Phú Yên</option>
                      <option value="Quảng Bình">Quảng Bình</option>
                      <option value="Quảng Ninh">Quảng Ninh</option>
                      <option value="Sóc Trăng">Sóc Trăng</option>
                      <option value="Sơn La">Sơn La</option>
                      <option value="Tây Ninh">Tây Ninh</option>
                      <option value="Thái Nguyên">Thái Nguyên</option>
                      <option value="Thanh Hóa">Thanh Hóa</option>
                      <option value="Tiền Giang">Tiền Giang</option>
                      <option value="TP. Đà Nẵng">TP. Đà Nẵng</option>
                      <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Trà Vinh">Trà Vinh</option>
                      <option value="Vinh">Vinh</option>
                      <option value="Vĩnh Phúc">Vĩnh Phúc</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Hạng mục mời thầu:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="bid_category" className="form-control">
                      <option value="">Chọn hạng mục</option>
                      <option value="Biệt thự">Biệt thự</option>
                      <option value="Cung cấp thiết bị">Cung cấp thiết bị</option>
                      <option value="Nhà phố">Nhà phố</option>
                      <option value="Thi công">Thi công</option>
                      <option value="Thiết kế">Thiết kế</option>
                      <option value="Thiết kế thi công trọn gói">Thiết kế thi công trọn gói</option>
                    </select>
                  </div>
                </div>
              </div>
              {DS_WRAP_INPUT.map((item, i) => <BoxInput key={i} {...item} />)}
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">File đính kèm:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field file-select">
                    {" "}
                    <span className="name-file" />
                    {" "}
                    <input type="file" name="attachment_file[]" className="form-control" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.rar,.ppt,.pptx" />
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Ảnh đính kèm:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field file-select">
                    {" "}
                    <span className="name-file" />
                    {" "}
                    <input type="file" name="attachment_image[]" className="form-control" multiple accept="image/*" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_form">
            <div className="tag-form">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Tiến độ dự án</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/close-form.png" className="lazyload close-form" alt="" />
                    {" "}
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/open-form.png" className="lazyload open-form" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input" style={{ display: "none" }}>
              {DS_WRAP_INPUT_2.map((item, i) => <BoxInput2 key={i} {...item} />)}
            </div>
          </div>
          <div className="btn-send">
            {" "}
            <button type="button">GỬI THÔNG TIN MỜI THẦU</button>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmoi-thau%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmoi-thau%2F"} rel="nofollow" data-dz-acctpop-go="">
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
