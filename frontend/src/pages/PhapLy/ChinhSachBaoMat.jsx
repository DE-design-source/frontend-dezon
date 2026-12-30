// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /chinh-sach-bao-mat-va-quyen-rieng-tu/ (bản gốc: html/chinh-sach-bao-mat-va-quyen-rieng-tu/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_WP_BLOCK_LIST, DS_WP_BLOCK_LIST_2, DS_WP_BLOCK_LIST_3 } from '../../data/chinhSachBaoMatData'
import MucLi4 from './components/MucLi4'
import MucLi5 from './components/MucLi5'

export default function ChinhSachBaoMat() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div id="jbreadcrumb" className="fs-18">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="breadcrumb-container">
                <span>
                  <span>
                    <a href="/">Trang Chủ</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span className="breadcrumb_last" aria-current="page">Chính sách bảo mật và quyền riêng tư</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="single_post">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <h1 className="fs-64 fw-medium mb-4">Chính sách bảo mật và quyền riêng tư</h1>
              <div className="project_meta">
                <div className="row align-items-end">
                  <div className="col-auto">
                    <div>
                      <div className="cl-gray300 fw-medium">CẬP NHẬT</div>
                      <div className="post_date fw-medium fs-16">{" 27 tháng 12 2025"}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="post_content fs-18">
                <h6 className="wp-block-heading has-black-color has-text-color has-link-color wp-elements-1" id="h-tai-liệu-nay-mo-tả-cach-chung-toi-thu-thập-sử-dụng-bảo-vệ-va-chia-sẻ-thong-tin-ca-nhan-khi-bạn-sử-dụng-nền-tảng-dịch-vụ-ứng-dụng-va-cac-sản-phẩm-do-dezon-cung-cấp-sau-day-gọi-chung-la-dịch-vụ">
                  <strong>
                    Tài liệu này mô tả cách chúng tôi thu thập, sử dụng, bảo vệ và chia sẻ thông tin cá nhân khi bạn sử dụng nền tảng, dịch vụ, ứng dụng và các sản phẩm do DEZON cung cấp (sau đây gọi chung là “Dịch vụ”).
                  </strong>
                </h6>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="1" className="wp-block-list">
                  <li>
                    <strong>Giới thiệu</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  DEZON (“Dezon”, “chúng tôi”, “của chúng tôi”, hoặc “chúng tôi”) cam kết tôn trọng quyền riêng tư và bảo vệ thông tin cá nhân của bạn. Chính sách này giải thích các loại dữ liệu chúng tôi thu thập, cách chúng tôi sử dụng, lưu trữ, bảo vệ dữ liệu đó, quyền của bạn đối với dữ liệu, và các lựa chọn bạn có. Bằng việc truy cập và sử dụng Dịch vụ của chúng tôi, bạn đồng ý với các điều khoản trong Chính sách Quyền riêng tư này.
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="2" className="wp-block-list">
                  <li>
                    <strong>Những thông tin chúng tôi thu thập</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Chúng tôi có thể thu thập thông tin theo những cách sau:</p>
                <h6 className="wp-block-heading">
                  <strong>2.1. Thông tin bạn cung cấp trực tiếp</strong>
                </h6>
                <p className="wp-block-paragraph">
                  Khi bạn đăng ký tài khoản, sử dụng Dịch vụ hoặc liên hệ với chúng tôi, bạn có thể cung cấp:
                </p>
                <ul className="wp-block-list">
                  <li>Thông tin liên hệ cơ bản: tên, email, số điện thoại, chức danh.</li>
                  <li>Thông tin tài khoản và đăng nhập (username, mật khẩu mã hoá).</li>
                  <li>Thông tin doanh nghiệp/đối tác: tên công ty, địa chỉ, vai trò đối tác.</li>
                  <li>Nội dung bạn tải lên hoặc nhập vào hệ thống (ví dụ: dữ liệu dự án, catalog, báo giá, tài liệu).</li>
                  <li>Phản hồi, yêu cầu hỗ trợ kỹ thuật và thông tin liên quan khác.</li>
                </ul>
                <h6 className="wp-block-heading">
                  <strong>2.2. Dữ liệu tự động</strong>
                </h6>
                <p className="wp-block-paragraph">
                  Khi bạn truy cập nền tảng của chúng tôi, chúng tôi có thể thu thập dữ liệu tự động bao gồm:
                </p>
                <ul className="wp-block-list">
                  <li>Địa chỉ IP, loại trình duyệt, hệ điều hành.</li>
                  <li>Dữ liệu nhật ký truy cập và tương tác (trang đã xem, thời gian, tần suất).</li>
                  <li>Cookie và các công nghệ theo dõi để cải thiện trải nghiệm và phân tích sử dụng dịch vụ.</li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="3" className="wp-block-list">
                  <li>
                    <strong>Mục đích sử dụng thông tin</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Chúng tôi sử dụng thông tin thu thập được cho các mục đích sau:</p>
                <ul className="wp-block-list">
                  {DS_WP_BLOCK_LIST.map((item, i) => <MucLi4 key={i} {...item} />)}
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="4" className="wp-block-list">
                  <li>
                    <strong>Chia sẻ và tiết lộ thông tin</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Chúng tôi có thể chia sẻ thông tin cá nhân của bạn trong các trường hợp:</p>
                <ul className="wp-block-list">
                  {DS_WP_BLOCK_LIST_2.map((item, i) => <MucLi5 key={i} {...item} />)}
                  <li>
                    Trong trường hợp sáp nhập, chuyển đổi doanh nghiệp, hoặc bán tài sản (chúng tôi sẽ thông báo trước nếu dữ liệu người dùng được chuyển giao).
                  </li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="5" className="wp-block-list">
                  <li>
                    <strong>Lưu trữ và bảo vệ thông tin</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  {"Chúng tôi lưu trữ dữ liệu cá nhân trên hệ thống máy chủ bảo mật và áp dụng các "}
                  <strong>biện pháp kỹ thuật phù hợp</strong>
                  {" nhằm giảm rủi ro truy cập trái phép, mất mát hoặc tiết lộ trái phép, bao gồm:"}
                </p>
                <ul className="wp-block-list">
                  <li>Mã hoá dữ liệu trong quá trình truyền tải,</li>
                  <li>Kiểm soát truy cập qua xác thực mạnh (2FA),</li>
                  <li>Giám sát và kiểm tra an ninh định kỳ.</li>
                </ul>
                <p className="wp-block-paragraph">
                  Tuy vậy, chúng tôi không thể đảm bảo an toàn tuyệt đối do mọi hệ thống điện tử đều có rủi ro.
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="6" className="wp-block-list">
                  <li>
                    <strong>Quyền của bạn đối với dữ liệu</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Bạn có quyền:</p>
                <ul className="wp-block-list">
                  {DS_WP_BLOCK_LIST_3.map((item, i) => <MucLi4 key={i} {...item} />)}
                </ul>
                <p className="wp-block-paragraph">
                  {"Bạn có thể liên hệ với chúng tôi để thực hiện các quyền này theo thông tin ở "}
                  <strong>Mục 10</strong>
                  {" bên dưới."}
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="7" className="wp-block-list">
                  <li>
                    <strong>Cookie và các công nghệ theo dõi</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Chúng tôi sử dụng Cookie và công nghệ tương tự để:</p>
                <ul className="wp-block-list">
                  <li>Cải thiện hiệu quả sử dụng dịch vụ,</li>
                  <li>Lưu trạng thái đăng nhập,</li>
                  <li>Phân tích hành vi sử dụng,</li>
                  <li>Cá nhân hoá nội dung phù hợp với bạn.</li>
                </ul>
                <p className="wp-block-paragraph">
                  Bạn có thể quản lý cài đặt cookie qua trình duyệt của bạn hoặc từ cài đặt trong ứng dụng.
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="8" className="wp-block-list">
                  <li>
                    <strong>Trẻ em và quyền riêng tư</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  {"Dịch vụ của chúng tôi "}
                  <strong>không hướng đến hoặc thu thập dữ liệu từ người dùng dưới 18 tuổi</strong>
                  . Nếu chúng tôi phát hiện thông tin cá nhân thuộc về người dưới độ tuổi này, chúng tôi sẽ thực hiện các bước phù hợp để xóa dữ liệu đó.
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="9" className="wp-block-list">
                  <li>
                    <strong>Liên kết đến các trang bên ngoài</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  {"Dịch vụ có thể chứa liên kết tới các trang, dịch vụ của bên thứ ba. Khi bạn truy cập liên kết này, những trang đó có chính sách bảo mật riêng và chúng tôi "}
                  <strong>không chịu trách nhiệm về nội dung hoặc hoạt động bảo mật</strong>
                  {" của họ."}
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="10" className="wp-block-list">
                  <li>
                    <strong>{"Thay đổi chính sách & liên hệ"}</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  Chúng tôi có thể cập nhật Chính sách này để phản ánh các thay đổi trong dịch vụ, yêu cầu pháp lý hoặc quy định mới. Chúng tôi sẽ đăng phiên bản mới nhất tại trang chính sách và ghi nhận “Ngày cập nhật”.
                </p>
                <p className="wp-block-paragraph">
                  <strong>Liên hệ với chúng tôi:</strong>
                </p>
                <p className="wp-block-paragraph">
                  {"Email: "}
                  <a href="mailto:support@dezon.vn">support@dezon.vn</a>
                </p>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fchinh-sach-bao-mat-va-quyen-rieng-tu%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fchinh-sach-bao-mat-va-quyen-rieng-tu%2F"} rel="nofollow" data-dz-acctpop-go="">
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
