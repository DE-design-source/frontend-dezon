// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /phong/phong-khach/ (bản gốc: html/phong/phong-khach/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_LIST_UNSTYLED, DS_LIST_UNSTYLED_2, DS_RSF_TABS, DS_ROOM_SHOP_FURN, DS_ROOM_FAQ_LIST, DS_ROOM_SERVICES_LIST } from '../../data/phongKhachData'
import MucLi13 from './components/MucLi13'
import RsPill from './components/RsPill'
import RsfTab from './components/RsfTab'
import RsfPanel from './components/RsfPanel'
import RoomFaqItem from './components/RoomFaqItem'
import MucLi7 from '../../components/ui/MucLi7'

export default function PhongKhach() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{".room_page .item_post { position: relative; }\n.room_page .item_post figure { margin: 0; position: relative; overflow: hidden; }\n\n/* Nút view ở bottom-left thành link đến trang dự án */\n.room_page a.post_view_link {\n    cursor: pointer; text-decoration: none;\n    transition: background .15s ease, color .15s ease, transform .15s ease;\n}\n.room_page a.post_view_link:hover {\n    background: rgba(0, 0, 0, 0.85);\n    transform: translateY(-1px);\n}\n\n/* Fancybox caption: 3 cột Dự án / Diện tích / Công ty, cách nhau rõ.\n   Target thẳng .custom-fancybox-info (không phụ thuộc class container fancybox). */\n.custom-fancybox-info.one-line {\n    display: flex !important;\n    flex-wrap: wrap;\n    justify-content: center;\n    align-items: baseline;\n    column-gap: 56px;\n    row-gap: 8px;\n    margin: 0 !important;\n    padding: 0 16px;\n    max-width: 100%;\n    font-size: 13px;\n    line-height: 1.5;\n}\n.custom-fancybox-info.one-line > span {\n    display: inline-flex;\n    align-items: baseline;\n    gap: 8px;\n    white-space: nowrap;\n}\n.custom-fancybox-info.one-line > span strong {\n    opacity: 0.6;\n    font-size: 11px;\n    letter-spacing: .04em;\n    text-transform: uppercase;\n    flex: 0 0 auto;\n}\n.custom-fancybox-info.one-line .dot { display: none; }\n.custom-room-gallery-popup .fancybox__caption { padding: 12px 16px !important; }\n@media (max-width: 768px) {\n    .custom-fancybox-info.one-line {\n        justify-content: center;\n        font-size: 11px;\n        column-gap: 24px;\n        row-gap: 6px;\n    }\n}\n\n/* Card thumbnail - hiện 1 ảnh đầu, các ảnh khác ẩn nhưng vẫn trong fancybox group.\n   Theme set figure { padding-bottom: 65% } để tạo aspect ratio + children absolute. */\n.room_page .item_post figure { background: #f5f5f5; }\n.room_page .room-card-main {\n    position: absolute; top: 0; left: 0; width: 100%; height: 100%;\n    display: block; z-index: 1;\n}\n.room_page .room-card-main img {\n    position: absolute; top: 0; left: 0;\n    width: 100%; height: 100%; object-fit: cover; display: block;\n}\n.room_page .room-card-hidden { display: none; }\n.room_page .room-card-count {\n    position: absolute; bottom: 12px; right: 12px;\n    background: rgba(0,0,0,0.7); color: #fff;\n    font-size: 12px; font-weight: 500;\n    padding: 4px 10px; border-radius: 12px;\n    pointer-events: none; z-index: 2;\n    display: inline-flex; align-items: center; gap: 5px;\n}\n.room_page .room-card-count::before {\n    content: \"\"; display: inline-block; width: 12px; height: 12px;\n    background: currentColor;\n    -webkit-mask: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z'/></svg>\") center/contain no-repeat;\n            mask: url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z'/></svg>\") center/contain no-repeat;\n}\n.room_page .room_project_link {\n    display: none; align-items: baseline; gap: 8px;\n    padding: 10px 4px 0; text-decoration: none; color: inherit;\n    border-top: 1px solid rgba(0,0,0,0.06); margin-top: 8px;\n    transition: color .15s ease;\n}\n.room_page .room_project_link:hover { color: #000; }\n.room_page .room_project_link:hover .room_project_title { text-decoration: underline; }\n.room_page .room_project_label {\n    font-size: 11px; font-weight: 600; letter-spacing: .04em;\n    text-transform: uppercase; color: #999; flex: 0 0 auto;\n}\n.room_page .room_project_title {\n    font-size: 14px; font-weight: 500; color: #1a1a1a;\n    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\n    flex: 1 1 auto; min-width: 0;\n}\n.room_page .room_project_cat {\n    flex: 0 0 auto;\n    font-size: 11px; font-weight: 500;\n    color: #666;\n    background: #f3f3f3;\n    padding: 2px 8px;\n    border-radius: 10px;\n    text-transform: uppercase;\n    letter-spacing: .02em;\n    white-space: nowrap;\n}\n\n/* Compact mode: room tabs scroll ngang 1 dòng khi đã chọn phòng */\n.room_page .room-filter-tags.is-compact ul {\n    flex-wrap: nowrap !important;\n    overflow-x: auto;\n    overflow-y: hidden;\n    scrollbar-width: thin;\n    scroll-snap-type: x proximity;\n    padding-bottom: 8px;\n    -webkit-overflow-scrolling: touch;\n}\n.room_page .room-filter-tags.is-compact ul::-webkit-scrollbar {\n    height: 4px;\n}\n.room_page .room-filter-tags.is-compact ul::-webkit-scrollbar-thumb {\n    background: rgba(0, 0, 0, 0.15);\n    border-radius: 2px;\n}\n.room_page .room-filter-tags.is-compact ul li {\n    scroll-snap-align: start;\n    flex: 0 0 auto;\n}\n.room_page .room-filter-tags.is-compact ul li a {\n    white-space: nowrap;\n}\n\n/* Houzz-style thumbnail tabs — luôn 1 dòng scroll ngang + nút prev/next */\n/* Sticky nhom filter phong khi cuon (thay cho sticky menu tren trang nay) */\n.room_page .room-filter-sticky {\n    position: -webkit-sticky;\n    position: sticky;\n    top: 0;\n    z-index: 95;\n    background: #fff;\n    padding-top: 12px;\n}\n.room_page .room-filter-sticky::after {\n    content: \"\";\n    position: absolute;\n    left: 0; right: 0; bottom: -1px;\n    height: 1px;\n    background: #ececec;\n}\n#header_site.sticky-top { position: static !important; top: auto !important; }\n\n/* Khi DÍNH (stuck): gọn lại — ẩn thumbnail, tab thành pill chữ */\n.room_page .room-filter-sticky.is-stuck { padding-top: 10px; padding-bottom: 2px; box-shadow: 0 6px 12px -10px rgba(0,0,0,.14); }\n.room_page .room-filter-sticky.is-stuck::after { display: none; }\n.room_page .room-filter-sticky.is-stuck .room-tabs-wrap { margin-bottom: 0.5rem; }\n.room_page .room-filter-sticky.is-stuck .room-thumb,\n.room_page .room-filter-sticky.is-stuck .room-thumb-placeholder { display: none !important; }\n.room_page .room-filter-sticky.is-stuck .room-filter-tags.has-thumbs ul { padding-bottom: 4px; }\n.room_page .room-filter-sticky.is-stuck .room-filter-tags.has-thumbs ul li a {\n    flex-direction: row;\n    min-width: 0;\n    gap: 0;\n    padding: 6px 14px;\n    border: 1px solid #e5e5e5 !important;\n    border-radius: 999px;\n    background: #fff !important;\n    font-size: 14px;\n}\n.room_page .room-filter-sticky.is-stuck .room-filter-tags.has-thumbs ul li a.active {\n    background: #1a1a1a !important;\n    color: #fff;\n    border-color: #1a1a1a !important;\n}\n\n.room_page .room-tabs-wrap {\n    position: relative;\n    margin-bottom: 1.5rem;\n}\n.room_page .room-filter-tags.has-thumbs ul {\n    flex-wrap: nowrap !important;\n    overflow-x: auto;\n    overflow-y: hidden;\n    scrollbar-width: none;\n    scroll-behavior: smooth;\n    scroll-snap-type: x proximity;\n    -webkit-overflow-scrolling: touch;\n    gap: 8px;\n    padding: 4px 4px 8px;\n    margin: 0 -4px;\n}\n.room_page .room-filter-tags.has-thumbs ul::-webkit-scrollbar { display: none; }\n/* Kéo-trượt ngang bằng chuột (feedback deck UxUi slide 1) */\n.room_page .room-tabs-wrap ul { cursor: grab; }\n.room_page .room-tabs-wrap ul.is-dragging {\n    cursor: grabbing;\n    scroll-snap-type: none;  /* kéo mượt, không giật theo snap */\n    scroll-behavior: auto;   /* bỏ smooth khi đang kéo tay */\n    user-select: none;\n}\n.room_page .room-tabs-wrap ul.is-dragging a { pointer-events: none; } /* không hover-nhảy khi kéo */\n.room_page .room-filter-tags.has-thumbs ul li {\n    flex: 0 0 auto;\n    scroll-snap-align: start;\n}\n.room_page .room-filter-tags.has-thumbs ul li a {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 6px;\n    padding: 4px 4px 6px;\n    border: none !important;        /* bỏ viền pill cũ kế thừa từ .room-filter-tags ul li a */\n    border-radius: 8px;\n    background: transparent !important;\n    color: #555;\n    text-decoration: none !important;\n    transition: color .15s ease;\n    min-width: 92px;\n    text-align: center;\n}\n.room_page .room-filter-tags.has-thumbs ul li a:hover {\n    color: #0a0a0a;\n}\n.room_page .room-filter-tags.has-thumbs ul li a:hover .room-thumb,\n.room_page .room-filter-tags.has-thumbs ul li a:hover .room-thumb-placeholder {\n    box-shadow: 0 0 0 2px rgba(0,0,0,0.08);\n}\n.room_page .room-filter-tags.has-thumbs ul li a.active {\n    color: #0a0a0a;\n    font-weight: 600;\n}\n.room_page .room-filter-tags.has-thumbs ul li a.active .room-thumb,\n.room_page .room-filter-tags.has-thumbs ul li a.active .room-thumb-placeholder {\n    box-shadow: 0 0 0 2px #0a0a0a;\n}\n.room_page .room-filter-tags.has-thumbs .room-thumb {\n    width: 72px; height: 72px;\n    object-fit: cover;\n    border-radius: 6px;\n    display: block;\n    background: #f0f0f0;\n    transition: box-shadow .15s ease;\n}\n.room_page .room-filter-tags.has-thumbs .room-thumb-placeholder {\n    width: 72px; height: 72px;\n    background: linear-gradient(135deg, #f5f5f5, #e8e8e8);\n    border-radius: 6px;\n    display: flex; align-items: center; justify-content: center;\n    font-size: 22px; color: #bbb;\n    transition: box-shadow .15s ease;\n}\n.room_page .room-filter-tags.has-thumbs .room-tab-label {\n    font-size: 13px;\n    font-weight: 500;\n    white-space: nowrap;\n    line-height: 1.2;\n}\n\n/* Slide buttons cho thumbnail tabs */\n.room_page .room-tabs-nav {\n    position: absolute;\n    top: 50%;\n    transform: translateY(-50%);\n    width: 36px; height: 36px;\n    background: #fff;\n    border: 1px solid #e5e5e5;\n    border-radius: 50%;\n    box-shadow: 0 2px 8px rgba(0,0,0,0.08);\n    display: flex; align-items: center; justify-content: center;\n    cursor: pointer;\n    z-index: 5;\n    transition: all .15s ease;\n    user-select: none;\n    font-size: 18px; line-height: 1;\n}\n.room_page .room-tabs-nav:hover {\n    background: #0a0a0a; color: #fff;\n    border-color: #0a0a0a;\n}\n.room_page .room-tabs-nav.prev { left: -8px; }\n.room_page .room-tabs-nav.next { right: -8px; }\n.room_page .room-tabs-nav[hidden] { display: none; }\n\n/* Sub-tabs theo thể loại (Nhà phố / Biệt thự / ...) — style GIỐNG bộ nút trang chủ\n   (.slideCate .featured_cate .item): pill nền ảnh danh mục tối màu + chữ trắng +\n   hover/active xanh, cuộn ngang có nút ‹ › (dùng chung .room-tabs-nav + handler). */\n.room_page .room-subtags ul { gap: 8px; }\n.room_page .room-subtags.is-compact ul {\n    overflow-x: auto;\n    overflow-y: hidden;\n    scrollbar-width: none;\n    scroll-snap-type: x proximity;\n    padding: 2px 4px 8px;\n    margin: 0 -4px;\n    -webkit-overflow-scrolling: touch;\n}\n.room_page .room-subtags.is-compact ul::-webkit-scrollbar { display: none; }\n.room_page .room-subtags.is-compact ul li { scroll-snap-align: start; flex: 0 0 auto; }\n.room_page .room-subtags ul li a.rs-pill {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    padding: 0;\n    border: none !important;\n    border-radius: 6px;\n    overflow: hidden;\n    background: #1a1a1a;\n    min-height: 34px;\n    text-decoration: none !important;\n}\n.room_page .room-subtags ul li a.rs-pill img {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    z-index: 0;\n}\n.room_page .room-subtags ul li a.rs-pill::before {\n    content: \"\";\n    position: absolute;\n    inset: 0;\n    background: rgba(0, 0, 0, 0.7);\n    z-index: 1;\n    transition: background .4s ease;\n}\n.room_page .room-subtags ul li a.rs-pill .rs-label {\n    position: relative;\n    z-index: 2;\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    padding: 6px 16px;\n    color: #fff;\n    font-size: 14px;\n    font-weight: 500;\n    white-space: nowrap;\n    line-height: 1.2;\n}\n.room_page .room-subtags ul li a.rs-pill:hover::before {\n    background: rgba(0, 87, 255, 0.8);\n}\n.room_page .room-subtags ul li a.rs-pill.active::before {\n    background: rgba(0, 87, 255, 0.85);\n}\n.room_page .room-subtags .cat-count {\n    font-size: 11px;\n    opacity: 0.8;\n    font-weight: 400;\n    color: #fff;\n}\n.room_page .room_project_link:hover .room_project_cat {\n    background: #1a1a1a; color: #fff;\n}\n\n/* Intro SEO */\n.room_page .room-seo-intro {\n    max-width: 880px;\n    color: #444;\n    font-size: 16px;\n    line-height: 1.7;\n}\n.room_page .room-seo-intro p { margin-bottom: 12px; }\n.room_page .room-seo-intro strong { color: #1a1a1a; font-weight: 600; }\n\n/* FAQ */\n.room_page .room-seo-faq { max-width: 880px; }\n/* Section đồ nội thất shop */\n.room_page .room-shop-furn { margin-top: 48px; padding-top: 40px; border-top: 1px solid #ececec; }\n.room-shop-furn .rsf-title { font-size: 26px; font-weight: 600; color: #1a1a1a; margin: 0 0 6px; }\n.room-shop-furn .rsf-sub { color: #888; font-size: 15px; margin-bottom: 22px; }\n.room-shop-furn .rsf-sub a { color: #1a1a1a; text-decoration: underline; }\n.room-shop-furn .rsf-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 18px; scrollbar-width: none; }\n.room-shop-furn .rsf-tabs::-webkit-scrollbar { display: none; }\n.room-shop-furn .rsf-tab { flex: 0 0 auto; background: #f3f3f3; border: 1px solid transparent; border-radius: 999px; padding: 8px 16px; font-size: 14px; font-weight: 500; color: #555; cursor: pointer; white-space: nowrap; transition: all .15s; }\n.room-shop-furn .rsf-tab:hover { color: #1a1a1a; }\n.room-shop-furn .rsf-tab.active { background: #1a1a1a; color: #fff; }\n.room-shop-furn .rsf-cnt { opacity: .55; font-size: 12px; margin-left: 5px; }\n.room-shop-furn .rsf-panel { display: none; }\n.room-shop-furn .rsf-panel.active { display: block; animation: rsfFade .2s ease; }\n@keyframes rsfFade { from { opacity: 0 } to { opacity: 1 } }\n.room-shop-furn .rsf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n.room-shop-furn .rsf-prod { text-decoration: none; color: #1a1a1a; }\n.room-shop-furn .rsf-prod figure { aspect-ratio: 4/3; background: #fff; border: 1px solid #f0f0f0; border-radius: 10px; overflow: hidden; margin: 0 0 8px; display: flex; align-items: center; justify-content: center; }\n.room-shop-furn .rsf-prod figure img { width: 100%; height: 100%; object-fit: contain; padding: 8px; transition: transform .4s; }\n.room-shop-furn .rsf-prod:hover figure img { transform: scale(1.05); }\n.room-shop-furn .rsf-name { font-size: 13px; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.room-shop-furn .rsf-more { text-align: right; margin-top: 14px; }\n.room-shop-furn .rsf-more a { color: #C8A45C; font-weight: 600; font-size: 14px; text-decoration: none; }\n@media(max-width: 991px){ .room-shop-furn .rsf-grid { grid-template-columns: repeat(2, 1fr); } }\n.room_page .room-faq-item {\n    border-bottom: 1px solid #ececec;\n    padding: 14px 0;\n}\n.room_page .room-faq-item summary {\n    cursor: pointer;\n    font-weight: 600;\n    font-size: 17px;\n    color: #1a1a1a;\n    list-style: none;\n    position: relative;\n    padding-right: 28px;\n}\n.room_page .room-faq-item summary::-webkit-details-marker { display: none; }\n.room_page .room-faq-item summary::after {\n    content: \"+\";\n    position: absolute;\n    right: 4px; top: 50%;\n    transform: translateY(-50%);\n    font-size: 22px; font-weight: 300; color: #999;\n    transition: transform .2s ease;\n}\n.room_page .room-faq-item[open] summary::after { content: \"\\2212\"; }\n.room_page .room-faq-answer {\n    margin-top: 10px;\n    color: #555;\n    font-size: 15px;\n    line-height: 1.7;\n}\n\n/* Dịch vụ liên quan */\n.room_page .room-related-services { max-width: 880px; }\n.room_page .room-services-list {\n    list-style: none;\n    padding: 0; margin: 0;\n    display: flex; flex-wrap: wrap; gap: 10px;\n}\n.room_page .room-services-list li { margin: 0; }\n.room_page .room-services-list a {\n    display: inline-block;\n    padding: 8px 16px;\n    border: 1px solid #e5e5e5;\n    border-radius: 999px;\n    font-size: 15px;\n    color: #333;\n    text-decoration: none;\n    transition: all .15s ease;\n}\n.room_page .room-services-list a:hover {\n    background: #1a1a1a; color: #fff; border-color: #1a1a1a;\n}\n\n/* dz-phong-clickfix: badge dự án bấm được vào chi tiết (lightbox phủ kín figure) */\n.room_page .item_post figure .post_cate { pointer-events: auto !important; z-index: 25 !important; }\n.room_page .item_post figure .post_cate a { pointer-events: auto !important; position: relative; z-index: 26; cursor: pointer; }\n.room_page .item_post figure .meta-bottom-left,\n.room_page .item_post figure .meta-bottom-left .post_view { z-index: 25 !important; }\n@media (max-width: 991px) {\n  .room_page .item_post figure .post_cate,\n  .room_page .item_post:hover figure .post_cate {\n    display: inline-flex !important; opacity: 1 !important; visibility: visible !important;\n    pointer-events: auto !important; max-width: 70% !important;\n  }\n}"}</style>
      <div className="project_page room_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="room-filter-sticky">
                <div className="room-tabs-wrap">
                  {" "}
                  <button type="button" className="room-tabs-nav prev" hidden aria-label="Cuộn trái">‹</button>
                  {" "}
                  <button type="button" className="room-tabs-nav next" aria-label="Cuộn phải">›</button>
                  <div className="room-filter-tags has-thumbs">
                    <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
                      {DS_LIST_UNSTYLED.map((item, i) => <MucLi13 key={i} {...item} />)}
                    </ul>
                  </div>
                </div>
                <div className="room-subtags room-tabs-wrap mb-3 is-compact">
                  {" "}
                  <button type="button" className="room-tabs-nav prev" hidden aria-label="Cuộn trái">‹</button>
                  {" "}
                  <button type="button" className="room-tabs-nav next" aria-label="Cuộn phải">›</button>
                  <ul className="list-unstyled d-flex flex-nowrap gap-2 mb-0">
                    {DS_LIST_UNSTYLED_2.map((item, i) => <RsPill key={i} {...item} />)}
                  </ul>
                </div>
              </div>
              <h1 className="fs-48 fw-medium mb-3">Mẫu thiết kế phòng khách</h1>
              <div className="project_list room_gallery" data-total-pages="32" data-current-page="1">
                <div id="room-gallery-grid" className="row gy-lg-5 gy-3 gx-lg-4 gx-2">
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-62-scaled-1.jpg" data-dz-thumb="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-62-scaled-1.jpg" data-fancybox="room-gallery-1-0" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-villa-68/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The Villa 68</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 500m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/mas-architecture-workshop/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">MAS Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="The Villa 68" className="room-card-main">
                          {" "}
                          <img src="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-62-scaled-1-720x480.jpg" alt="Phòng khách - The Villa 68" className="skip-lazy" loading="eager" decoding="sync" fetchPriority="high" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-63-scaled-1.jpg" data-dz-thumb="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-63-scaled-1.jpg" data-fancybox="room-gallery-1-0" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-villa-68/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The Villa 68</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 500m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/mas-architecture-workshop/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">MAS Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="The Villa 68" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-67-scaled-1.jpg" data-dz-thumb="/wp-content/uploads/2026/05/THE-VILLA-68-MAS-67-scaled-1.jpg" data-fancybox="room-gallery-1-0" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-villa-68/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The Villa 68</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 500m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/mas-architecture-workshop/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">MAS Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="The Villa 68" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/villa-68-16.jpg" data-dz-thumb="/wp-content/uploads/2026/05/villa-68-16.jpg" data-fancybox="room-gallery-1-0" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-villa-68/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The Villa 68</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 500m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/mas-architecture-workshop/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">MAS Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="The Villa 68" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">4 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/the-villa-68/">Biệt Thự The Villa 68</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/the-villa-68/" className="room_project_link" title="The Villa 68">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">The Villa 68</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/the-villa-68/" className="post_view post_view_link" title="Xem dự án: The Villa 68" aria-label="Xem dự án: The Villa 68">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 1.5k "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/24-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/24-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-main">
                          {" "}
                          <img src="/wp-content/uploads/2025/12/24-720x480.jpg" alt="Phòng khách - Crystal Galleria" className="skip-lazy" loading="eager" decoding="sync" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/26-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/26-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/25-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/25-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/28-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/28-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/27-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/27-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/29-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/29-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/30-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/30-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/28-1-1-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/28-1-1-scaled.jpg" data-fancybox="room-gallery-1-1" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/crystal-galleria/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Crystal Galleria</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 200m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="Crystal Galleria" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">8 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/crystal-galleria/">Nhà Ở Crystal Galleria</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/crystal-galleria/" className="room_project_link" title="Crystal Galleria">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Crystal Galleria</span>
                          {" "}
                          <span className="room_project_cat">Nhà Ở</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/crystal-galleria/" className="post_view post_view_link" title="Xem dự án: Crystal Galleria" aria-label="Xem dự án: Crystal Galleria">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 1.3k "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/12-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/12-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-main">
                          {" "}
                          <img src="/wp-content/uploads/2026/01/12-720x480.jpg" alt="Phòng khách - La Maison Douce" className="skip-lazy" loading="eager" decoding="sync" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/16-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/16-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/15-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/15-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/19-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/19-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/20-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/20-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/21-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/21-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/22-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/22-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/23-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/23-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/24-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/24-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/25-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/25-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/26-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/26-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/27-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/27-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/28-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/28-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/33-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/33-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/31-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/31-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/35-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/35-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/37-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/37-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/18-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/18-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/17-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/17-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/14-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/14-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/13-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/13-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/63-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/63-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/65-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/65-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/12-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/12-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/28-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/28-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/16-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/16-scaled.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="https://www.youtube.com/shorts/cHlLmtXspm0" data-dz-thumb="/wp-content/uploads/2026/01/Housetour-Phong-khach.jpg" data-fancybox="room-gallery-1-2" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/la-maison-douce/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">La Maison Douce</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 220m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-o" data-dz-catname="Nhà Ở" data-dz-title="La Maison Douce" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">27 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/la-maison-douce/">Nhà Ở La Maison Douce</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/la-maison-douce/" className="room_project_link" title="La Maison Douce">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">La Maison Douce</span>
                          {" "}
                          <span className="room_project_cat">Nhà Ở</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/la-maison-douce/" className="post_view post_view_link" title="Xem dự án: La Maison Douce" aria-label="Xem dự án: La Maison Douce">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 1.1k "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/68-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/68-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-main">
                          {" "}
                          <img src="/wp-content/uploads/2026/05/68-720x469.jpg" alt="Phòng khách - The One Penthouse" className="skip-lazy" loading="eager" decoding="sync" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/70-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/70-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/69-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/69-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/66-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/66-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/65-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/65-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/64-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/64-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/63-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/63-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/54-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/54-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/52-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/52-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/23-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/23-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/16-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/16-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/11-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/11-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/10-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/10-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/03-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/03-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/05/01-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/05/01-scaled.jpg" data-fancybox="room-gallery-1-3" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/the-one-penthouse/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">The One Penthouse</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 375m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/converarchi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Converarchi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="The One Penthouse" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">15 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/the-one-penthouse/">The One Penthouse</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/the-one-penthouse/" className="room_project_link" title="The One Penthouse">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">The One Penthouse</span>
                          {" "}
                          <span className="room_project_cat">Penthouse</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/the-one-penthouse/" className="post_view post_view_link" title="Xem dự án: The One Penthouse" aria-label="Xem dự án: The One Penthouse">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 1k "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/Alone-House13.jpg" data-dz-thumb="/wp-content/uploads/2025/12/Alone-House13.jpg" data-fancybox="room-gallery-1-4" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/alone-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Alone House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 48m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Alone House" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/12/Alone-House13-720x480.jpg" alt="Phòng khách - Alone House" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/Alone-House16.jpg" data-dz-thumb="/wp-content/uploads/2025/12/Alone-House16.jpg" data-fancybox="room-gallery-1-4" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/alone-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Alone House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 48m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Alone House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/Alone-House15.jpg" data-dz-thumb="/wp-content/uploads/2025/12/Alone-House15.jpg" data-fancybox="room-gallery-1-4" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/alone-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Alone House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 48m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Alone House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/Alone-House14.jpg" data-dz-thumb="/wp-content/uploads/2025/12/Alone-House14.jpg" data-fancybox="room-gallery-1-4" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/alone-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Alone House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 48m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Alone House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">4 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/alone-house/">Nhà Phố Alone House</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/alone-house/" className="room_project_link" title="Alone House">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Alone House</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/alone-house/" className="post_view post_view_link" title="Xem dự án: Alone House" aria-label="Xem dự án: Alone House">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 444 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-1-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-1-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-1-480x720.jpg" alt="Phòng khách - Penthouse Ecopark" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-2-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-2-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-8-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-8-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-7-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-7-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-6-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-6-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-5-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-5-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-4-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-4-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-3-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-3-scaled.jpg" data-fancybox="room-gallery-1-5" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/penthouse-ecopark/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Penthouse Ecopark</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/le-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Le house</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="penthouse" data-dz-catname="Penthouse" data-dz-title="Penthouse Ecopark" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">8 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/penthouse-ecopark/">Penthouse Ecopark</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/penthouse-ecopark/" className="room_project_link" title="Penthouse Ecopark">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Penthouse Ecopark</span>
                          {" "}
                          <span className="room_project_cat">Penthouse</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/penthouse-ecopark/" className="post_view post_view_link" title="Xem dự án: Penthouse Ecopark" aria-label="Xem dự án: Penthouse Ecopark">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 494 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00149-b-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00149-b-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/12/R2_DSC00149-b-3K-720x480.jpg" alt={"Phòng khách - H&H Townhouse Thạnh Mỹ Lợi"} loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00152-b-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00152-b-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00166-3K-1-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00166-3K-1-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00183-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00183-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00192-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00192-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00209-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00209-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00219-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00219-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00226-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00226-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00617-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00617-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00621-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00621-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/R2_DSC00630-3K-scaled.jpg" data-dz-thumb="/wp-content/uploads/2025/12/R2_DSC00630-3K-scaled.jpg" data-fancybox="room-gallery-1-6" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/hh-town-house-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">H&H Townhouse Thạnh Mỹ Lợi</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a>, <a href=\"https://dezon.vn/studio/zen-lighting/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">ZEN Lighting</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title={"H&H Townhouse Thạnh Mỹ Lợi"} className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">11 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/">{"Nhà Phố H&H Townhouse Thạnh Mỹ Lợi"}</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/" className="room_project_link" title={"H&H Townhouse Thạnh Mỹ Lợi"}>
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">{"H&H Townhouse Thạnh Mỹ Lợi"}</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/hh-town-house-thanh-my-loi/" className="post_view post_view_link" title={"Xem dự án: H&H Townhouse Thạnh Mỹ Lợi"} aria-label={"Xem dự án: H&H Townhouse Thạnh Mỹ Lợi"}>
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 503 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/11/linh-trung-house-ha_10.jpg" data-dz-thumb="/wp-content/uploads/2025/11/linh-trung-house-ha_10.jpg" data-fancybox="room-gallery-1-7" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/linh-trung-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Linh Trung House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 120m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/h-a/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">H.a</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Linh Trung House" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/11/linh-trung-house-ha_10-720x481.jpg" alt="Phòng khách - Linh Trung House" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/11/linh-trung-house-ha_12.jpg" data-dz-thumb="/wp-content/uploads/2025/11/linh-trung-house-ha_12.jpg" data-fancybox="room-gallery-1-7" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/linh-trung-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Linh Trung House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 120m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/h-a/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">H.a</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Linh Trung House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">2 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/linh-trung-house/">Nhà Phố Linh Trung House</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/linh-trung-house/" className="room_project_link" title="Linh Trung House">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Linh Trung House</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/linh-trung-house/" className="post_view post_view_link" title="Xem dự án: Linh Trung House" aria-label="Xem dự án: Linh Trung House">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 331 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox6765-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox6765-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/02/Decox6765-720x480.jpg" alt="Phòng khách - Townhouse Phú Mỹ Hưng" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox7793-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox7793-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9858-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9858-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9854-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9854-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9853-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9853-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9876-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9876-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9886-1-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9886-1-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9888-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9888-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9894-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9894-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox8827-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox8827-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox8823-1-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox8823-1-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/02/Decox9896-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/02/Decox9896-scaled.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/z7943493832630_070ccf57b47459e0186bd6c4636eeab8.jpg" data-dz-thumb="/wp-content/uploads/2026/07/z7943493832630_070ccf57b47459e0186bd6c4636eeab8.jpg" data-fancybox="room-gallery-1-8" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/townhouse-phu-my-hung/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Townhouse Phú Mỹ Hưng</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 282m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Townhouse Phú Mỹ Hưng" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">13 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/townhouse-phu-my-hung/">Nhà Phố Townhouse Phú Mỹ Hưng</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/townhouse-phu-my-hung/" className="room_project_link" title="Townhouse Phú Mỹ Hưng">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Townhouse Phú Mỹ Hưng</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/townhouse-phu-my-hung/" className="post_view post_view_link" title="Xem dự án: Townhouse Phú Mỹ Hưng" aria-label="Xem dự án: Townhouse Phú Mỹ Hưng">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 306 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/06/11_Monologue_House_Infinite-Space-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/06/11_Monologue_House_Infinite-Space-scaled.jpg" data-fancybox="room-gallery-1-9" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/monologue-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Monologue House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/2020-studio/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">2020 studio</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Monologue House" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/06/11_Monologue_House_Infinite-Space-720x480.jpg" alt="Phòng khách - Monologue House" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/11_Monologue_House_Infinite-Space-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/07/11_Monologue_House_Infinite-Space-scaled.jpg" data-fancybox="room-gallery-1-9" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/monologue-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Monologue House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/2020-studio/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">2020 studio</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Monologue House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/12_Monologue_House_Minimalist-Sanctuary-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/07/12_Monologue_House_Minimalist-Sanctuary-scaled.jpg" data-fancybox="room-gallery-1-9" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/monologue-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Monologue House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/2020-studio/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">2020 studio</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Monologue House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">3 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/monologue-house/">Biệt Thự Monologue House</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/monologue-house/" className="room_project_link" title="Monologue House">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Monologue House</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/monologue-house/" className="post_view post_view_link" title="Xem dự án: Monologue House" aria-label="Xem dự án: Monologue House">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 193 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/VQTH9276-2048x1365-1.jpg" data-dz-thumb="/wp-content/uploads/2026/04/VQTH9276-2048x1365-1.jpg" data-fancybox="room-gallery-1-10" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Thạnh Mỹ Lợi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Thạnh Mỹ Lợi" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/04/VQTH9276-2048x1365-1-720x480.jpg" alt="Phòng khách - Villa Thạnh Mỹ Lợi" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/z4575088613784_73a873e7529a24a960615a3b6472762c.jpg" data-dz-thumb="/wp-content/uploads/2026/04/z4575088613784_73a873e7529a24a960615a3b6472762c.jpg" data-fancybox="room-gallery-1-10" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-thanh-my-loi/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Thạnh Mỹ Lợi</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Thạnh Mỹ Lợi" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">2 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/villa-thanh-my-loi/">Biệt Thự Villa Thạnh Mỹ Lợi</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/villa-thanh-my-loi/" className="room_project_link" title="Villa Thạnh Mỹ Lợi">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Villa Thạnh Mỹ Lợi</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/villa-thanh-my-loi/" className="post_view post_view_link" title="Xem dự án: Villa Thạnh Mỹ Lợi" aria-label="Xem dự án: Villa Thạnh Mỹ Lợi">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 255 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/06/500273173_1210310370474362_978988768586293364_n.jpg" data-dz-thumb="/wp-content/uploads/2025/06/500273173_1210310370474362_978988768586293364_n.jpg" data-fancybox="room-gallery-1-11" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/nha-quanh-san-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Nhà Quanh Sân</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 92m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/adstudio/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">AD+ studio</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Nhà Quanh Sân" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/06/500273173_1210310370474362_978988768586293364_n-720x450.jpg" alt="Phòng khách - Nhà Quanh Sân" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/06/500124164_1210310523807680_5087166049770561628_n.jpg" data-dz-thumb="/wp-content/uploads/2025/06/500124164_1210310523807680_5087166049770561628_n.jpg" data-fancybox="room-gallery-1-11" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/nha-quanh-san-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Nhà Quanh Sân</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 92m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/adstudio/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">AD+ studio</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Nhà Quanh Sân" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">2 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/nha-quanh-san-house/">Nhà Phố Nhà Quanh Sân</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/nha-quanh-san-house/" className="room_project_link" title="Nhà Quanh Sân">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Nhà Quanh Sân</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/nha-quanh-san-house/" className="post_view post_view_link" title="Xem dự án: Nhà Quanh Sân" aria-label="Xem dự án: Nhà Quanh Sân">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 202 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/cozy-villa-su-toi-gian-voi-nhung-gam-mau-tram-alpha-decor_7.jpg" data-dz-thumb="/wp-content/uploads/2026/01/cozy-villa-su-toi-gian-voi-nhung-gam-mau-tram-alpha-decor_7.jpg" data-fancybox="room-gallery-1-12" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/cozy-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Cozy Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/alpha-decor/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Alpha Decor</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Cozy Villa" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/01/cozy-villa-su-toi-gian-voi-nhung-gam-mau-tram-alpha-decor_7-720x481.jpg" alt="Phòng khách - Cozy Villa" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_10.webp" data-dz-thumb="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_10.webp" data-fancybox="room-gallery-1-12" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/cozy-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Cozy Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/alpha-decor/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Alpha Decor</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Cozy Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_11.webp" data-dz-thumb="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_11.webp" data-fancybox="room-gallery-1-12" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/cozy-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Cozy Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/alpha-decor/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Alpha Decor</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Cozy Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_8.webp" data-dz-thumb="/wp-content/uploads/2026/01/cozy-villa-tai-tay-nguyen-thiet-ke-toi-gian-voi-gam-mau-tram-de-phu-hop-voi-gia-chu-huong-noi_8.webp" data-fancybox="room-gallery-1-12" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/cozy-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Cozy Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 400m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/alpha-decor/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Alpha Decor</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Cozy Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">4 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/cozy-villa/">Biệt Thự Cozy Villa</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/cozy-villa/" className="room_project_link" title="Cozy Villa">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Cozy Villa</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/cozy-villa/" className="post_view post_view_link" title="Xem dự án: Cozy Villa" aria-label="Xem dự án: Cozy Villa">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 212 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa33.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa33.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/04/vinh-cuu-villa33-720x480.jpg" alt="Phòng khách - Villa Vĩnh Cửu" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa31.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa31.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa30.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa30.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa29.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa29.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa28.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa28.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa24.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa24.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa14.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa14.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa7.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa7.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa5.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa5.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa6.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa6.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa4.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa4.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/04/vinh-cuu-villa1.jpg" data-dz-thumb="/wp-content/uploads/2026/04/vinh-cuu-villa1.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/651359724_1523560999778506_9028187026126547730_n.jpg" data-dz-thumb="/wp-content/uploads/2026/07/651359724_1523560999778506_9028187026126547730_n.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/651769136_1523561046445168_6727803177995797321_n.jpg" data-dz-thumb="/wp-content/uploads/2026/07/651769136_1523561046445168_6727803177995797321_n.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/651716393_1523573779777228_4847341283413204230_n.jpg" data-dz-thumb="/wp-content/uploads/2026/07/651716393_1523573779777228_4847341283413204230_n.jpg" data-fancybox="room-gallery-1-13" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/villa-vinh-cuu/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Villa Vĩnh Cửu</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 600m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/fyl-design-built/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">FYL Design & Built</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Villa Vĩnh Cửu" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">15 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/villa-vinh-cuu/">Biệt Thự Villa Vĩnh Cửu</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/villa-vinh-cuu/" className="room_project_link" title="Villa Vĩnh Cửu">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Villa Vĩnh Cửu</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/villa-vinh-cuu/" className="post_view post_view_link" title="Xem dự án: Villa Vĩnh Cửu" aria-label="Xem dự án: Villa Vĩnh Cửu">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 86 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/11/kamily-14_LOW.jpg" data-dz-thumb="/wp-content/uploads/2025/11/kamily-14_LOW.jpg" data-fancybox="room-gallery-1-14" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/vertical-tube-house-kam-and-ly-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Vertical Tube House - Kam and Ly House</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 320m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/hgaa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">HGAA</a>, <a href=\"https://dezon.vn/studio/naive-practice/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Naïve Practice</a>, <a href=\"https://dezon.vn/studio/taewon-park/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Taewon Park</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Vertical Tube House - Kam and Ly House" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/11/kamily-14_LOW-480x720.jpg" alt="Phòng khách - Vertical Tube House - Kam and Ly House" loading="lazy" />
                          {" "}
                        </a>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/vertical-tube-house-kam-and-ly-house/">
                            Nhà Phố Vertical Tube House - Kam and Ly House
                          </a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/vertical-tube-house-kam-and-ly-house/" className="room_project_link" title="Vertical Tube House - Kam and Ly House">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Vertical Tube House - Kam and Ly House</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/vertical-tube-house-kam-and-ly-house/" className="post_view post_view_link" title="Xem dự án: Vertical Tube House - Kam and Ly House" aria-label="Xem dự án: Vertical Tube House - Kam and Ly House">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 191 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/APS0531-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/APS0531-scaled.jpg" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/01/APS0531-531x720.jpg" alt="Phòng khách - Casa Pura" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/DSC03492-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/DSC03492-scaled.jpg" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/APS1048-scaled.jpg" data-dz-thumb="/wp-content/uploads/2026/01/APS1048-scaled.jpg" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/APS4930.jpg" data-dz-thumb="/wp-content/uploads/2026/01/APS4930.jpg" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/CasaPura_4thFloor_08-2048x1365-1.jpg" data-dz-thumb="/wp-content/uploads/2026/01/CasaPura_4thFloor_08-2048x1365-1.jpg" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/Untitled-design-7-1117x1536.jpg.webp" data-dz-thumb="/wp-content/uploads/2026/01/Untitled-design-7-1117x1536.jpg.webp" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/APS4672-2048x1366.jpg.webp" data-dz-thumb="/wp-content/uploads/2026/01/APS4672-2048x1366.jpg.webp" data-fancybox="room-gallery-1-15" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/casa-pura/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Casa Pura</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 905m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/aps-concept/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">APS concept</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Casa Pura" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">7 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/casa-pura/">Biệt Thự Casa Pura</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/casa-pura/" className="room_project_link" title="Casa Pura">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Casa Pura</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/casa-pura/" className="post_view post_view_link" title="Xem dự án: Casa Pura" aria-label="Xem dự án: Casa Pura">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 188 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/867463211_122146252605221550_2849421351133151281_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/867463211_122146252605221550_2849421351133151281_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/03/867463211_122146252605221550_2849421351133151281_n-720x480.jpg" alt="Phòng khách - Heritage Villa" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864959516_122146253187221550_6345280102208034653_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864959516_122146253187221550_6345280102208034653_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/866484515_122146253145221550_8478181599126516913_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/866484515_122146253145221550_8478181599126516913_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/865689105_122146253091221550_5089591057410409384_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/865689105_122146253091221550_5089591057410409384_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864273733_122146252989221550_123150243759710875_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864273733_122146252989221550_123150243759710875_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/865774976_122146252917221550_8250235150104667280_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/865774976_122146252917221550_8250235150104667280_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864857977_122146252869221550_5670067862362200191_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864857977_122146252869221550_5670067862362200191_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/867749303_122146252797221550_6315908086022586044_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/867749303_122146252797221550_6315908086022586044_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/862885591_122146252671221550_4433553984454493928_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/862885591_122146252671221550_4433553984454493928_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864834535_122146252527221550_7304114188466440230_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864834535_122146252527221550_7304114188466440230_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864771375_122146252401221550_5595984082591539482_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864771375_122146252401221550_5595984082591539482_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864661018_122146252359221550_2492994920645340865_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864661018_122146252359221550_2492994920645340865_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864897980_122146252131221550_3940514505883486099_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864897980_122146252131221550_3940514505883486099_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/864857990_122146252083221550_851452584314556467_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/864857990_122146252083221550_851452584314556467_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/866081482_122146251945221550_6606712634045896340_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/866081482_122146251945221550_6606712634045896340_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/865844197_122146251939221550_6823413433996825419_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/865844197_122146251939221550_6823413433996825419_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/867380702_122146251891221550_5620891220356961663_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/867380702_122146251891221550_5620891220356961663_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/870306371_122146251699221550_4811736770611445264_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/870306371_122146251699221550_4811736770611445264_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/863292652_122146251669221550_9022414240750673762_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/863292652_122146251669221550_9022414240750673762_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/03/863292646_122146251429221550_5827454025926261448_n.jpg" data-dz-thumb="/wp-content/uploads/2026/03/863292646_122146251429221550_5827454025926261448_n.jpg" data-fancybox="room-gallery-1-16" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/heritage-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Heritage Villa</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/indust/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Indust Interior</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Heritage Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">20 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/heritage-villa/">Biệt Thự Heritage Villa</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/heritage-villa/" className="room_project_link" title="Heritage Villa">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Heritage Villa</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/heritage-villa/" className="post_view post_view_link" title="Xem dự án: Heritage Villa" aria-label="Xem dự án: Heritage Villa">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 86 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/575079027_1262827682527362_2676338758444891366_n.jpg" data-dz-thumb="/wp-content/uploads/2026/01/575079027_1262827682527362_2676338758444891366_n.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/01/575079027_1262827682527362_2676338758444891366_n-720x480.jpg" alt="Phòng khách - QH House" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/574275693_1262827615860702_1645890886782026074_n.jpg" data-dz-thumb="/wp-content/uploads/2026/01/574275693_1262827615860702_1645890886782026074_n.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/574613264_1262827739194023_4552059490473618360_n.jpg" data-dz-thumb="/wp-content/uploads/2026/01/574613264_1262827739194023_4552059490473618360_n.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/576919403_1262827679194029_8428072957831170671_n.jpg" data-dz-thumb="/wp-content/uploads/2026/01/576919403_1262827679194029_8428072957831170671_n.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/576523575_1262827775860686_4678064608344632867_n.jpg" data-dz-thumb="/wp-content/uploads/2026/01/576523575_1262827775860686_4678064608344632867_n.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/01/575079027_1262827682527362_2676338758444891366_n-1.jpg" data-dz-thumb="/wp-content/uploads/2026/01/575079027_1262827682527362_2676338758444891366_n-1.jpg" data-fancybox="room-gallery-1-17" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/qh-house/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">QH House</a></span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/349-design/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">349 Design</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="QH House" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">6 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/qh-house/">Nhà Phố QH House</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/qh-house/" className="room_project_link" title="QH House">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">QH House</span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/qh-house/" className="post_view post_view_link" title="Xem dự án: QH House" aria-label="Xem dự án: QH House">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 154 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-35.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-35.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-35-720x480.jpg" alt="Phòng khách - Verona Villa" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-34.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-34.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-6.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-6.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-5.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-5.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-4.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-4.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-3.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-3.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-1.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-1.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-5.png" data-dz-thumb="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-5.png" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-1.png" data-dz-thumb="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-1.png" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-3.png" data-dz-thumb="/wp-content/uploads/2026/07/eurostone-vinhomes-grandpark-3.png" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-banner-2.jpg" data-dz-thumb="/wp-content/uploads/2025/12/verona-villa-hinh-anh-thuc-te-banner-2.jpg" data-fancybox="room-gallery-1-18" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/verona-villa/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Verona Villa</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 435m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/decox/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Decox</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="biet-thu" data-dz-catname="Biệt Thự" data-dz-title="Verona Villa" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">11 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/verona-villa/">Biệt Thự Verona Villa</a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/verona-villa/" className="room_project_link" title="Verona Villa">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">Verona Villa</span>
                          {" "}
                          <span className="room_project_cat">Biệt Thự</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/verona-villa/" className="post_view post_view_link" title="Xem dự án: Verona Villa" aria-label="Xem dự án: Verona Villa">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 172 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-4">
                    <div className="item_post">
                      <figure>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_2-1.jpg" data-dz-thumb="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_2-1.jpg" data-fancybox="room-gallery-1-19" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 67m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ" className="room-card-main">
                          {" "}
                          <noscript />
                          <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_2-1-720x470.jpg" alt="Phòng khách - Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ" loading="lazy" />
                          {" "}
                        </a>
                        {" "}
                        <a href="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_3-1.jpg" data-dz-thumb="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_3-1.jpg" data-fancybox="room-gallery-1-19" data-caption={"<div class=\"custom-fancybox-info one-line\"><span><strong>DỰ ÁN:</strong> <a href=\"https://dezon.vn/du-an/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\">Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ</a></span><span class=\"dot\"></span><span><strong>DIỆN TÍCH:</strong> 67m²</span><span class=\"dot\"></span><span><strong>CÔNG TY:</strong> <a href=\"https://dezon.vn/studio/story-architecture/\" style=\"color:#fff; text-decoration:underline; text-underline-offset:3px;\" target=\"_blank\">Story Architecture</a></span></div>"} data-dz-room="phong-khach" data-dz-roomname="Phòng khách" data-dz-cat="nha-pho" data-dz-catname="Nhà Phố" data-dz-title="Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ" className="room-card-hidden">
                          {" "}
                        </a>
                        {" "}
                        <span className="room-card-count">2 ảnh</span>
                        <div className="post_cate">
                          {" "}
                          <a href="https://dezon.vn/du-an/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho/">
                            Nhà Phố Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ
                          </a>
                        </div>
                        {" "}
                        <a href="https://dezon.vn/du-an/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho/" className="room_project_link" title="Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ">
                          {" "}
                          <span className="room_project_label">Dự án</span>
                          {" "}
                          <span className="room_project_title">
                            Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ
                          </span>
                          {" "}
                          <span className="room_project_cat">Nhà Phố</span>
                          {" "}
                        </a>
                        <div className="meta-bottom-left">
                          {" "}
                          <a href="https://dezon.vn/du-an/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho/" className="post_view post_view_link" title="Xem dự án: Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ" aria-label="Xem dự án: Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ">
                            {" "}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                              <path d="M7 0C3.86 0 1.12 2.05 0 5C1.12 7.95 3.86 10 7 10C10.14 10 12.88 7.95 14 5C12.88 2.05 10.14 0 7 0ZM7 8C5.34 8 4 6.66 4 5C4 3.34 5.34 2 7 2C8.66 2 10 3.34 10 5C10 6.66 8.66 8 7 8ZM7 3.5C6.17 3.5 5.5 4.17 5.5 5C5.5 5.83 6.17 6.5 7 6.5C7.83 6.5 8.5 5.83 8.5 5C8.5 4.17 7.83 3.5 7 3.5Z" fill="white" />
                            </svg>
                            {" 167 "}
                          </a>
                        </div>
                      </figure>
                    </div>
                  </div>
                </div>
                <div id="room-infinite-sentinel" style={{ height: "1px" }} />
                <div id="room-infinite-loader" className="text-center py-4" style={{ display: "none" }}>
                  <div className="spinner-border text-secondary" role="status" style={{ width: "2rem", height: "2rem" }}>
                    {" "}
                    <span className="visually-hidden">Đang tải...</span>
                  </div>
                </div>
                <div id="room-loadmore-wrap" className="text-center py-4" style={{ display: "none" }}>
                  {" "}
                  <button type="button" id="room-loadmore-btn" className="btn btn-black fs-14" style={{ padding: "11px 30px", borderRadius: "999px" }}>
                    Xem thêm
                  </button>
                </div>
                <noscript />
              </div>
              <section className="room-shop-furn">
                <h2 className="rsf-title">{"Đồ nội thất & vật liệu cho phòng khách"}</h2>
                <p className="rsf-sub">
                  {"Gợi ý sản phẩm chính hãng từ "}
                  <a href="https://shop.dezon.vn/" target="_blank" rel="noopener">Dezon Shop</a>
                  {" — chọn danh mục để xem mẫu."}
                </p>
                <div className="rsf-tabs">
                  {" "}
                  {DS_RSF_TABS.map((item, i) => [i > 0 && ' ', <RsfTab key={i} {...item} />])}
                </div>
                {DS_ROOM_SHOP_FURN.map((item, i) => <RsfPanel key={i} {...item} />)}
              </section>
              <div className="room-seo-intro mt-5 pt-4 border-top" data-dz-raw-style="border-color:#ececec!important">
                <p>
                  <strong>Thiết kế phòng khách</strong>
                  {" là hạng mục quan trọng nhất trong mỗi không gian sống — nơi tiếp khách, sum họp gia đình và thể hiện rõ nhất gu thẩm mỹ của gia chủ. Một phòng khách đẹp cần cân bằng giữa công năng, ánh sáng, vật liệu và bố cục nội thất."}
                </p>
                <p>
                  {"Thư viện dưới đây tổng hợp các "}
                  <strong>mẫu thiết kế phòng khách đẹp</strong>
                  {" từ những dự án thực tế trên Dezon: từ phong cách hiện đại, tối giản đến tân cổ điển, áp dụng cho nhà phố, biệt thự, căn hộ chung cư và penthouse. Hai điểm nhấn thường thấy là "}
                  <a href="/vach-tivi-phong-khach/">vách tivi phòng khách</a>
                  {" và "}
                  <a href="/vach-ngan-phong-khach-va-bep/">vách ngăn phòng khách và bếp</a>
                  {" — tham khảo thêm để hoàn thiện không gian."}
                </p>
              </div>
              <section className="room-seo-faq mt-5 pt-4 border-top" data-dz-raw-style="border-color:#ececec!important">
                <h2 className="fs-32 fw-medium mb-4">Câu hỏi thường gặp</h2>
                <div className="room-faq-list">
                  <details className="room-faq-item" open>
                    <summary>Chi phí thiết kế phòng khách khoảng bao nhiêu?</summary>
                    <div className="room-faq-answer">
                      Chi phí thiết kế nội thất phòng khách thường tính theo m² hoặc trọn gói, dao động tùy phong cách, vật liệu và đơn vị thi công. Bạn có thể dùng công cụ khái toán của Dezon để ước tính nhanh cho dự án của mình.
                    </div>
                  </details>
                  {DS_ROOM_FAQ_LIST.map((item, i) => <RoomFaqItem key={i} {...item} />)}
                </div>
              </section>
              <section className="room-related-services mt-5 pt-4 border-top" data-dz-raw-style="border-color:#ececec!important">
                <h2 className="fs-24 fw-medium mb-3">Dịch vụ thiết kế – thi công nội thất</h2>
                <ul className="room-services-list">
                  {DS_ROOM_SERVICES_LIST.map((item, i) => <MucLi7 key={i} {...item} />)}
                </ul>
              </section>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fphong%2Fphong-khach%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fphong%2Fphong-khach%2F"} rel="nofollow" data-dz-acctpop-go="">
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
