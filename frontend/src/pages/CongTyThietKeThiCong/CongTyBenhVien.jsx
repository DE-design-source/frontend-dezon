// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /cong-ty-thiet-ke-thi-cong/benh-vien/ (bản gốc: html/cong-ty-thiet-ke-thi-cong/benh-vien/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_DZ_STUDIR_FAQ } from '../../data/congTyBenhVienData'
import DzFaqItem from './components/DzFaqItem'

export default function CongTyBenhVien() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="dz-studir">
        <div className="container">
          <nav className="dz-studir-bc" aria-label="breadcrumb">
            {" "}
            <a href="/">Trang chủ</a>
            {" "}
            <span>›</span>
            {" "}
            <a href="/tp/benh-vien/">Dự án Bệnh viện</a>
            {" "}
            <span>›</span>
            {" "}
            <span>Công ty thiết kế thi công</span>
          </nav>
          <h1 className="dz-studir-h1">{"Top công ty thiết kế & thi công Bệnh viện uy tín"}</h1>
          <p className="dz-studir-lead">
            <b>2 đơn vị</b>
            {" có công trình bệnh viện thực tế trên Dezon — xếp theo số dự án đã hoàn thiện."}
          </p>
          <p className="dz-studir-intro">
            {"Tổng hợp các công ty, studio kiến trúc có kinh nghiệm thiết kế và thi công bệnh viện tại Việt Nam. Xem hồ sơ năng lực, công trình thực tế và khu vực hoạt động để chọn đơn vị phù hợp. Xem thêm "}
            <a href="/tp/benh-vien/">mẫu thiết kế bệnh viện</a>
            {" thực tế."}
          </p>
          <div className="dz-studir-grid dz-collapsed" id="dz-studir-grid" data-init="24">
            {" "}
            <a className="dz-studir-card" href="https://dezon.vn/studio/mpnpartners/" data-loc="Hà Nội">
              {" "}
              <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" data-fav-title="MPN+Partners" data-fav-url="https://dezon.vn/studio/mpnpartners/" data-fav-thumb="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" aria-label="Yêu thích">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
              {" "}
              <span className="dz-studir-rank">#1</span>
              {" "}
              <span className="lazyload dz-studir-logo" data-bg="/wp-content/uploads/2026/05/327345228_579730606963001_780777613404216846_n-720x720.png" style={{
                backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
              }} />
              {" "}
              <span className="dz-studir-name">MPN+Partners</span>
              {" "}
              <span className="dz-studir-loc-tag">Hà Nội</span>
              {" "}
              <span className="dz-studir-cnt">
                <b>1</b>
                {" công trình bệnh viện"}
              </span>
              {" "}
              <span className="dz-studir-pj">
                <i style={{ backgroundImage: "url(/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-03-720x462.png)" }} />
              </span>
              {" "}
              <span className="dz-studir-exp">
                <i>Thiết kế kiến trúc</i>
              </span>
              {" "}
              <span className="dz-studir-go">Xem hồ sơ →</span>
              {" "}
            </a>
            {" "}
            <a className="dz-studir-card" href="https://dezon.vn/studio/ndc/" data-loc="Hà Nội">
              {" "}
              <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" data-fav-title="NDC" data-fav-url="https://dezon.vn/studio/ndc/" data-fav-thumb="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" aria-label="Yêu thích">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
              {" "}
              <span className="dz-studir-rank">#2</span>
              {" "}
              <span className="lazyload dz-studir-logo" data-bg="/wp-content/uploads/2026/05/1631344703097-720x720.jpeg" style={{
                backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
              }} />
              {" "}
              <span className="dz-studir-name">NDC</span>
              {" "}
              <span className="dz-studir-loc-tag">Hà Nội</span>
              {" "}
              <span className="dz-studir-cnt">
                <b>1</b>
                {" công trình bệnh viện"}
              </span>
              {" "}
              <span className="dz-studir-pj">
                <i style={{ backgroundImage: "url(/wp-content/uploads/2026/05/Hong-Ngoc-Hospital-03-720x462.png)" }} />
              </span>
              {" "}
              <span className="dz-studir-exp">
                <i>Thiết kế nội thất</i>
              </span>
              {" "}
              <span className="dz-studir-go">Xem hồ sơ →</span>
              {" "}
            </a>
          </div>
          <div className="dz-studir-seo">
            <h2>Tiêu chí chọn công ty thiết kế thi công bệnh viện</h2>
            <p>
              Khi chọn đơn vị thiết kế bệnh viện, nên ưu tiên kinh nghiệm thực tế với loại hình này, năng lực thi công trọn gói và khả năng tạo concept khác biệt. Tham khảo các loại hình liên quan:
            </p>
            <div className="dz-studir-rel">
              {" "}
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/nha-o/">Công ty thiết kế nhà ở</a>
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/biet-thu/">Công ty thiết kế biệt thự</a>
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/can-ho/">Công ty thiết kế căn hộ</a>
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/nha-pho/">Công ty thiết kế nhà phố</a>
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/khach-san/">Công ty thiết kế khách sạn</a>
              <a href="https://dezon.vn/cong-ty-thiet-ke-thi-cong/thuong-mai-van-phong/">
                {"Công ty thiết kế thương mại & văn phòng"}
              </a>
              <a className="dz-studir-rel-strong" href="/tp/benh-vien/">Dự án bệnh viện thực tế →</a>
            </div>
          </div>
          <div className="dz-studir-faq">
            <h2>Câu hỏi thường gặp khi thuê công ty thiết kế thi công bệnh viện</h2>
            {DS_DZ_STUDIR_FAQ.map((item, i) => <DzFaqItem key={i} {...item} />)}
          </div>
        </div>
      </div>
      <style>{".dz-studir{ padding:32px 0 56px; }\n\t.dz-studir .container{ max-width:1180px; margin:0 auto; padding:0 16px; }\n\t.dz-studir-bc{ font-size:13px; color:#999; margin-bottom:14px; }\n\t.dz-studir-bc a{ color:#666; text-decoration:none; } .dz-studir-bc a:hover{ color:#1a1a1a; } .dz-studir-bc span{ margin:0 6px; }\n\t.dz-studir-h1{ font-size:30px; font-weight:600; color:#1a1a1a; margin:0 0 8px; line-height:1.25; }\n\t.dz-studir-lead{ font-size:16px; color:#444; margin:0 0 6px; } .dz-studir-lead b{ color:#1a1a1a; }\n\t.dz-studir-intro{ font-size:14px; color:#888; line-height:1.7; margin:0 0 22px; max-width:760px; }\n\t.dz-studir-intro a, .dz-studir-seo a{ color:#1a1a1a; text-decoration:underline; text-underline-offset:2px; }\n\t.dz-studir-locs{ display:flex; gap:8px; flex-wrap:wrap; margin-bottom:22px; }\n\t.dz-studir-loc{ font-size:13px; padding:7px 15px; border-radius:999px; border:1px solid #e5e5e5; background:#fff; color:#555; cursor:pointer; transition:all .15s; }\n\t.dz-studir-loc span{ color:#bbb; font-weight:600; } .dz-studir-loc:hover{ border-color:#1a1a1a; color:#1a1a1a; }\n\t.dz-studir-loc.active{ background:#1a1a1a; border-color:#1a1a1a; color:#fff; } .dz-studir-loc.active span{ color:rgba(255,255,255,.6); }\n\t.dz-studir-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }\n\t.dz-studir-card{ display:flex; flex-direction:column; align-items:flex-start; text-decoration:none; padding:18px 16px; border:1px solid #ececec; border-radius:14px; background:#fff; position:relative; transition:box-shadow .2s, transform .2s; }\n\t.dz-studir-card:hover{ box-shadow:0 8px 26px rgba(0,0,0,.09); transform:translateY(-3px); }\n\t.dz-studir-rank{ position:absolute; top:13px; right:15px; font-size:12px; font-weight:700; color:#ccc; }\n\t.dz-studir-logo{ width:60px; height:60px; border-radius:14px; background:#f3f3f3 center/cover no-repeat; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:600; color:#aaa; margin-bottom:13px; }\n\t.dz-studir-name{ font-size:15.5px; font-weight:600; color:#1a1a1a; line-height:1.3; }\n\t.dz-studir-loc-tag{ font-size:12.5px; color:#999; margin-top:3px; }\n\t.dz-studir-cnt{ font-size:13px; color:#666; margin-top:9px; } .dz-studir-cnt b{ color:#1a1a1a; }\n\t.dz-studir-pj{ display:flex; gap:6px; width:100%; margin-top:10px; }\n\t.dz-studir-pj i{ flex:1; aspect-ratio:4/3; border-radius:7px; background:#f1f1f1 center/cover no-repeat; display:block; }\n\t.dz-studir-exp{ display:flex; gap:6px; flex-wrap:wrap; margin-top:11px; }\n\t.dz-studir-exp i{ font-style:normal; font-size:11.5px; padding:3px 9px; border-radius:999px; background:#f5f5f5; color:#777; }\n\t.dz-studir-go{ font-size:13px; color:#1a1a1a; font-weight:600; margin-top:13px; }\n\t.dz-collapsed .dz-studir-card:nth-child(n+25){ display:none; }\n\t.dz-studir-more{ text-align:center; margin-top:26px; }\n\t.dz-studir-more button{ font-size:14px; padding:11px 26px; border:1px solid #1a1a1a; border-radius:999px; background:#fff; color:#1a1a1a; font-weight:600; cursor:pointer; transition:all .15s; }\n\t.dz-studir-more button:hover{ background:#1a1a1a; color:#fff; }\n\t.dz-studir-seo{ margin-top:48px; padding:28px 30px; background:#f7f7f7; border-radius:16px; }\n\t.dz-studir-seo h2{ font-size:20px; font-weight:600; color:#1a1a1a; margin:0 0 10px; }\n\t.dz-studir-seo p{ font-size:14px; color:#555; line-height:1.75; margin:0 0 14px; }\n\t.dz-studir-rel{ display:flex; gap:9px; flex-wrap:wrap; }\n\t.dz-studir-rel a{ font-size:13px; padding:7px 15px; border-radius:999px; border:1px solid #e2e2e2; background:#fff; text-decoration:none; color:#444; }\n\t.dz-studir-rel a:hover{ border-color:#1a1a1a; color:#1a1a1a; }\n\t.dz-studir-rel a.dz-studir-rel-strong{ background:#1a1a1a; color:#fff; border-color:#1a1a1a; }\n\t@media(max-width:1024px){ .dz-studir-grid{ grid-template-columns:repeat(3,1fr); } }\n\t@media(max-width:720px){ .dz-studir-grid{ grid-template-columns:repeat(2,1fr); } .dz-studir-h1{ font-size:24px; } }\n\t.dz-studir-faq{ margin-top:40px; }\n\t.dz-studir-faq h2{ font-size:22px; font-weight:600; color:#1a1a1a; margin:0 0 16px; }\n\t.dz-faq-item{ border:1px solid #ececec; border-radius:12px; padding:0 18px; margin-bottom:10px; background:#fff; }\n\t.dz-faq-item summary{ list-style:none; cursor:pointer; padding:16px 0; font-size:15.5px; font-weight:600; color:#1a1a1a; display:flex; justify-content:space-between; align-items:center; gap:12px; }\n\t.dz-faq-item summary::-webkit-details-marker{ display:none; }\n\t.dz-faq-item summary::after{ content:'+'; font-size:22px; color:#999; font-weight:400; line-height:1; }\n\t.dz-faq-item[open] summary::after{ content:'\\2212'; }\n\t.dz-faq-a{ padding:0 0 18px; font-size:14.5px; color:#555; line-height:1.75; }"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcong-ty-thiet-ke-thi-cong%2Fbenh-vien%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fcong-ty-thiet-ke-thi-cong%2Fbenh-vien%2F"} rel="nofollow" data-dz-acctpop-go="">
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
