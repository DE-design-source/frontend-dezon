// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /mau-thiet-ke/kien-truc/ (bản gốc: html/mau-thiet-ke/kien-truc/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_DZMTK_CHIPS, DS_DZMTK_CHIPS_2, DS_DZMTK_GRID } from '../../data/mauThietKeKienTrucData'
import DzmtkChip from './components/DzmtkChip'
import DzmtkCard from './components/DzmtkCard'

export default function MauThietKeKienTruc() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="dzmtk">
        <div className="dzmtk-wrap">
          <nav className="dzmtk-bc" aria-label="breadcrumb">
            {" "}
            <a href="/">Trang chủ</a>
            {" "}
            <span>›</span>
            {" "}
            <a href="/mau-thiet-ke/">Mẫu thiết kế</a>
            {" "}
            <span>›</span>
            {" "}
            <span>Kiến trúc</span>
          </nav>
          <h1 className="dzmtk-h1">Mẫu kiến trúc</h1>
          <p className="dzmtk-lead">
            Thư viện phương án thiết kế do Dezon tổng hợp — mỗi mẫu kèm hình ảnh và phân tích vật liệu, công năng để gia chủ tham khảo trước khi xây.
          </p>
          <div className="dzmtk-filters">
            <div className="dzmtk-row">
              {" "}
              <span className="dzmtk-rlabel">Loại</span>
              <div className="dzmtk-chips">
                {" "}
                <a className="dzmtk-chip is-active" href="/mau-thiet-ke/">Tất cả</a>
                {" "}
                {DS_DZMTK_CHIPS.map((item, i) => [i > 0 && ' ', <DzmtkChip key={i} {...item} />])}
              </div>
            </div>
            <div className="dzmtk-row">
              {" "}
              <span className="dzmtk-rlabel">Phong cách</span>
              <div className="dzmtk-chips">
                {" "}
                <a className="dzmtk-chip is-active" href="/mau-thiet-ke/kien-truc/">Tất cả</a>
                {" "}
                {DS_DZMTK_CHIPS_2.map((item, i) => [i > 0 && ' ', <DzmtkChip key={i} {...item} />])}
              </div>
            </div>
            <div className="dzmtk-row">
              {" "}
              <span className="dzmtk-rlabel">Số tầng</span>
              <div className="dzmtk-chips">
                {" "}
                <a className="dzmtk-chip is-active" href="/mau-thiet-ke/kien-truc/">Tất cả</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href="/mau-thiet-ke/kien-truc/?so-tang=1">1 tầng</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href="/mau-thiet-ke/kien-truc/?so-tang=2">2 tầng</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href="/mau-thiet-ke/kien-truc/?so-tang=3">3 tầng</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href="/mau-thiet-ke/kien-truc/?so-tang=4">4 tầng</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href="/mau-thiet-ke/kien-truc/?so-tang=5">5 tầng +</a>
                {" "}
                <span className="dzmtk-hint">Chọn được nhiều</span>
              </div>
            </div>
            <div className="dzmtk-row">
              {" "}
              <span className="dzmtk-rlabel">Diện tích đất</span>
              <div className="dzmtk-chips">
                <form className="dzmtk-land" method="get" action="/mau-thiet-ke/kien-truc/">
                  {" "}
                  <label className="dzmtk-dim">
                    {" "}
                    <input type="text" inputMode="decimal" name="ngang" placeholder="Ngang" aria-label="Chiều ngang đất (m)" autoComplete="off" defaultValue="" />
                    {" "}
                    <span>m</span>
                    {" "}
                  </label>
                  {" "}
                  <span className="dzmtk-x">×</span>
                  {" "}
                  <label className="dzmtk-dim">
                    {" "}
                    <input type="text" inputMode="decimal" name="sau" placeholder="Sâu" aria-label="Chiều sâu đất (m)" autoComplete="off" defaultValue="" />
                    {" "}
                    <span>m</span>
                    {" "}
                  </label>
                  {" "}
                  <button type="submit" className="dzmtk-sr">Lọc theo diện tích đất</button>
                </form>
                {" "}
                <span className="dzmtk-or">hoặc</span>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=4&sau=10"}>4 × 10</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=5&sau=10"}>5 × 10</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=6&sau=10"}>6 × 10</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=6&sau=12"}>6 × 12</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=9&sau=12"}>9 × 12</a>
                {" "}
                <a className="dzmtk-chip" aria-pressed="false" href={"/mau-thiet-ke/kien-truc/?ngang=12&sau=10"}>12 × 10</a>
              </div>
            </div>
          </div>
          <div className="dzmtk-grid">
            {" "}
            {DS_DZMTK_GRID.map((item, i) => [i > 0 && ' ', <DzmtkCard key={i} {...item} />])}
          </div>
          <div className="dzmtk-pg">
            <span aria-current="page" className="page-numbers current">1</span>
            {" "}
            <a className="page-numbers" href="https://dezon.vn/mau-thiet-ke/kien-truc/page/2/">2</a>
            {" "}
            <a className="page-numbers" href="https://dezon.vn/mau-thiet-ke/kien-truc/page/3/">3</a>
            {" "}
            <span className="page-numbers dots">…</span>
            {" "}
            <a className="page-numbers" href="https://dezon.vn/mau-thiet-ke/kien-truc/page/21/">21</a>
            {" "}
            <a className="next page-numbers" href="https://dezon.vn/mau-thiet-ke/kien-truc/page/2/">›</a>
          </div>
        </div>
      </div>
      <style>{".dzmtk-wrap{max-width:1180px;margin:0 auto;padding:26px 16px 64px;}\n.dzmtk-bc{font-size:13px;color:#999;margin-bottom:16px;}\n.dzmtk-bc a{color:#666;text-decoration:none;} .dzmtk-bc a:hover{color:#1a1a1a;} .dzmtk-bc span{margin:0 6px;}\n.dzmtk-h1{font-size:32px;font-weight:600;color:#1a1a1a;margin:0 0 8px;line-height:1.2;}\n.dzmtk-lead{font-size:15px;color:#777;max-width:820px;margin:0 0 12px;line-height:1.7;}\n.dzmtk-views{position:absolute;left:8px;bottom:8px;display:inline-flex;align-items:center;gap:4px;background:rgba(10,10,10,.62);color:#fff;font-size:12px;font-weight:600;line-height:1;padding:5px 8px;border-radius:999px;backdrop-filter:blur(4px);}\n.dzmtk-views svg{display:block;}\n/* Bộ lọc 4 hàng: nhãn cột trái cố định, chip bên phải tự xuống dòng. */\n.dzmtk-filters{display:flex;flex-direction:column;gap:6px;margin-bottom:26px;}\n.dzmtk-row{display:flex;align-items:flex-start;gap:12px;}\n.dzmtk-rlabel{flex:0 0 96px;font-size:13px;color:#555;line-height:26px;}\n.dzmtk-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;}\n.dzmtk-chip{display:inline-flex;align-items:center;gap:5px;height:26px;box-sizing:border-box;font-size:12.5px;font-weight:500;padding:0 11px;border-radius:999px;border:1px solid #e3e3e3;background:#fff;color:#1a1a1a;text-decoration:none;transition:all .15s;white-space:nowrap;}\n.dzmtk-chip span{color:#8a8a8a;font-weight:600;font-size:.95em;}\n.dzmtk-hint{font-size:12px;color:#999;margin-left:4px;}\n.dzmtk-land{display:inline-flex;align-items:center;gap:6px;margin:0;}\n.dzmtk-dim{position:relative;display:inline-flex;align-items:center;margin:0;}\n.dzmtk-dim input{width:96px;height:26px;box-sizing:border-box;border:1px solid #e3e3e3;border-radius:8px;padding:0 24px 0 10px;font-size:12.5px;color:#1a1a1a;background:#fff;outline:0;font-family:inherit;transition:border-color .15s;}\n.dzmtk-dim input::placeholder{color:#a3a3a3;}\n.dzmtk-dim input:focus{border-color:#1a1a1a;}\n.dzmtk-dim span{position:absolute;right:10px;font-size:12px;color:#8a8a8a;pointer-events:none;}\n.dzmtk-x{color:#a3a3a3;font-size:12.5px;}\n.dzmtk-or{font-size:12.5px;color:#8a8a8a;margin:0 4px;}\n.dzmtk-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;}\n@media(max-width:767px){\n.dzmtk-filters{gap:10px;}\n.dzmtk-row{flex-direction:column;gap:5px;}\n.dzmtk-rlabel{flex:none;line-height:1.4;font-size:12.5px;color:#888;}\n.dzmtk-chip{height:30px;padding:0 12px;font-size:13px;}\n.dzmtk-dim input{width:100px;height:30px;font-size:16px;} /* <16px: iOS Safari tự phóng to trang khi chạm ô */\n}\n.dzmtk-chip:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzmtk-chip.is-active{background:#1a1a1a;border-color:#1a1a1a;color:#fff;}\n.dzmtk-chip.is-active span{color:rgba(255,255,255,.6);}\n.dzmtk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;}\n.dzmtk-card{text-decoration:none;color:inherit;display:block;}\n.dzmtk-img{display:block;position:relative;width:100%;aspect-ratio:4/3;border-radius:12px;background:#f1f1f1 center/cover no-repeat;transition:transform .2s;}\n.dzmtk-card:hover .dzmtk-img{transform:translateY(-3px);}\n.dzmtk-t{display:block;margin-top:10px;font-size:15.5px;font-weight:500;color:#1a1a1a;line-height:1.4;}\n.dzmtk-pg{margin-top:32px;display:flex;gap:8px;justify-content:center;}\n.dzmtk-pg a,.dzmtk-pg span{padding:8px 14px;border-radius:8px;border:1px solid #e5e5e5;text-decoration:none;color:#444;font-size:14px;}\n.dzmtk-pg .current{background:#1a1a1a;color:#fff;border-color:#1a1a1a;}\n.dzmtk-empty{color:#777;font-size:15px;}\n.dzmtk-empty a{color:#1a1a1a;}\n@media(max-width:991px){.dzmtk-grid{grid-template-columns:repeat(2,1fr);}}\n@media(max-width:600px){.dzmtk-grid{grid-template-columns:1fr;}.dzmtk-h1{font-size:25px;}}"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2F"} rel="nofollow" data-dz-acctpop-go="">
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
