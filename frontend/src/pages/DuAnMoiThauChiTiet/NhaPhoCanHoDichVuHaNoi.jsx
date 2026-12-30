// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/ (bản gốc: html/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MENU_BIDDING, DS_SLIDER_BREAKCRUMB, DS_INFOR_ELE, DS_INFOR_ELE_2, DS_INFOR_ELE_3, DS_BIDDING_IMAGE_LIST, DS_DZJB_FIELDSET } from '../../data/nhaPhoCanHoDichVuHaNoiData'
import ScrollLink from './components/ScrollLink'
import ItemBreakcrumb from './components/ItemBreakcrumb'
import InforEle from './components/InforEle'
import ImageItemAnim from './components/ImageItemAnim'
import DzjbRow from './components/DzjbRow'

export default function NhaPhoCanHoDichVuHaNoi() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div id="jbreadcrumb" className="fs-18 py-3">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="breadcrumb-container">
                <span>
                  <span>
                    <a href="/">Trang Chủ</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span>
                    <a href="/moi-thau/">Dự án mời thầu</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span className="breadcrumb_last" aria-current="page">Nhà phố Căn hộ dịch vụ – Hà Nội</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="supplier_page bidding-detail-head">
        <div className="supplier_header">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="brand_intro">
                  <div className="row">
                    <div className="col-md-10 col-9">
                      <div>
                        <h1 className="mb-1 fw-700 cl-black dz-bid-title" style={{ fontSize: "26px", lineHeight: "1.3" }}>
                          Nhà phố Căn hộ dịch vụ – Hà Nội
                        </h1>
                        <p className="mb-2 fw-500" style={{ color: "#1E1F24", fontSize: "14px" }}>Dự án đang mời thầu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-column align-items-md-end mt-md-0 mt-3">
                  <div>
                    <div className="mb-3">
                      <p className="cl-gray-2 mb-1 fs-12 fs-14-mb">
                        {"Thời điểm đóng thầu: "}
                        <span className="cl-black fw-600">26/02/2027</span>
                      </p>
                      <p className="cl-gray-2 mb-1 fs-12 fs-14-mb">
                        {"Còn lại: "}
                        <span className="cl-black fw-600">59 ngày 0 giờ 0 phút</span>
                      </p>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="btn-join-bidding me-2">
                        {" "}
                        <a className="fw-600" href="">Tham gia gói thầu</a>
                      </div>
                      <div className="btn-style">
                        {" "}
                        <a href="#" className="dz-bid-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/08/1785241587978_2902906229971832421_g9073139208884926662_3c44ac53a379f6b581e8aa46b3f1f72d-472x1024.jpg" data-fav-thumb="/wp-content/uploads/2026/08/1785241587978_2902906229971832421_g9073139208884926662_3c44ac53a379f6b581e8aa46b3f1f72d-472x1024.jpg" data-fav-title="Nhà phố Căn hộ dịch vụ – Hà Nội" data-fav-url="/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/" aria-label="Lưu dự án mời thầu" title="Lưu dự án mời thầu">
                          {" "}
                          <svg className="dz-heart-v2" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="none" stroke="#1E1F24" strokeWidth="2.3" />
                          </svg>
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
        <div className="supplier_menu">
          <div className="container">
            <ul className="d-lg-flex d-none menu-bidding">
              <li className="current-menu-item">
                <a className="scroll-link" href="#infor">Thông tin</a>
              </li>
              {DS_MENU_BIDDING.map((item, i) => <ScrollLink key={i} {...item} />)}
            </ul>
            <div className="d-lg-none d-block">
              <div className="slider_breakcrumb menu-bidding-mb">
                {DS_SLIDER_BREAKCRUMB.map((item, i) => <ItemBreakcrumb key={i} {...item} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="desc-supp section-padding pb-5" id="infor">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="sticky-top sticky-intro-label">
                {" "}
                <span className="fs-18 fw-bold">Thông tin</span>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="row justify-content-between">
                <div className="col-xl-4 col-md-6 col-6">
                  <div className="infor-ele mb-2">
                    <div className="row">
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 fw-500">Tên khách hàng</p>
                      </div>
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 cl-gray-2">Mr. T</p>
                      </div>
                    </div>
                  </div>
                  <div className="infor-ele mb-2">
                    <div className="row">
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 fw-500">Số điện thoại</p>
                      </div>
                      <div className="col-md-6">
                        {" "}
                        <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an-moi-thau%2Fnha-pho-can-ho-dich-vu-ha-noi%2F"} className="text-primary fw-500" style={{ fontSize: "13px" }}>
                          Đăng nhập để xem
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="infor-ele mb-2">
                    <div className="row">
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 fw-500">Mã số dự án</p>
                      </div>
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 cl-gray-2">DEZON-XX-048235</p>
                      </div>
                    </div>
                  </div>
                  <div className="infor-ele mb-2">
                    <div className="row">
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 fw-500">Loại hình dự án</p>
                      </div>
                      <div className="col-md-6">
                        <p className="mb-0 fs-15 cl-gray-2">can_ho_dich_vu</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-md-6 col-6">
                  {DS_INFOR_ELE.map((item, i) => <InforEle key={i} {...item} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="desc-supp section-padding pb-5" id="overview">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="sticky-top sticky-intro-label">
                {" "}
                <span className="fs-18 fw-bold">Tổng quan</span>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="row justify-content-between">
                <div className="col-xl-4 col-md-6 col-6">
                  {DS_INFOR_ELE_2.map((item, i) => <InforEle key={i} {...item} />)}
                </div>
                <div className="col-xl-4 col-md-6 col-6">
                  {DS_INFOR_ELE_3.map((item, i) => <InforEle key={i} {...item} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="document_tt section-padding pb-5" id="file-attached">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="sticky-top sticky-intro-label">
                {" "}
                <span className="fs-18 fw-bold">File đính kèm</span>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="row" id="bidding-file-list">
                <div className="col-12">
                  <p className="cl-gray-2">Chưa có file đính kèm nào.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="figure_tt section-padding pb-5" id="image-attached">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="sticky-top sticky-intro-label">
                {" "}
                <span className="fs-18 fw-bold">Hình ảnh đính kèm</span>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="row g-3" id="bidding-image-list">
                {DS_BIDDING_IMAGE_LIST.map((item, i) => <ImageItemAnim key={i} {...item} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="document_tt section-padding pb-5" id="result">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 mb-4 mb-lg-0">
              <div className="sticky-top sticky-intro-label">
                {" "}
                <span className="fs-18 fw-bold">Thông báo kết quả</span>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="d-flex align-items-center gap-2">
                <p className="mb-0 cl-gray-2">Chưa có thông báo kết quả.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{"@media (max-width: 767.98px) {\n    .file-hidden-mobile { display: none; }\n}"}</style>
      <style>{"/* File ẩn theo breakpoint */\n@media (min-width: 768px) {\n    /* Desktop: ẩn các item vượt 12, hiện khi không còn class */\n    .file-extra-desktop { display: none; }\n    /* Mobile extra không ảnh hưởng desktop */\n    .file-extra-mobile:not(.file-extra-desktop) { display: block !important; }\n}\n@media (max-width: 767.98px) {\n    /* Mobile: ẩn các item vượt 5 */\n    .file-extra-mobile { display: none !important; }\n    /* Desktop extra không ảnh hưởng mobile — chúng cũng là mobile-extra nếu > 5 */\n}"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an-moi-thau%2Fnha-pho-can-ho-dich-vu-ha-noi%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an-moi-thau%2Fnha-pho-can-ho-dich-vu-ha-noi%2F"} rel="nofollow" data-dz-acctpop-go="">
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
      <style>{".dz-acctpop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}\n.dz-acctpop[hidden]{display:none;}\n.dz-acctpop__overlay{position:absolute;inset:0;background:rgba(10,10,10,.55);opacity:0;transition:opacity .25s ease;}\n.dz-acctpop__card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease;font-family:inherit;}\n.dz-acctpop.is-open .dz-acctpop__overlay{opacity:1;}\n.dz-acctpop.is-open .dz-acctpop__card{transform:none;opacity:1;}\n.dz-acctpop__close{position:absolute;top:12px;right:16px;border:0;background:transparent;font-size:26px;line-height:1;color:#9a9a9a;cursor:pointer;padding:4px;}\n.dz-acctpop__close:hover{color:#0a0a0a;}\n/* Logo GỐC Dezon (SVG) thay vì chữ \"DEZON\" — deck UxUi S13 */\n.dz-acctpop__logo{margin-bottom:18px;line-height:0;}\n.dz-acctpop__logo img{height:26px;width:auto;display:inline-block;}\n.dz-acctpop__title{font-size:22px;font-weight:700;color:#0a0a0a;margin:0 0 10px;}\n.dz-acctpop__desc{font-size:15px;line-height:1.5;color:#555;margin:0 0 22px;}\n.dz-acctpop__cta{display:block;width:100%;background:#0a0a0a;color:#fff;font-weight:600;font-size:16px;padding:13px 16px;border-radius:999px;text-decoration:none;transition:background .2s ease;}\n.dz-acctpop__cta:hover{background:#000;color:#fff;}\n.dz-acctpop__login{margin-top:16px;font-size:14px;color:#555;}\n.dz-acctpop__login a{color:#0a0a0a;font-weight:600;text-decoration:underline;}\n@media (max-width:420px){.dz-acctpop__card{padding:30px 22px 24px;}}\n/* 28/10: trên điện thoại hộp giữa màn che gần hết nội dung (màn 375px, hộp rộng tới 420px).\n   Đổi thành DẢI DƯỚI ĐÁY: nội dung phía trên vẫn đọc được, lớp mờ nhạt hơn và không chặn\n   thao tác. Giữ nguyên kiểu hộp giữa màn trên máy tính. */\n@media (max-width:640px){\n  .dz-acctpop{align-items:flex-end;padding:0;}\n  .dz-acctpop__overlay{background:rgba(10,10,10,.22);pointer-events:none;}\n  .dz-acctpop__card{max-width:none;border-radius:18px 18px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));\n    text-align:left;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(100%);}\n  .dz-acctpop.is-open .dz-acctpop__card{transform:none;}\n  .dz-acctpop__logo{margin-bottom:10px;}\n  .dz-acctpop__logo img{height:22px;}\n  .dz-acctpop__title{font-size:18px;margin:0 0 6px;}\n  .dz-acctpop__desc{font-size:14px;margin:0 0 14px;}\n  .dz-acctpop__cta{padding:12px 16px;font-size:15px;}\n  .dz-acctpop__login{margin-top:10px;font-size:13px;}\n  .dz-acctpop__close{top:10px;right:12px;font-size:24px;}\n}"}</style>
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-jb-css">{".dzjb-mask{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.45);display:none;}\n.dzjb-mask.is-open{display:block;}\n.dzjb-box{position:fixed;z-index:99999;top:50%;left:50%;transform:translate(-50%,-50%);\n  width:min(480px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow:auto;\n  background:#fff;border-radius:14px;padding:28px 26px 24px;box-shadow:0 20px 60px rgba(0,0,0,.25);display:none;}\n.dzjb-box.is-open{display:block;}\n.dzjb-close{position:absolute;top:12px;right:14px;background:none;border:0;font-size:24px;line-height:1;cursor:pointer;color:#666;}\n.dzjb-close:hover{color:#000;}\n.dzjb-logo{display:block;margin:0 auto 14px;height:26px;}\n.dzjb-title{margin:0 0 4px;text-align:center;font-size:21px;font-weight:700;color:#111;}\n.dzjb-sub{margin:0 0 20px;text-align:center;font-size:14px;color:#777;}\n.dzjb-fieldset{border:1px solid #e4e4e4;border-radius:10px;padding:16px 16px 6px;margin:0 0 18px;}\n.dzjb-legend{font-size:15px;font-weight:600;color:#111;margin:0 0 12px;}\n.dzjb-row{display:flex;align-items:center;gap:12px;margin-bottom:12px;}\n/* deck UxUi 07/09 (slide mới): dấu * bị rớt xuống một mình ở dòng hai vì ô nhãn chỉ\n   rộng 40%. Dùng khoảng trắng không ngắt ngay trước dấu * (xem phần HTML) để nó luôn\n   dính với chữ cuối; nới ô nhãn thêm chút cho câu dài nhất đỡ phải xuống dòng. */\n.dzjb-row label{flex:0 0 44%;font-size:13px;color:#333;}\n.dzjb-row label .req{color:#d33;}\n.dzjb-row input{flex:1;min-width:0;padding:9px 11px;border:1px solid #dcdcdc;border-radius:7px;font-size:14px;}\n.dzjb-row input:focus{outline:none;border-color:#111;}\n.dzjb-hp{position:absolute!important;left:-9999px!important;}\n.dzjb-submit{display:block;width:100%;padding:12px;border:0;border-radius:8px;background:#111;color:#fff;\n  font-size:15px;font-weight:600;cursor:pointer;}\n.dzjb-submit:hover{background:#000;}\n.dzjb-submit[disabled]{opacity:.6;cursor:default;}\n.dzjb-msg{margin:12px 0 0;font-size:14px;text-align:center;}\n.dzjb-msg.err{color:#d33;}\n.dzjb-msg.ok{color:#1a7f4b;}\n@media (max-width:520px){.dzjb-row{flex-direction:column;align-items:stretch;gap:6px;}.dzjb-row label{flex:none;}}"}</style>
      <div className="dzjb-mask" id="dzjb-mask" />
      <div className="dzjb-box" id="dzjb-box" role="dialog" aria-modal="true" aria-labelledby="dzjb-title">
        {" "}
        <button type="button" className="dzjb-close" id="dzjb-close" aria-label="Đóng">×</button>
        {" "}
        <noscript />
        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dzjb-logo" data-src="/wp-content/uploads/2026/03/Dezon-2026-SVG-black.svg" alt="Dezon" />
        <p className="dzjb-title" id="dzjb-title">Đăng ký tham gia gói thầu</p>
        <p className="dzjb-sub">Điền thông tin để tham gia gói thầu này</p>
        <form id="dzjb-form" noValidate>
          <div className="dzjb-fieldset">
            <p className="dzjb-legend">Thông tin nhà thầu</p>
            {DS_DZJB_FIELDSET.map((item, i) => <DzjbRow key={i} {...item} />)}
            {" "}
            <input type="text" className="dzjb-hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          </div>
          {" "}
          <button type="submit" className="dzjb-submit">Gửi thông tin</button>
          <p className="dzjb-msg" id="dzjb-msg" role="status" />
        </form>
      </div>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
      <style id="dz-bq-css">{"/* nút đứng cạnh \"Tham gia gói thầu\", cùng chiều cao 40px (đo trên trang thật 16/09) */\n.btn-ask-bidding a{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:8px 22px;\n  border:1px solid #1E1F24;border-radius:8px;background:#fff;color:#1E1F24;font-size:14px;font-weight:600;\n  text-decoration:none;white-space:nowrap;transition:background .15s,color .15s;}\n.btn-ask-bidding a:hover{background:#1E1F24;color:#fff;}\n@media (max-width:420px){.btn-ask-bidding a{padding:8px 14px;}}\n.dzbq-mask{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.45);display:none;}\n.dzbq-mask.is-open,.dzbq-box.is-open{display:block;}\n.dzbq-box{position:fixed;z-index:99999;top:50%;left:50%;transform:translate(-50%,-50%);width:min(520px,calc(100vw - 32px));\n  max-height:calc(100vh - 48px);overflow:auto;background:#fff;border-radius:18px;padding:28px 26px 24px;\n  box-shadow:0 20px 60px rgba(0,0,0,.25);display:none;}\n.dzbq-close{position:absolute;top:12px;right:14px;background:none;border:0;font-size:24px;line-height:1;cursor:pointer;color:#666;}\n.dzbq-logo{display:block;margin:0 auto 14px;height:26px;}\n.dzbq-title{margin:0 0 4px;text-align:center;font-size:22px;font-weight:700;color:#111;}\n.dzbq-sub{margin:0 0 20px;text-align:center;font-size:13px;color:#777;}\n.dzbq-fieldset{border:1px solid #e4e4e4;border-radius:10px;padding:16px 16px 6px;margin:0 0 14px;}\n.dzbq-legend{font-size:14px;font-weight:600;color:#111;margin:0 0 12px;}\n.dzbq-row{display:flex;align-items:center;gap:12px;margin-bottom:12px;}\n.dzbq-row label{flex:0 0 40%;font-size:13px;color:#333;}\n.dzbq-row label .req{color:#d33;}\n.dzbq-row input{flex:1;min-width:0;padding:9px 11px;border:1px solid #dcdcdc;border-radius:7px;font-size:14px;}\n.dzbq-q{display:flex;gap:12px;align-items:flex-start;margin:0 0 16px;}\n.dzbq-q label{flex:0 0 40%;font-size:13px;color:#333;padding-top:10px;}\n.dzbq-q textarea{flex:1;min-width:0;min-height:96px;padding:9px 11px;border:1px solid #dcdcdc;border-radius:7px;font-size:14px;resize:vertical;font-family:inherit;}\n.dzbq-row input:focus,.dzbq-q textarea:focus{outline:none;border-color:#111;}\n.dzbq-hp{position:absolute!important;left:-9999px!important;}\n.dzbq-submit{display:block;width:min(220px,100%);margin:0 auto;padding:11px;border:0;border-radius:8px;background:#111;color:#fff;font-size:15px;font-weight:600;cursor:pointer;}\n.dzbq-submit[disabled]{opacity:.6;cursor:default;}\n.dzbq-msg{margin:12px 0 0;font-size:14px;text-align:center;}\n.dzbq-msg.err{color:#d33;} .dzbq-msg.ok{color:#1a7f4b;}\n@media (max-width:520px){.dzbq-row,.dzbq-q{flex-direction:column;align-items:stretch;gap:6px;}.dzbq-row label,.dzbq-q label{flex:none;padding-top:0;}}"}</style>
      <div className="dzbq-mask" id="dzbq-mask" />
      <div className="dzbq-box" id="dzbq-box" role="dialog" aria-modal="true" aria-labelledby="dzbq-title">
        {" "}
        <button type="button" className="dzbq-close" id="dzbq-close" aria-label="Đóng">×</button>
        {" "}
        <noscript />
        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dzbq-logo" data-src="/wp-content/uploads/2026/03/Dezon-2026-SVG-black.svg" alt="Dezon" />
        <p className="dzbq-title" id="dzbq-title">Tìm hiểu thêm về dự án này</p>
        <p className="dzbq-sub">Đăng ký nhận thông tin thêm về dự án qua Email</p>
        <form id="dzbq-form" noValidate>
          <div className="dzbq-fieldset">
            <p className="dzbq-legend">Thông tin nhà thầu</p>
            <div className="dzbq-row">
              <label htmlFor="dzbq-name">
                {"Tên nhà thầu/nhà cung cấp "}
                <span className="req">*</span>
              </label>
              {" "}
              <input type="text" id="dzbq-name" name="name" placeholder="Nhập tên" maxLength="150" required />
            </div>
            <div className="dzbq-row">
              <label htmlFor="dzbq-email">Email</label>
              {" "}
              <input type="email" id="dzbq-email" name="email" placeholder="example@email.com" maxLength="150" />
            </div>
            <div className="dzbq-row">
              <label htmlFor="dzbq-phone">
                {"Số điện thoại "}
                <span className="req">*</span>
              </label>
              {" "}
              <input type="tel" id="dzbq-phone" name="phone" placeholder="0xxxxxxxxx" maxLength="20" required />
            </div>
            {" "}
            <input type="text" className="dzbq-hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          </div>
          {" "}
          <button type="submit" className="dzbq-submit">Gửi</button>
          <p className="dzbq-msg" id="dzbq-msg" role="status" />
        </form>
      </div>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
    </PageShell>
  )
}
