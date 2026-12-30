// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /dezon-ai-safety/ (bản gốc: html/dezon-ai-safety/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META } from '../../data/dezonAiSafetyData'

export default function DezonAiSafety() {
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
                  <span className="breadcrumb_last" aria-current="page">AI Safety</span>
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
              <h1 className="fs-64 fw-medium mb-4">AI Safety</h1>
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
                <p className="wp-block-paragraph">
                  <em>{"(Chính sách An toàn & Sử dụng AI có trách nhiệm)"}</em>
                </p>
                <ol start="1" className="wp-block-list">
                  <li>
                    <strong>Mục đích</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  {"Tại Dezon, chúng tôi phát triển và vận hành trí tuệ nhân tạo (AI) nhằm "}
                  <strong>hỗ trợ quá trình tư vấn, ra quyết định và kết nối thông tin</strong>
                  {" trong lĩnh vực kiến trúc, nội thất và xây dựng. Chính sách này được xây dựng để đảm bảo AI của Dezon được sử dụng "}
                  <strong>an toàn, minh bạch, có trách nhiệm và tôn trọng vai trò của con người</strong>
                  .
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="2" className="wp-block-list">
                  <li>
                    <strong>Nguyên tắc cốt lõi về AI của Dezon</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">AI của Dezon được thiết kế và vận hành dựa trên các nguyên tắc sau:</p>
                <h6 className="wp-block-heading" id="h-2-1-ai-hỗ-trợ-khong-thay-thế-con-người">
                  <strong>2.1. AI hỗ trợ – không thay thế con người</strong>
                </h6>
                <p className="wp-block-paragraph">
                  {"AI trên Dezon đóng vai trò "}
                  <strong>trợ lý tư vấn</strong>
                  {", giúp tổng hợp thông tin, khái toán sơ bộ, đề xuất giải pháp tham khảo. AI "}
                  <strong>không thay thế</strong>
                  {" KTS, nhà thầu, chuyên gia kỹ thuật hoặc quyết định chuyên môn cuối cùng."}
                </p>
                <h6 className="wp-block-heading" id="h-2-2-khong-ra-quyết-dịnh-mang-tinh-rang-buộc">
                  <strong>2.2. Không ra quyết định mang tính ràng buộc</strong>
                </h6>
                <p className="wp-block-paragraph">Mọi nội dung do AI tạo ra chỉ mang tính:</p>
                <ul className="wp-block-list">
                  <li>Tham khảo,</li>
                  <li>Gợi ý,</li>
                  <li>Tư vấn sơ bộ.</li>
                </ul>
                <p className="wp-block-paragraph">Quyết định cuối cùng liên quan đến:</p>
                <ul className="wp-block-list">
                  <li>Thiết kế,</li>
                  <li>Thi công,</li>
                  <li>Lựa chọn vật liệu,</li>
                  <li>Ngân sách,</li>
                  <li>
                    {"Hợp đồng "}
                    <strong>thuộc về người dùng và các bên liên quan</strong>
                    , không thuộc về Dezon hay hệ thống AI.
                  </li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <h6 className="wp-block-heading" id="h-3-huấn-luyện-ai">
                  <strong>3. Huấn luyện AI</strong>
                </h6>
                <p className="wp-block-paragraph">
                  {"Dữ liệu do KTS, nhà thầu hoặc supplier cung cấp "}
                  <strong>có thể được sử dụng để cải thiện AI tư vấn nội bộ của Dezon</strong>
                  , nhưng chỉ dưới hình thức:
                </p>
                <ul className="wp-block-list">
                  <li>Ẩn danh,</li>
                  <li>Tổng hợp,</li>
                  <li>Không tiết lộ thông tin cá nhân hoặc doanh nghiệp cụ thể,</li>
                  <li>Không chia sẻ ra bên thứ ba.</li>
                </ul>
                <p className="wp-block-paragraph">
                  {"Dữ liệu này "}
                  <strong>không được dùng để huấn luyện mô hình AI công khai</strong>
                  {" hoặc bán lại cho bất kỳ ai."}
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="4" className="wp-block-list">
                  <li>
                    <strong>{"Trung lập & công bằng trong hệ sinh thái"}</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">AI của Dezon được xây dựng theo nguyên tắc:</p>
                <ul className="wp-block-list">
                  <li>
                    <strong>Không ưu tiên hay thiên vị supplier</strong>
                    {" nếu không dựa trên tiêu chí minh bạch (thông số, ngân sách, ngữ cảnh dự án)."}
                  </li>
                  <li>
                    <strong>Không xếp hạng KTS hoặc chỉ định KTS cụ thể</strong>
                    .
                  </li>
                  <li>
                    Gợi ý được tạo ra dựa trên:
                    <ul className="wp-block-list">
                      <li>Nhu cầu người dùng,</li>
                      <li>Điều kiện kỹ thuật,</li>
                      <li>Ngân sách,</li>
                      <li>Dữ liệu do các bên cung cấp một cách công bằng.</li>
                    </ul>
                  </li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="5" className="wp-block-list">
                  <li>
                    <strong>Các hành vi bị cấm khi sử dụng AI Dezon</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">
                  {"Người dùng "}
                  <strong>không được sử dụng AI của Dezon</strong>
                  {" cho các mục đích:"}
                </p>
                <ul className="wp-block-list">
                  <li>Cung cấp thông tin sai lệch, giả mạo dữ liệu kỹ thuật, báo giá, nguồn gốc vật liệu.</li>
                  <li>Sao chép, khai thác hoặc thu thập dữ liệu trái phép từ nền tảng.</li>
                  <li>Sử dụng nội dung AI để lừa đảo, gây hiểu nhầm hoặc vi phạm pháp luật.</li>
                  <li>Ép buộc hoặc thao túng AI nhằm tạo ra kết quả sai lệch, thiên vị.</li>
                </ul>
                <p className="wp-block-paragraph">
                  {"Dezon có quyền "}
                  <strong>hạn chế, tạm ngưng hoặc chấm dứt quyền truy cập</strong>
                  {" nếu phát hiện vi phạm."}
                </p>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="6" className="wp-block-list">
                  <li>
                    <strong>Giới hạn trách nhiệm</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Dezon không chịu trách nhiệm đối với:</p>
                <ul className="wp-block-list">
                  <li>Sai lệch giữa tư vấn AI và điều kiện thi công thực tế,</li>
                  <li>Quyết định đầu tư, mua bán, ký kết hợp đồng dựa trên gợi ý AI,</li>
                  <li>Tranh chấp phát sinh giữa các bên trong quá trình triển khai dự án.</li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="7" className="wp-block-list">
                  <li>
                    <strong>{"Cải tiến & giám sát AI"}</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Chúng tôi liên tục:</p>
                <ul className="wp-block-list">
                  <li>Đánh giá hiệu quả và độ an toàn của AI,</li>
                  <li>Cập nhật mô hình theo chuẩn đạo đức và pháp lý,</li>
                  <li>Tiếp nhận phản hồi từ KTS, nhà thầu, supplier để cải thiện hệ thống.</li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <ol start="8" className="wp-block-list">
                  <li>
                    <strong>{"Liên hệ & phản hồi"}</strong>
                  </li>
                </ol>
                <p className="wp-block-paragraph">Nếu bạn phát hiện:</p>
                <ul className="wp-block-list">
                  <li>Nội dung AI không phù hợp,</li>
                  <li>Nguy cơ gây hiểu nhầm,</li>
                  <li>Hoặc vi phạm an toàn,</li>
                </ul>
                <hr className="wp-block-separator has-alpha-channel-opacity" />
                <p className="wp-block-paragraph">
                  {"Vui lòng liên hệ: "}
                  <strong>
                    <a href="mailto:support@dezon.com">support@dezon.com</a>
                  </strong>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdezon-ai-safety%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdezon-ai-safety%2F"} rel="nofollow" data-dz-acctpop-go="">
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
