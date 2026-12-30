// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /saint-gobain/ (bản gốc: html/saint-gobain/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META } from '../../data/saintGobainData'

export default function SaintGobain() {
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
                  <span className="breadcrumb_last" aria-current="page">Saint-Gobain – Tập đoàn vật liệu xây dựng</span>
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
              <h1 className="fs-64 fw-medium mb-4">Saint-Gobain – Tập đoàn vật liệu xây dựng</h1>
              <div className="project_meta">
                <div className="row align-items-end">
                  <div className="col-auto">
                    <div>
                      <div className="cl-gray300 fw-medium">CẬP NHẬT</div>
                      <div className="post_date fw-medium fs-16">{" 25 tháng 6 2026"}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="post_content fs-18">
                <p>
                  {".sg-wrap{max-width:1100px;margin:0 auto}"}
                  <br />
                  {" .sg-intro{font-size:17px;line-height:1.7;color:#444;max-width:820px;margin-bottom:32px}"}
                  <br />
                  {" .sg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}"}
                  <br />
                  {" .sg-card{display:flex;flex-direction:column;border:1px solid #ececec;border-radius:14px;padding:24px;text-decoration:none;color:#1a1a1a;transition:all .2s ease;background:#fff}"}
                  <br />
                  {" .sg-card:hover{box-shadow:0 8px 28px rgba(0,0,0,.08);transform:translateY(-3px);border-color:#ddd}"}
                  <br />
                  {" .sg-logo{height:90px;display:flex;align-items:center;justify-content:center;margin-bottom:14px}"}
                  <br />
                  {" .sg-logo img{max-height:90px;max-width:100%;object-fit:contain}"}
                  <br />
                  {" .sg-card h3{font-size:20px;font-weight:600;margin:0 0 6px}"}
                  <br />
                  {" .sg-card p{font-size:14px;color:#666;margin:0 0 14px;flex:1}"}
                  <br />
                  {" .sg-link{font-size:14px;font-weight:600;color:#1a1a1a}"}
                </p>
                <div className="sg-wrap">
                  <p className="sg-intro">
                    <strong>Saint-Gobain</strong>
                    {" là tập đoàn vật liệu xây dựng hàng đầu thế giới (thành lập 1665, Pháp). Tại Việt Nam, Saint-Gobain cung cấp các giải pháp trần – vách – cách âm – chống thấm qua nhiều thương hiệu uy tín. Khám phá từng thương hiệu và sản phẩm bên dưới:"}
                  </p>
                  <div className="sg-grid">
                    <a className="sg-card" href="/vinh-tuong/">
                      <p />
                      <div className="sg-logo">
                        <noscript />
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/vinhtuong-logo-square.png" alt="Vĩnh Tường" loading="lazy" />
                      </div>
                      <h3>Vĩnh Tường</h3>
                      <p>{"Khung xương trần & vách thạch cao"}</p>
                    </a>
                    <p>
                      <a className="sg-card" href="/vinh-tuong/">
                        <span className="sg-link">Xem sản phẩm →</span>
                      </a>
                      <a className="sg-card" href="/gyproc/" />
                    </p>
                    <div className="sg-logo">
                      <noscript />
                      <a className="sg-card" href="/gyproc/">
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/brandlogo-8716.png" alt="Gyproc" loading="lazy" />
                      </a>
                    </div>
                    <h3>
                      <a className="sg-card" href="/gyproc/">Gyproc</a>
                    </h3>
                    <p>
                      <a className="sg-card" href="/gyproc/">Tấm thạch cao</a>
                    </p>
                    <p>
                      <a className="sg-card" href="/gyproc/">
                        <span className="sg-link">Xem sản phẩm →</span>
                      </a>
                      <a className="sg-card" href="/duraflex/" />
                    </p>
                    <div className="sg-logo">
                      <noscript />
                      <a className="sg-card" href="/duraflex/">
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/brandlogo-8082.png" alt="DURAflex" loading="lazy" />
                      </a>
                    </div>
                    <h3>
                      <a className="sg-card" href="/duraflex/">DURAflex</a>
                    </h3>
                    <p>
                      <a className="sg-card" href="/duraflex/">Tấm xi măng sợi</a>
                    </p>
                    <p>
                      <a className="sg-card" href="/duraflex/">
                        <span className="sg-link">Xem sản phẩm →</span>
                      </a>
                      <a className="sg-card" href="/isover/" />
                    </p>
                    <div className="sg-logo">
                      <noscript />
                      <a className="sg-card" href="/isover/">
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/brandlogo-8737.png" alt="ISOVER" loading="lazy" />
                      </a>
                    </div>
                    <h3>
                      <a className="sg-card" href="/isover/">ISOVER</a>
                    </h3>
                    <p>
                      <a className="sg-card" href="/isover/">Bông thủy tinh cách âm – cách nhiệt</a>
                    </p>
                    <p>
                      <a className="sg-card" href="/isover/">
                        <span className="sg-link">Xem sản phẩm →</span>
                      </a>
                      <a className="sg-card" href="/weber/" />
                    </p>
                    <div className="sg-logo">
                      <noscript />
                      <a className="sg-card" href="/weber/">
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/weber-logo.png" alt="Weber" loading="lazy" />
                      </a>
                    </div>
                    <h3>
                      <a className="sg-card" href="/weber/">Weber</a>
                    </h3>
                    <p>
                      <a className="sg-card" href="/weber/">Keo dán gạch, vữa, chống thấm</a>
                    </p>
                    <p>
                      <a className="sg-card" href="/weber/">
                        <span className="sg-link">Xem sản phẩm →</span>
                      </a>
                    </p>
                  </div>
                </div>
                <div className="summary">
                  <h3>Tóm tắt</h3>
                  <p>
                    Tập đoàn Saint-Gobain tại Việt Nam: Vĩnh Tường, Gyproc, DURAflex, ISOVER, Weber — giải pháp trần, vách, cách âm, chống thấm.
                  </p>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fsaint-gobain%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fsaint-gobain%2F"} rel="nofollow" data-dz-acctpop-go="">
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
