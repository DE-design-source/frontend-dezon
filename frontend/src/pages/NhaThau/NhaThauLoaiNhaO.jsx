// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-thau/loai/nha-o/ (bản gốc: html/nha-thau/loai/nha-o/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_DZCT_FROW, DS_DZCT_FROW_2, DS_DZCT_FROW_3, DS_DZCT_CHILDGROUP, DS_DZCT_CHILDGROUP_2, DS_DZCT_GRID } from '../../data/nhaThauLoaiNhaOData'
import DzctChip from './components/DzctChip'
import DzctChip2 from './components/DzctChip2'
import DzctChip3 from './components/DzctChip3'
import DzctChip4 from './components/DzctChip4'
import DzctCard from './components/DzctCard'

export default function NhaThauLoaiNhaO() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{".dzct-wrap{max-width:1200px;margin:0 auto;padding:44px 16px 60px;}\n.dzct-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}\n.dzct-card{position:relative;border:1px solid #ececec;border-radius:14px;overflow:hidden;background:#fff;text-decoration:none;transition:box-shadow .2s,transform .2s;display:block;}\n.dzct-card:hover{box-shadow:0 8px 26px rgba(0,0,0,.09);transform:translateY(-3px);}\n.dzct-cover{display:block;width:100%;padding-bottom:64%;background:#eee center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:600;color:#bbb;}\n.dzct-body{display:block;padding:13px 14px 16px;text-align:center;}\n.dzct-name{font-size:15px;font-weight:600;color:#1a1a1a;line-height:1.3;display:block;min-height:2.6em;}\n.dzct-cnt{font-size:12.5px;color:#666;margin-top:4px;display:block;}.dzct-cnt b{color:#1a1a1a;}\n.dzct-go{font-size:13px;color:#1a1a1a;font-weight:600;margin-top:9px;display:inline-block;}\n/* --- bộ 3 menu (deck UxUi S4): loại CT cha + loại CT con + thanh search --- */\n.dzct-filter{margin-bottom:26px;}\n/* deck UxUi 31/07 (rep Cao Hưng): giãn khoảng cách giữa các dòng chip rộng gấp đôi */\n.dzct-frow{display:flex;column-gap:8px;row-gap:18px;flex-wrap:wrap;margin-bottom:22px;}\n.dzct-childgroup{display:flex;column-gap:8px;row-gap:18px;flex-wrap:wrap;}\n.dzct-chip{font-size:13px;padding:7px 15px;border-radius:999px;border:1px solid #e5e5e5;background:#fff;color:#555;cursor:pointer;transition:all .15s;white-space:nowrap;}\n.dzct-chip span{color:#bbb;font-weight:600;font-size:.9em;}\n.dzct-chip:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzct-chip.is-active{background:#1a1a1a;border-color:#1a1a1a;color:#fff;}\n.dzct-chip.is-active span{color:rgba(255,255,255,.6);}\n.dzct-chip-child{background:#f7f7f7;border-color:#f0f0f0;}\n.dzct-search{margin-top:14px;}\n.dzct-search input{width:100%;font-size:15px;padding:13px 20px;border:1px solid #e5e5e5;border-radius:999px;background:#fafafa;outline:none;transition:border-color .15s,background .15s;}\n.dzct-search input:focus{border-color:#1a1a1a;background:#fff;}\n.dzct-empty{grid-column:1/-1;text-align:center;color:#888;padding:40px 0;}\n@media(max-width:991px){.dzct-grid{grid-template-columns:repeat(3,1fr);}}\n@media(max-width:700px){.dzct-grid{grid-template-columns:repeat(2,1fr);}.dzct-frow{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;}.dzct-frow::-webkit-scrollbar{display:none}}"}</style>
      <div className="dzct-wrap">
        <h1 className="fs-48 fw-semibold text-center mb-2">Nhà thầu thi công nhà ở</h1>
        <p className="text-center" style={{ color: "#666", marginBottom: "28px" }}>
          Tổng hợp các đơn vị nhà thầu thi công nhà ở từ dự án thực tế trên Dezon
        </p>
        <div className="dzct-filter" id="dzct-filter">
          <div className="dzct-frow dzct-parentrow">
            {" "}
            <a href="/nha-thau/" type="button" className="dzct-chip" data-cat="">Tất cả loại công trình</a>
            {" "}
            <a href="/nha-thau/loai/nha-o/" type="button" className="dzct-chip is-active" data-cat="nha-o" data-haschild="1">
              {"Nhà Ở "}
              <span>181</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/khach-san/" type="button" className="dzct-chip" data-cat="khach-san">
              {"Khách Sạn "}
              <span>44</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/thuong-mai-van-phong/" type="button" className="dzct-chip" data-cat="thuong-mai-van-phong" data-haschild="1">
              {"Thương Mại & Văn Phòng "}
              <span>51</span>
            </a>
            {" "}
            {DS_DZCT_FROW.map((item, i) => [i > 0 && ' ', <DzctChip key={i} {...item} />])}
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/giao-duc/" type="button" className="dzct-chip" data-cat="giao-duc" data-haschild="1">
              {"Giáo Dục "}
              <span>11</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/cai-tao/" type="button" className="dzct-chip" data-cat="cai-tao">
              {"Cải Tạo "}
              <span>3</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/thuong-mai/" type="button" className="dzct-chip" data-cat="thuong-mai">
              {"Thương Mại "}
              <span>1</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/van-hoa/" type="button" className="dzct-chip" data-cat="van-hoa" data-haschild="1">
              {"Văn Hóa "}
              <span>7</span>
            </a>
            {" "}
            {DS_DZCT_FROW_2.map((item, i) => [i > 0 && ' ', <DzctChip key={i} {...item} />])}
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/suc-khoe/" type="button" className="dzct-chip" data-cat="suc-khoe" data-haschild="1">
              {"Sức Khỏe "}
              <span>1</span>
            </a>
            {" "}
            {DS_DZCT_FROW_3.map((item, i) => [i > 0 && ' ', <DzctChip2 key={i} {...item} />])}
          </div>
          <div className="dzct-frow dzct-childrow" style={{ display: "none" }}>
            <div className="dzct-childgroup" data-parent="nha-o" style={{ display: "none" }}>
              {" "}
              {DS_DZCT_CHILDGROUP.map((item, i) => [i > 0 && ' ', <DzctChip3 key={i} {...item} />])}
            </div>
            <div className="dzct-childgroup" data-parent="thuong-mai-van-phong" style={{ display: "none" }}>
              {" "}
              {DS_DZCT_CHILDGROUP_2.map((item, i) => [i > 0 && ' ', <DzctChip4 key={i} {...item} />])}
            </div>
            <div className="dzct-childgroup" data-parent="giao-duc" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/truong-dai-hoc/" type="button" className="dzct-chip dzct-chip-child" data-cat="truong-dai-hoc" data-parent="giao-duc">
                {"Trường Đại Học "}
                <span>3</span>
              </a>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/truong-hoc/" type="button" className="dzct-chip dzct-chip-child" data-cat="truong-hoc" data-parent="giao-duc">
                {"Trường học "}
                <span>1</span>
              </a>
            </div>
            <div className="dzct-childgroup" data-parent="van-hoa" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/phong-trung-bay/" type="button" className="dzct-chip dzct-chip-child" data-cat="phong-trung-bay" data-parent="van-hoa">
                {"Phòng trưng bày "}
                <span>2</span>
              </a>
            </div>
            <div className="dzct-childgroup" data-parent="suc-khoe" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/spa/" type="button" className="dzct-chip dzct-chip-child" data-cat="spa" data-parent="suc-khoe">
                {"Spa "}
                <span>1</span>
              </a>
            </div>
          </div>
          <div className="dzct-search">
            {" "}
            <input type="search" id="dzct-q" placeholder="Tìm nhà thầu theo tên..." autoComplete="off" aria-label="Tìm nhà thầu" />
          </div>
        </div>
        <div className="dzct-grid" id="dzct-grid">
          {" "}
          {DS_DZCT_GRID.map((item, i) => [i > 0 && ' ', <DzctCard key={i} {...item} />])}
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
