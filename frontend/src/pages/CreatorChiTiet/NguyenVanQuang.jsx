// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /creator/nguyen-van-quang/ (bản gốc: html/creator/nguyen-van-quang/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_TR, DS_FORMAT_VERTICAL } from '../../data/nguyenVanQuangData'
import MucTr from '../../components/ui/MucTr'
import FormatVertical from './components/FormatVertical'

export default function NguyenVanQuang() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{"/* ===== Fix tỷ lệ khung hình cho podcast trong Content Creator ===== */\n    .podcast_page .podcast_list .item.format-horizontal figure {\n        padding-bottom: 56.25%; /* Tỷ lệ 16:9 */\n    }\n    .podcast_page .podcast_list .item.format-vertical figure {\n        padding-bottom: 177.78%; /* Tỷ lệ 9:16 */\n    }\n\n    /* ===== Chỉnh cỡ chữ + padding cho card 16:9 (Podcast dài) ===== */\n    .podcast_page .podcast_list .item.format-horizontal .meta_info {\n        padding: 16px;\n    }\n    .podcast_page .podcast_list .item.format-horizontal .meta_info h4 {\n        font-size: 15px !important;\n        font-weight: 600;\n        line-height: 1.35;\n        margin-bottom: 10px;\n        /* display: -webkit-box;\n        -webkit-line-clamp: 2; */\n        -webkit-box-orient: vertical;\n        overflow: hidden;\n        text-overflow: ellipsis;\n    }\n\n    /* ===== Chỉnh cỡ chữ + padding cho card 9:16 (Short video) ===== */\n    .podcast_page .podcast_list .item.format-vertical .meta_info {\n        padding: 14px;\n    }\n    .podcast_page .podcast_list .item.format-vertical .meta_info h4 {\n        font-size: 14px !important;\n        font-weight: 600;\n        line-height: 1.3;\n        margin-bottom: 8px;\n        /* display: -webkit-box;\n        -webkit-line-clamp: 2; */\n        -webkit-box-orient: vertical;\n        overflow: hidden;\n        text-overflow: ellipsis;\n    }\n\n    /* ===== Nút play + badge phút cho cả 2 loại (đồng bộ với size chữ nhỏ hơn) ===== */\n    .podcast_page .podcast_list .item .meta_info .controls li a {\n        width: 28px;\n        height: 28px;\n    }\n    .podcast_page .podcast_list .item .meta_info .controls li a i {\n        font-size: 10px;\n    }\n    .podcast_page .podcast_list .item .meta_info .controls li span {\n        height: 28px;\n        font-size: 12px;\n        padding: 0 10px;\n    }\n    .podcast_page .podcast_list .item .meta_info .action a {\n        width: 28px;\n        height: 28px;\n    }\n\n    /* ===== Loading state khi AJAX phân trang ===== */\n    .podcast-ajax-loading {\n        opacity: 0.5;\n        pointer-events: none;\n        transition: opacity 0.3s;\n    }\n\n    /* ===== RESPONSIVE MOBILE (áp dụng cho cả 16:9 và 9:16) ===== */\n    @media (max-width: 767.98px) {\n        .podcast_page .podcast_list .item.format-horizontal .meta_info {\n            padding: 12px;\n        }\n        .podcast_page .podcast_list .item.format-horizontal .meta_info h4 {\n            font-size: 13px !important;\n            line-height: 1.3;\n            margin-bottom: 8px;\n        }\n\n        .podcast_page .podcast_list .item.format-vertical .meta_info {\n            padding: 10px;\n        }\n        .podcast_page .podcast_list .item.format-vertical .meta_info h4 {\n            font-size: 12px !important;\n            line-height: 1.25;\n            margin-bottom: 6px;\n        }\n\n        .podcast_page .podcast_list .item .meta_info .controls li a {\n            width: 24px;\n            height: 24px;\n        }\n        .podcast_page .podcast_list .item .meta_info .controls li a i {\n            font-size: 9px;\n        }\n        .podcast_page .podcast_list .item .meta_info .controls li span {\n            height: 24px;\n            font-size: 10px;\n            padding: 0 8px;\n        }\n        .podcast_page .podcast_list .item .meta_info .action a {\n            width: 24px;\n            height: 24px;\n        }\n        .podcast_page .podcast_list .item .meta_info .action a img {\n            width: 10px;\n        }\n    }\n\n    @media (max-width: 575.98px) {\n        .podcast_page .podcast_list .item.format-horizontal .meta_info h4 {\n            font-size: 12px !important;\n        }\n        .podcast_page .podcast_list .item.format-vertical .meta_info h4 {\n            font-size: 11px !important;\n        }\n    }"}</style>
      <div id="jbreadcrumb" className="fs-18" style={{ padding: "40px 0 0" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="breadcrumb-container">
                {" "}
                <span>
                  <span>
                    <span>
                      <a href="/">Trang Chủ</a>
                    </span>
                    {" "}
                    <i className="fa fa-angle-right" />
                    {" "}
                    <span>
                      <a href="/creator/">Creators</a>
                    </span>
                    {" "}
                    <i className="fa fa-angle-right" />
                    {" "}
                    <span className="breadcrumb_last" aria-current="page">Nguyễn Văn Quang</span>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cover">
        <noscript />
        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/07/04-scaled-1.webp" className="lazyload img-fluid w-100" alt="Cover Image" />
      </div>
      <div className="profile_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row gx-lg-5">
                <div className="col-lg-3">
                  <div className="profile_sidebar">
                    <figure className="user_avatar">
                      {" "}
                      <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="content_creator" data-fav-img="/wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-720x720.jpg" data-fav-title="Nguyễn Văn Quang" data-fav-url="/creator/nguyen-van-quang/" data-fav-thumb="/wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-720x720.jpg" aria-label="Yêu thích">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>
                      {" "}
                      <img loading="lazy" width="720" height="720" src="/wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-720x720.jpg" className="img-fluid wp-post-image" alt="" decoding="async" fetchPriority="high" srcSet="/wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-720x720.jpg 720w, /wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-1024x1024.jpg 1024w, /wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-500x500.jpg 500w, /wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561-1536x1536.jpg 1536w, /wp-content/uploads/2026/07/DSC04367-scaled-e1784864334561.jpg 1680w" sizes="(max-width: 720px) 100vw, 720px" />
                    </figure>
                    <h3 className="fs-24 fw-medium mb-2">Nguyễn Văn Quang</h3>
                    <ul className="fw-medium user_info">
                      <li>
                        {" "}
                        <noscript />
                        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/map.svg" className="lazyload img-fluid" alt="" />
                        {" Hà Nội, Hồ Chí Minh"}
                      </li>
                    </ul>
                    <table className="table fs-16 table-borderless">
                      <tbody>
                        {DS_MUC_TR.map((item, i) => <MucTr key={i} {...item} />)}
                      </tbody>
                    </table>
                    <h4 className="fs-16 fw-semibold">ABOUT</h4>
                    <div className="desc fs-16">
                      <p>
                        KTS Nguyễn Văn Quang là gương mặt đồng hành quen thuộc của Dezon Podcast, nơi anh chia sẻ những câu chuyện phía sau các công trình cùng góc nhìn chuyên sâu về kiến trúc và không gian sống. Với kinh nghiệm phát triển nhiều dự án nhà ở và hospitality cao cấp, anh mang đến những cuộc trò chuyện giàu giá trị chuyên môn, truyền cảm hứng từ tư duy thiết kế đến hành trình hiện thực hóa mỗi công trình.
                      </p>
                    </div>
                    <h4 className="fs-16 fw-semibold">ON THE WEB</h4>
                    <ul className="user_social">
                      <li>
                        <a href="https://www.facebook.com/quantito.nguyen" target="_blank">
                          <noscript />
                          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/fb.svg" alt="Facebook" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-9">
                  <h4 className="fs-24 fw-bold mb-4">Podcast</h4>
                  <div className="podcast_page creator-podcast-section" id="wrap-cc-16x9" data-creator-id="45959" style={{ padding: "0", overflow: "visible" }}>
                    <div className="podcast_list mb-5 pb-4 border-bottom">
                      <div className="row gy-4" id="content-cc-16x9">
                        <div className="col-md-6">
                          <div className="item format-horizontal">
                            <figure>
                              {" "}
                              <a href="https://dezon.vn/podcast/30637/">
                                {" "}
                                <noscript />
                                <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%202560%201707%22%3E%3C/svg%3E" width="2560" height="1707" data-src="/wp-content/uploads/2026/05/20260618-114040-scaled.jpg" className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset="/wp-content/uploads/2026/05/20260618-114040-scaled.jpg 2560w, /wp-content/uploads/2026/05/20260618-114040-720x480.jpg 720w, /wp-content/uploads/2026/05/20260618-114040-1024x683.jpg 1024w" data-sizes="(max-width: 2560px) 100vw, 2560px" />
                                {" "}
                              </a>
                            </figure>
                            <div className="meta_info">
                              <h4 className="fs-20 fw-medium">
                                {" "}
                                <a href="https://dezon.vn/podcast/30637/">
                                  {"The One Penthouse: Giao thoa kỹ thuật & nhịp sống – KTS Nguyễn Văn Quang | Dezon Podcast 02"}
                                </a>
                              </h4>
                              <div className="row justify-content-between">
                                <div className="col-auto">
                                  <ul className="controls">
                                    <li>
                                      {" "}
                                      <a href="#" className="play-video-btn" data-video-url="https://youtu.be/JEXluFsaNNI?si=dOjxMsSnRHtXDPG9">
                                        {" "}
                                        <i className="fa fa-play" />
                                        {" "}
                                      </a>
                                    </li>
                                    <li>
                                      <span>96 phút</span>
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
                      </div>
                      <div className="j_paging mt-4 ajax-cc-pagination-container" id="pagination-cc-16x9" data-format="16x9" />
                    </div>
                    <h4 className="fs-24 fw-bold mb-4">Short video</h4>
                    <div className="podcast_list" id="wrap-cc-9x16">
                      <div className="row gy-4" id="content-cc-9x16">
                        {DS_FORMAT_VERTICAL.map((item, i) => <FormatVertical key={i} {...item} />)}
                      </div>
                      <div className="j_paging mt-4 ajax-cc-pagination-container" id="pagination-cc-9x16" data-format="9x16">
                        <div className="wp-pagenavi" role="navigation">
                          <span aria-current="page" className="current">1</span>
                          {" "}
                          <a className="page-numbers" href="/creator/nguyen-van-quang/?creator_page_9x16=2">2</a>
                          {" "}
                          <a className="nextpostslink" href="/creator/nguyen-van-quang/?creator_page_9x16=2">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="dz-cohost">
                    <h4 className="fs-24 fw-bold mb-4">Đã từng trò chuyện với</h4>
                    <div className="dz-cohost-list">
                      <a className="dz-cohost-item" href="https://dezon.vn/creator/nguyen-tang-quang/">
                        <noscript />
                        <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2048%2048%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/07/DSC04338-scaled-e1784886807834-500x500.jpg" alt="Nguyễn Tăng Quang" width="48" height="48" loading="lazy" />
                        <span className="dz-cohost-txt">
                          <b>Nguyễn Tăng Quang</b>
                        </span>
                      </a>
                    </div>
                  </div>
                  <style>{".dz-cohost{margin:0 0 40px}.dz-cohost-list{display:flex;flex-direction:column;gap:12px}.dz-cohost-item{display:flex;align-items:center;gap:12px;padding:10px 14px;border:1px solid #e5e5e5;border-radius:12px;text-decoration:none;color:inherit;background:#fff}.dz-cohost-item:hover{border-color:#0a0a0a}.dz-cohost-item img{width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:center top;flex:0 0 48px}.dz-cohost-txt{display:flex;flex-direction:column;min-width:0}.dz-cohost-txt b{font-size:16px;font-weight:600;line-height:1.3}.dz-cohost-txt em{font-style:normal;font-size:13px;color:#6f6f6f;margin-top:2px}.dz-cohost-toggle{position:absolute;opacity:0;pointer-events:none}.dz-cohost-extra{display:none}.dz-cohost-toggle:checked~.dz-cohost-list .dz-cohost-extra{display:flex}.dz-cohost-toggle:checked~.dz-cohost-btn{display:none}.dz-cohost-btn{display:inline-block;margin-top:12px;padding:8px 18px;border:1px solid #0a0a0a;border-radius:999px;font-size:14px;cursor:pointer}"}</style>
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
      <style>{".podcast-ajax-loading {\n    opacity: 0.5;\n    pointer-events: none;\n    transition: opacity 0.3s;\n}"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator%2Fnguyen-van-quang%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcreator%2Fnguyen-van-quang%2F"} rel="nofollow" data-dz-acctpop-go="">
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
