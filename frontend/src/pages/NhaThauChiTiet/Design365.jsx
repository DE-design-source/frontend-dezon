// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-thau/365-design/ (bản gốc: html/nha-thau/365-design/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META } from '../../data/design365Data'

export default function Design365() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="dzcp">
        <div className="dzcp-wrap">
          <nav className="dzcp-bc" aria-label="breadcrumb">
            {" "}
            <a href="/">Trang chủ</a>
            {" "}
            <span>›</span>
            {" "}
            <a href="https://dezon.vn/contractors/">Nhà thầu thi công</a>
            {" "}
            <span>›</span>
            {" "}
            <span>365 design</span>
          </nav>
          <header className="dzcp-head">
            {" "}
            <span className="lazyload dzcp-logo" data-bg="/wp-content/uploads/2026/06/D2510-Apartment-1.jpg" style={{
              backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
            }} />
            <div className="dzcp-idt">
              <h1 className="dzcp-name">365 design</h1>
              <p className="dzcp-sub">Nhà thầu thi công · Căn Hộ</p>
            </div>
            <div className="dzcp-stats">
              {" "}
              <span className="dzcp-stat">
                <b>1</b>
                {" dự án trên Dezon"}
              </span>
              {" "}
              <span className="dzcp-stat">
                <b>Hà Nội</b>
              </span>
              {" "}
              <span className="dzcp-stat" title="Năm hoàn thiện của các công trình được ghi nhận trên Dezon">
                {"Công trình "}
                <b>2021</b>
              </span>
            </div>
            <div className="dzcp-cta">
              {" "}
              <a className="dzcp-btn dz-quote-open" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20nh%E1%BA%ADn%20b%C3%A1o%20gi%C3%A1%20thi%20c%C3%B4ng%20t%E1%BB%AB%20nh%C3%A0%20th%E1%BA%A7u%20365%20design" rel="nofollow">
                Yêu cầu báo giá
              </a>
              {" "}
              <a className="dzcp-btn dzcp-btn-ghost dz-cta-contact" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20Dezon%20li%C3%AAn%20h%E1%BB%87%20t%C6%B0%20v%E1%BA%A5n%20v%E1%BB%81%20nh%C3%A0%20th%E1%BA%A7u%20365%20design" rel="nofollow">
                Nhắn tin
              </a>
              {" "}
              <a className="dzcp-btn dzcp-btn-ghost" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20nh%E1%BA%ADn%20h%E1%BB%93%20s%C6%A1%20n%C4%83ng%20l%E1%BB%B1c%20c%E1%BB%A7a%20nh%C3%A0%20th%E1%BA%A7u%20365%20design" rel="nofollow">
                Hồ sơ năng lực
              </a>
              {" "}
              <a className="dzcp-icon" href="tel:0935489789" aria-label="Gọi hotline Dezon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.2 2 2 0 0 1 4.11 1h2a2 2 0 0 1 2 1.72c.13.94.36 1.86.7 2.73a2 2 0 0 1-.45 2.11L7.1 8.82a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.87.34 1.79.57 2.73.7A2 2 0 0 1 22 16.92Z" />
                  <path d="M15 2a7 7 0 0 1 7 7" />
                  <path d="M15 6a3 3 0 0 1 3 3" />
                </svg>
              </a>
              {" "}
              <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/06/D2510-Apartment-1.jpg" data-fav-title="365 design" data-fav-url="/nha-thau/365-design/" data-fav-thumb="/wp-content/uploads/2026/06/D2510-Apartment-1.jpg" aria-label="Yêu thích">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
            </div>
          </header>
          <nav className="dzcp-tabs">
            {" "}
            <a href="#gioi-thieu" className="is-active">Giới thiệu</a>
            {" "}
            <a href="#cong-trinh">Công trình thực tế</a>
            {" "}
            <a href="#nha-cung-cap">Nhà cung cấp</a>
            {" "}
            <a className="dz-quote-open dzq-tab" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20nh%E1%BA%ADn%20b%C3%A1o%20gi%C3%A1%20thi%20c%C3%B4ng%20t%E1%BB%AB%20nh%C3%A0%20th%E1%BA%A7u%20365%20design" rel="nofollow">
              Báo giá
            </a>
          </nav>
          <section className="dzcp-sec" id="gioi-thieu">
            <h2 className="dzcp-h2">Giới thiệu</h2>
            <p className="dzcp-desc">
              {" "}
              <b>365 design</b>
              {" là đơn vị nhà thầu thi công có "}
              <b>1</b>
              {" công trình được ghi nhận trên thư viện dữ liệu Dezon, tập trung ở nhóm căn hộ tại Hà Nội. Các công trình được ghi nhận có năm hoàn thiện từ "}
              <b>2021</b>
              . Hồ sơ dưới đây được tổng hợp tự động từ các dự án thực tế mà nhà thầu tham gia thi công.
            </p>
            <div className="dzcp-partners">
              {" "}
              <span className="dzcp-plabel">Đã phối hợp cùng:</span>
              {" "}
              <a href="https://dezon.vn/studio/365-design/">365 design</a>
            </div>
          </section>
          <section className="dzcp-sec" id="cong-trinh">
            <h2 className="dzcp-h2">
              {"Công trình thực tế "}
              <span className="dzcp-count">1</span>
            </h2>
            <div className="dzcp-grid" id="dzcp-grid">
              {" "}
              <a className="dzcp-card" href="https://dezon.vn/du-an/d2510-apartment/" data-cats=" can-ho ">
                {" "}
                <span className="lazyload dzcp-img" data-bg="/wp-content/uploads/2026/06/D2510-Apartment-1.jpg" style={{
                  backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                }} />
                {" "}
                <span className="dzcp-pt">D2510 Apartment</span>
                {" "}
              </a>
            </div>
          </section>
          <section className="dzcp-sec" id="nha-cung-cap">
            <h2 className="dzcp-h2">
              {"Nhà cung cấp & thương hiệu trong công trình "}
              <span className="dzcp-count">2</span>
            </h2>
            <p className="dzcp-desc">
              Các đơn vị cung ứng vật liệu, thiết bị được ghi nhận trong những công trình 365 design tham gia thi công.
            </p>
            <div className="dzcp-partners" style={{ marginTop: "14px" }}>
              {" "}
              <a href="https://shop.dezon.vn/sup/neolith/">Neolith</a>
              {" "}
              <a href="https://shop.dezon.vn/sup/noi-that-d-home/">Nội Thất D-Home</a>
            </div>
          </section>
        </div>
      </div>
      <style>{".dzcp{background:#fff;}\n.dzcp-wrap{max-width:1320px;margin:0 auto;padding:26px 24px 64px;} /* DZ-DECK0919-S3: khung ngang bằng header site */\n.dzcp-bc{font-size:13px;color:#999;margin-bottom:18px;}\n.dzcp-bc a{color:#666;text-decoration:none;} .dzcp-bc a:hover{color:#1a1a1a;} .dzcp-bc span{margin:0 6px;}\n.dzcp-head{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding-bottom:20px;border-bottom:1px solid #eee;}\n.dzcp-logo{flex:0 0 78px;width:78px;height:78px;border-radius:16px;background:#f3f3f3 center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:600;color:#bbb;}\n.dzcp-idt{flex:0 1 auto;min-width:0;margin-right:auto;}\n.dzcp-stats{margin:0 auto;}\n.dzcp-icon{display:inline-flex;align-items:center;justify-content:center;width:42px;height:34px;border:1px solid #d4d4d4;border-radius:999px;color:#1a1a1a;text-decoration:none;}\n.dzcp-icon:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzcp-cta .dzcp-btn{padding:9px 18px;font-size:13.5px;}\n.dzcp-cta .dz-ent-heart{width:42px!important;height:34px!important;border-radius:999px!important;}\n@media(max-width:991px){.dzcp-stats{margin:0;}.dzcp-cta{flex-wrap:wrap;}}\n.dzcp-name{font-size:30px;font-weight:600;color:#1a1a1a;margin:0 0 4px;line-height:1.2;}\n.dzcp-sub{font-size:14px;color:#888;margin:0;}\n.dzcp-stats{display:flex;flex-direction:column;gap:4px;font-size:13.5px;color:#777;}\n.dzcp-stat b{color:#1a1a1a;font-weight:600;}\n.dzcp-cta{display:flex;align-items:center;gap:10px;position:relative;}\n.dzcp-btn{display:inline-flex;align-items:center;gap:7px;background:#1a1a1a;color:#fff;font-size:14px;font-weight:600;padding:11px 20px;border-radius:999px;text-decoration:none;transition:opacity .15s;border:1px solid #1a1a1a;}\n.dzcp-btn:hover{opacity:.85;color:#fff;}\n.dzcp-btn-ghost{background:#fff;color:#1a1a1a;border:1px solid #d4d4d4;}\n.dzcp-btn-ghost:hover{color:#1a1a1a;border-color:#1a1a1a;opacity:1;}\n.dzcp-cta .dz-ent-heart{position:static;width:42px;height:42px;box-shadow:none;border:1px solid #e5e5e5;}\n.dzcp-tabs{display:flex;gap:24px;border-bottom:1px solid #eee;margin:0 0 26px;overflow-x:auto;scrollbar-width:none;}\n.dzcp-tabs::-webkit-scrollbar{display:none}\n.dzcp-tabs a{padding:14px 2px;font-size:14.5px;color:#777;text-decoration:none;white-space:nowrap;border-bottom:2px solid transparent;}\n.dzcp-tabs a:hover{color:#1a1a1a;} .dzcp-tabs a.is-active{color:#1a1a1a;font-weight:600;border-bottom-color:#1a1a1a;}\n.dzcp-sec{margin-bottom:44px;scroll-margin-top:90px;}\n.dzcp-h2{font-size:20px;font-weight:600;color:#1a1a1a;margin:0 0 14px;}\n.dzcp-count{font-size:14px;color:#aaa;font-weight:500;}\n.dzcp-desc{font-size:15px;line-height:1.8;color:#555;max-width:900px;margin:0;}\n.dzcp-partners{margin-top:16px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;}\n.dzcp-plabel{font-size:13px;color:#999;}\n.dzcp-partners a{font-size:13px;padding:6px 13px;border-radius:999px;border:1px solid #e5e5e5;color:#444;text-decoration:none;}\n.dzcp-partners a:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzcp-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;}\n.dzcp-chip{font-size:13px;padding:7px 15px;border-radius:999px;border:1px solid #e5e5e5;background:#fff;color:#555;cursor:pointer;transition:all .15s;}\n.dzcp-chip:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzcp-chip.is-active{background:#1a1a1a;border-color:#1a1a1a;color:#fff;}\n.dzcp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}\n.dzcp-card{text-decoration:none;color:inherit;display:block;}\n.dzcp-img{display:block;width:100%;aspect-ratio:4/3;border-radius:12px;background:#f1f1f1 center/cover no-repeat;transition:transform .2s;}\n.dzcp-card:hover .dzcp-img{transform:translateY(-3px);}\n.dzcp-pt{display:block;margin-top:9px;font-size:14.5px;font-weight:500;color:#1a1a1a;line-height:1.35;}\n.dzcp-empty{color:#888;}\n@media(max-width:991px){.dzcp-grid{grid-template-columns:repeat(2,1fr);}}\n@media(max-width:600px){.dzcp-grid{grid-template-columns:1fr;}.dzcp-name{font-size:24px;}.dzcp-stats{flex-direction:row;gap:14px;}}"}</style>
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
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
      <div className="dzq-overlay" id="dzq-overlay" role="dialog" aria-modal="true" aria-labelledby="dzq-title" hidden>
        <div className="dzq-modal">
          <aside className="dzq-brand">
            {" "}
            <svg className="dzq-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.3 234.4" role="img" aria-label="DEZON">
              <path fill="#FFFFFF" d="M556.1,205.3" />
              <path fill="#FFFFFF" d="M478.9,162.6" />
              <g>
                <g>
                  <path fill="#FFFFFF" d="M91.3,51.8H36.5c0,0-0.9,0-1.1,0.2c-0.2,0.4,0,0.7,0.4,1.3c2.2,3.1,3.3,6.8,3.3,10.7v96.2c0,1.7,1.3,3.1,3.1,3.1h48.5 c14,0,53.4-8.1,53.4-57.5C144.3,56.3,105.1,51.8,91.3,51.8 M81.5,148H68.6V67.3h12.9c22.7,0,30.8,11.6,30.8,38.5 S102.7,148,81.5,148" />
                </g>
                <path fill="#FFFFFF" d="M471.6,53.9" />
                <path fill="#FFFFFF" d="M234.2,75.4c1.3,0,2.4-1.1,2.4-2.4V58.3c0-2.8-2.3-5-5-5h-74.1c-2.8,0-5,2.3-5,5v9.8V73v26v17.3V143v4.6v10.1 c0,2.8,2.3,5,5,5h74.1c2.8,0,5-2.3,5-5V143c0-1.3-1.1-2.4-2.4-2.4h-59.7v-21.9h59.7c1.3,0,2.4-1.1,2.4-2.4V99 c0-1.3-1.1-2.4-2.4-2.4h-59.7V75.4H234.2z" />
                <path fill="#FFFFFF" d="M36.2,51.8" />
                <path fill="#FFFFFF" d="M247.9,143.2L305,76.7c0.7-0.9,0.2-2.2-1.1-2.2h-48c-4,0-7.3-3.3-7.3-7.3v-7.1c0-3.8,3.1-6.8,6.8-6.8h79 c1.7,0,3.1,1.4,3.1,3.1V71c0,0.2-0.2,0.7-0.2,0.9l-58,67.4c-0.7,0.9-0.2,2.2,1.1,2.2h52c2.8,0,5,2.4,5,5v8.9c0,3.9-3.2,7.1-7.1,7.1 h-77.1c-3.9,0-7.1-3.2-7.1-7.1v-9c0-0.4,0.1-0.7,0.3-1C247.2,144.4,247.3,144.1,247.9,143.2z" />
                <path fill="#FFFFFF" d="M452.8,107.7c0,7.7-1.5,14.9-4.4,21.7c-2.8,6.8-7,12.5-12,17.5s-10.9,9-17.7,11.8c-6.8,2.8-14,4.4-21.7,4.4 s-14.9-1.5-21.7-4.4c-6.8-2.8-12.5-6.8-17.5-11.8s-9-10.9-11.8-17.5c-2.8-6.8-4.4-14-4.4-21.7s1.5-14.9,4.4-21.7 c2.8-6.8,6.8-12.7,11.8-17.7s10.9-9,17.5-11.8c6.8-2.8,14-4.4,21.7-4.4s14.9,1.5,21.7,4.4c6.8,2.8,12.7,6.8,17.7,11.8 s9,10.9,12,17.7C451.3,92.7,452.8,99.9,452.8,107.7z M397.3,74.7c-4.6,0-8.7,0.9-12.7,2.6c-3.9,1.7-7.4,4.2-10.3,7.2 c-3.1,3.1-5.2,6.6-7,10.5c-1.7,3.9-2.6,8.1-2.6,12.7s0.9,8.7,2.6,12.7s4.2,7.4,7,10.3c2.8,3.1,6.3,5.2,10.3,7 c3.9,1.7,8.1,2.6,12.7,2.6s8.7-0.9,12.7-2.6c3.9-1.7,7.4-4.2,10.3-7c3.1-2.8,5.2-6.3,7-10.3c1.7-3.9,2.6-8.1,2.6-12.7 S429,99,427.3,95c-1.7-3.9-3.9-7.4-7-10.5c-2.8-3.1-6.3-5.5-10.3-7.2C406,75.6,401.9,74.7,397.3,74.7z" />
                <path fill="#FFFFFF" d="M547.5,53.3h-6.1c-2.8,0-5,2.2-5,5l0,0v9.3l0,0v53l-51.2-67.4h-22.1h-2.8c0,0-0.9,0-1.1,0.2c-0.2,0.4,0,0.7,0.4,1.3 c2.2,3.1,3.3,6.8,3.3,10.7V148v0.1v9.3c0,0.1,0,0.2,0,0.2c0.1,2.7,2.3,4.8,5,4.8h6.1h12.5V93.1l52.9,69.5H560V53.3H547.5z" />
              </g>
            </svg>
            <h2 className="dzq-title" id="dzq-title">Yêu cầu báo giá</h2>
            <p className="dzq-sub">Tôi muốn nhận báo giá chi tiết theo nội dung dưới đây</p>
            <div className="dzq-rule" />
            <div className="dzq-list">
              <div className="dzq-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5cb2f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Phản hồi trong 24h làm việc</span>
              </div>
              <div className="dzq-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5cb2f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{"Báo giá theo bản vẽ & BOQ"}</span>
              </div>
            </div>
          </aside>
          <form className="dzq-form" id="dzq-form" noValidate encType="multipart/form-data">
            <div className="dzq-heading">Thông tin liên hệ</div>
            <div className="dzq-target" id="dzq-target" />
            <div className="dzq-row">
              <div className="dzq-field">
                <div className="dzq-label">
                  {"Bạn là "}
                  <span className="req">*</span>
                </div>
                <div className="dzq-chips" id="dzq-who">
                  {" "}
                  <button type="button" className="dzq-chip is-active" data-value="business">
                    <span className="dzq-dot" />
                    <span>Doanh nghiệp</span>
                  </button>
                  {" "}
                  <button type="button" className="dzq-chip" data-value="personal">
                    <span className="dzq-dot" />
                    <span>Cá nhân</span>
                  </button>
                </div>
              </div>
              <div className="dzq-field">
                <label className="dzq-label" htmlFor="dzq-name">
                  {"Tên "}
                  <span className="req">*</span>
                </label>
                <input className="dzq-input" id="dzq-name" name="name" type="text" placeholder="Nhập tên" maxLength="150" required />
              </div>
            </div>
            <div className="dzq-row">
              <div className="dzq-field">
                <label className="dzq-label" htmlFor="dzq-phone">
                  {"Số điện thoại "}
                  <span className="req">*</span>
                </label>
                <input className="dzq-input" id="dzq-phone" name="phone" type="tel" placeholder="0xxxxxxxxx" maxLength="20" required />
              </div>
              <div className="dzq-field">
                <label className="dzq-label" htmlFor="dzq-email">
                  {"Email "}
                  <span className="req">*</span>
                </label>
                <input className="dzq-input" id="dzq-email" name="email" type="email" placeholder="example@email.com" maxLength="150" required />
              </div>
            </div>
            <div className="dzq-row dzq-row--files">
              <div className="dzq-field">
                <div className="dzq-label">Bản vẽ / BOQ đính kèm</div>
                {" "}
                <label className="dzq-file" htmlFor="dzq-files">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21.4 11.1 12.3 20.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8" />
                  </svg>
                  <span data-file-label="">Chọn file</span>
                </label>
                {" "}
                <input id="dzq-files" type="file" accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png,.webp,.zip,.rar,.xls,.xlsx,.csv,.doc,.docx" multiple hidden />
                <div className="dzq-files" id="dzq-filelist" aria-live="polite" />
              </div>
              <div className="dzq-field">
                <label className="dzq-label" htmlFor="dzq-note">Nội dung</label>
                <textarea className="dzq-input dzq-textarea" id="dzq-note" name="note" rows="1" maxLength="3000" placeholder="Nhập yêu cầu tại đây" />
              </div>
            </div>
            {" "}
            <input type="hidden" name="customerType" id="dzq-who-val" value="business" />
            {" "}
            <input type="text" className="dzq-hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <div className="dzq-row">
              <p className="dzq-msg" id="dzq-msg" role="status" />
              <button type="submit" className="dzq-submit">Gửi yêu cầu báo giá</button>
            </div>
          </form>
          {" "}
          <button type="button" className="dzq-close" id="dzq-close" aria-label="Đóng">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
      </div>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
      <style id="dz-ctwall-css">{"#dz-ctwall{position:fixed;inset:0;z-index:100000;display:none;\n  background:rgba(255,255,255,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);}\n#dz-ctwall.is-on{display:flex;align-items:center;justify-content:center;}\n#dz-ctwall .box{width:min(420px,calc(100vw - 32px));background:#fff;border-radius:16px;\n  padding:34px 30px 30px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.22);}\n#dz-ctwall .box img{height:28px;margin-bottom:18px;}\n#dz-ctwall .box h2{margin:0 0 8px;font-size:20px;font-weight:700;color:#111;}\n#dz-ctwall .box p{margin:0 0 22px;font-size:14.5px;line-height:1.55;color:#666;}\n#dz-ctwall .box a{display:block;padding:13px;border-radius:9px;background:#0A0A0A;color:#fff;\n  font-size:15px;font-weight:600;text-decoration:none;}\n#dz-ctwall .box a:hover{background:#000;}\n#dz-ctwall .box .sub{margin:14px 0 0;font-size:12.5px;color:#999;}\n#dz-ctwall .box{position:relative;}\n#dz-ctwall .dz-ctwall-x{position:absolute;top:10px;right:10px;width:32px;height:32px;padding:0;\n  border:0;border-radius:50%;background:transparent;color:#9aa0a6;font-size:22px;line-height:32px;\n  cursor:pointer;display:flex;align-items:center;justify-content:center;}\n#dz-ctwall .dz-ctwall-x:hover{background:#f1f3f4;color:#111;}\n#dz-ctwall .dz-ctwall-x:focus-visible{outline:2px solid #0A0A0A;outline-offset:2px;}\nhtml.dz-ctwall-lock,body.dz-ctwall-lock{overflow:hidden!important;}"}</style>
      <div id="dz-ctwall" role="dialog" aria-modal="true" aria-labelledby="dz-ctwall-title">
        <div className="box">
          {" "}
          <button type="button" className="dz-ctwall-x" aria-label="Đóng">×</button>
          {" "}
          <noscript />
          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/03/Dezon-2026-SVG-black.svg" alt="Dezon" />
          <h2 id="dz-ctwall-title">Đăng nhập để xem tiếp</h2>
          <p>
            Hồ sơ nhà thầu là dữ liệu dành cho thành viên Dezon. Đăng nhập miễn phí để xem đầy đủ năng lực, dự án đã thực hiện và thông tin liên hệ.
          </p>
          {" "}
          <a href={"/?trigger_sso=1&return_after="} data-sso-base={"/?trigger_sso=1&return_after="} rel="nofollow">
            Đăng nhập / Tạo tài khoản
          </a>
          <p className="sub">Miễn phí · đăng nhập bằng Google</p>
        </div>
      </div>
    </PageShell>
  )
}
