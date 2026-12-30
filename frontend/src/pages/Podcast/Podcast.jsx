// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /podcasts/ (bản gốc: html/podcasts/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_FORMAT_HORIZONTAL, DS_FORMAT_VERTICAL } from '../../data/podcastData'
import FormatHorizontal2 from './components/FormatHorizontal2'
import FormatVertical2 from './components/FormatVertical2'

export default function Podcast() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{"/* CSS cho 2 tỷ lệ khung hình */\n    .podcast_page .podcast_list .item.format-horizontal figure {\n        padding-bottom: 56.25%; /* Tỷ lệ 16:9 */\n    }\n    .podcast_page .podcast_list .item.format-vertical figure {\n        padding-bottom: 177.78%; /* Tỷ lệ 9:16 */\n    }\n    \n    /* Điều chỉnh nhẹ lại padding chữ cho bản ngang để không che lấp ảnh */\n    .podcast_page .podcast_list .item.format-horizontal .meta_info {\n        padding: 15px;\n    }\n    .podcast_page .podcast_list .item.format-horizontal .meta_info h4 {\n        font-size: 18px;\n        margin-bottom: 12px;\n    }\n\n    /* Loading state */\n    .podcast-ajax-loading {\n        opacity: 0.5;\n        pointer-events: none;\n        transition: opacity 0.3s;\n    }\n\n    /* dz5: Short video (dọc) mobile — title nhỏ + clamp 2 dòng, tránh chữ tràn kín thumb */\n    @media (max-width: 575.98px){\n        .podcast_page .format-vertical .meta_info h4 { font-size: 14px !important; line-height: 1.3; margin-bottom: 6px; }\n        .podcast_page .format-vertical .meta_info h4 a {\n            display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;\n            overflow: hidden; text-overflow: ellipsis;\n        }\n    }"}</style>
      <div className="podcast_page">
        <div className="container">
          <h1 className="fs-32 fw-bold title_group mb-4">Podcast</h1>
          <div className="podcast_list mb-5 pb-4 border-bottom" id="wrap-16x9">
            <div className="row gy-4" id="content-16x9">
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
                        Dezon Podcast 08 | Appellation Healdsburg Resort: Thiết kế không gian khách sạn từ câu chuyện ẩm thực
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
                            <span>67 phút</span>
                          </li>
                        </ul>
                      </div>
                      <div className="col-auto">
                        <div className="action">
                          {" "}
                          <a href="#">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/dots.svg" className="lazyload img-fluid" alt="" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {DS_FORMAT_HORIZONTAL.map((item, i) => <FormatHorizontal2 key={i} {...item} />)}
            </div>
            <div className="j_paging mt-4 ajax-pagination-container" id="pagination-16x9" data-format="16x9">
              <div className="wp-pagenavi" role="navigation">
                <span aria-current="page" className="current">1</span>
                {" "}
                <a className="page-numbers" href="/podcasts/?page_16x9=2">2</a>
                {" "}
                <a className="nextpostslink" href="/podcasts/?page_16x9=2">
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                </a>
              </div>
            </div>
          </div>
          <h2 className="fs-32 fw-bold title_group mb-4 mt-5">Short video</h2>
          <div className="podcast_list" id="wrap-9x16">
            <div className="row gy-4" id="content-9x16">
              {DS_FORMAT_VERTICAL.map((item, i) => <FormatVertical2 key={i} {...item} />)}
            </div>
            <div className="j_paging mt-4 ajax-pagination-container" id="pagination-9x16" data-format="9x16">
              <div className="wp-pagenavi" role="navigation">
                <span aria-current="page" className="current">1</span>
                {" "}
                <a className="page-numbers" href="/podcasts/?page_9x16=2">2</a>
                {" "}
                <a className="page-numbers" href="/podcasts/?page_9x16=3">3</a>
                {" "}
                <span className="page-numbers dots">…</span>
                {" "}
                <a className="page-numbers" href="/podcasts/?page_9x16=5">5</a>
                {" "}
                <a className="nextpostslink" href="/podcasts/?page_9x16=2">
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                </a>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fpodcasts%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fpodcasts%2F"} rel="nofollow" data-dz-acctpop-go="">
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
