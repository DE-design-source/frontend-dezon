// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-thau/du-an-moi/ (bản gốc: html/nha-thau/du-an-moi/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_DZNT_PCARD } from '../../data/nhaThauDuAnMoiData'
import DzntPcard from './components/DzntPcard'

export default function NhaThauDuAnMoi() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="dz-dc dz-dc-duanmoi">
        <main style={{ maxWidth: "1320px", margin: "0 auto", padding: "32px 24px 0" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            color: "#888888",
            marginBottom: "28px",
          }}>
            {" "}
            <a href="/nha-thau/" style={{ color: "#666666" }}>Danh sách nhà thầu</a>
            {" "}
            <span>/</span>
            {" "}
            <span style={{ color: "#0A0A0A", fontWeight: "500" }}>Dự án mới cập nhật</span>
          </div>
          <section id="du-an-moi">
            <div style={{ maxWidth: "760px", margin: "0 0 28px" }}>
              <h1 style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: "36px",
                fontWeight: "700",
                lineHeight: "1.2",
                margin: "0 0 12px",
                color: "#0A0A0A",
              }}>
                Dự án mới cập nhật
              </h1>
              <p style={{ fontSize: "16px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                Công trình mới nhất do các nhà thầu trên Dezon cập nhật, xếp theo ngày đăng
              </p>
            </div>
            <div data-dc-plist="" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {DS_DZNT_PCARD.map((item, i) => <DzntPcard key={i} {...item} />)}
            </div>
            <div data-dc-ppager="" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "36px 0 12px" }} />
          </section>
        </main>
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
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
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
