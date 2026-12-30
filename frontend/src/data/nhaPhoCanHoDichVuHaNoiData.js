// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Nhà phố Căn hộ dịch vụ - Hà Nội | Dezon",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {
    class: "wp-singular project_bidding-template-default single single-project_bidding postid-48235 wp-theme-decox",
  },
  head: [
    {
      tag: "meta",
      attrs: { name: "google-site-verification", content: "KPhBzkfIgFBG3RzhU1gr12_FEOxEe4AcatgWAjRMUpg" },
    },
    { tag: "meta", attrs: { name: "facebook-domain-verification", content: "cu82iyjzll3exhzxdb4bixwzyqhaxg" } },
    {
      tag: "link",
      attrs: {
        media: "all",
        href: "/wp-content/cache/autoptimize/css/autoptimize_32baff1828aa8c202b2fd108b97e94e9.css",
        rel: "stylesheet",
      },
    },
    { tag: "link", attrs: { rel: "apple-touch-icon", sizes: "48x48", href: "/icons/dz-48x48.png" } },
    { tag: "link", attrs: { rel: "apple-touch-icon", sizes: "128x128", href: "/icons/dz-129x128.png" } },
    { tag: "link", attrs: { rel: "apple-touch-icon", href: "/icons/dz-512x512.png" } },
    { tag: "link", attrs: { rel: "manifest", href: "/manifest.json?ver=1.0" } },
    { tag: "meta", attrs: { name: "theme-color", content: "#ffffff" } },
    { tag: "meta", attrs: { name: "mobile-web-app-capable", content: "yes" } },
    { tag: "meta", attrs: { name: "apple-mobile-web-app-status-bar-style", content: "#fffffff" } },
    {
      tag: "meta",
      attrs: { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:type", content: "article" } },
    { tag: "meta", attrs: { property: "og:title", content: "Nhà phố Căn hộ dịch vụ - Hà Nội" } },
    { tag: "meta", attrs: { property: "og:url", content: "/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    {
      tag: "meta",
      attrs: { property: "og:image", content: "/wp-content/uploads/2026/05/20260507-161217-scaled.jpg" },
    },
    { tag: "meta", attrs: { property: "og:image:width", content: "2560" } },
    { tag: "meta", attrs: { property: "og:image:height", content: "1215" } },
    { tag: "meta", attrs: { property: "og:image:type", content: "image/jpeg" } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:site", content: "@dezonvietnam" } },
    { tag: "link", attrs: { rel: "dns-prefetch", href: "//www.googletagmanager.com" } },
    {
      tag: "style",
      attrs: { id: "dz-heart-0916" },
      text: "/* (3) FontAwesome: giữ kích thước 1em của glyph, vẽ tim mới bằng mask theo màu chữ */\n.fa.fa-heart-o:before,.fa.fa-heart:before{content:\"\";display:inline-block;width:1.05em;height:1.05em;vertical-align:-.15em;\n  background-color:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19%2014c1.49-1.46%203-3.21%203-5.5A5.5%205.5%200%200%200%2016.5%203c-1.76%200-3%20.5-4.5%202-1.5-1.5-2.74-2-4.5-2A5.5%205.5%200%200%200%202%208.5c0%202.3%201.5%204.05%203%205.5l7%207Z%22%2F%3E%3C%2Fsvg%3E\") center/contain no-repeat;\n  mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19%2014c1.49-1.46%203-3.21%203-5.5A5.5%205.5%200%200%200%2016.5%203c-1.76%200-3%20.5-4.5%202-1.5-1.5-2.74-2-4.5-2A5.5%205.5%200%200%200%202%208.5c0%202.3%201.5%204.05%203%205.5l7%207Z%22%2F%3E%3C%2Fsvg%3E\") center/contain no-repeat;}\n.fa.fa-heart:before,.is-fav .fa.fa-heart-o:before,.is-active .fa.fa-heart-o:before{\n  -webkit-mask-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22%23000%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19%2014c1.49-1.46%203-3.21%203-5.5A5.5%205.5%200%200%200%2016.5%203c-1.76%200-3%20.5-4.5%202-1.5-1.5-2.74-2-4.5-2A5.5%205.5%200%200%200%202%208.5c0%202.3%201.5%204.05%203%205.5l7%207Z%22%2F%3E%3C%2Fsvg%3E\");mask-image:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22%23000%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19%2014c1.49-1.46%203-3.21%203-5.5A5.5%205.5%200%200%200%2016.5%203c-1.76%200-3%20.5-4.5%202-1.5-1.5-2.74-2-4.5-2A5.5%205.5%200%200%200%202%208.5c0%202.3%201.5%204.05%203%205.5l7%207Z%22%2F%3E%3C%2Fsvg%3E\");}\n/* (1)(2) svg đã thay path: nét tròn đầu cho mượt */\nsvg.dz-heart-v2 path{stroke-linejoin:round;stroke-linecap:round;}",
    },
    {
      tag: "style",
      attrs: { id: "wp-img-auto-sizes-contain-inline-css" },
      text: "img:is([sizes=auto i],[sizes^=\"auto,\" i]){contain-intrinsic-size:3000px 1500px}\n/*# sourceURL=wp-img-auto-sizes-contain-inline-css */",
    },
    {
      tag: "style",
      attrs: { id: "classic-theme-styles-inline-css" },
      text: "/*! This file is auto-generated */\n.wp-block-button__link{color:#fff;background-color:#32373c;border-radius:9999px;box-shadow:none;text-decoration:none;padding:calc(.667em + 2px) calc(1.333em + 2px);font-size:1.125em}.wp-block-file__button{background:#32373c;color:#fff;text-decoration:none}\n/*# sourceURL=/wp-includes/css/classic-themes.min.css */",
    },
    { tag: "link", attrs: { rel: "shortlink", href: "/?p=48235" } },
    { tag: "meta", attrs: { name: "generator", content: "Site Kit by Google 1.187.0" } },
    {
      tag: "script",
      attrs: { type: "application/ld+json", class: "saswp-schema-markup-output" },
      text: "[{\"@context\":\"https:\\/\\/schema.org\\/\",\"@graph\":[{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#du-an\",\"name\":\"D\\u1ef1 \\u00e1n\",\"url\":\"\\/du-an\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#studio\",\"name\":\"Studio\",\"url\":\"\\/studio\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#suppliers\",\"name\":\"Suppliers\",\"url\":\"\\/supplier\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#thuong-hieu\",\"name\":\"Th\\u01b0\\u01a1ng hi\\u1ec7u\",\"url\":\"\\/brands\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#nha-thau\",\"name\":\"Nh\\u00e0 th\\u1ea7u\",\"url\":\"\\/nha-thau\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#creators\",\"name\":\"Creators\",\"url\":\"\\/creator\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#thiet-ke\",\"name\":\"Thi\\u1ebft k\\u1ebf\",\"url\":\"\\/mau-thiet-ke\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#podcast\",\"name\":\"Podcast\",\"url\":\"\\/podcasts\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#hinh-anh\",\"name\":\"H\\u00ecnh \\u1ea3nh\",\"url\":\"\\/phong\\/phong-khach\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#san-pham\",\"name\":\"S\\u1ea3n ph\\u1ea9m\",\"url\":\"https:\\/\\/shop.dezon.vn\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#nha-thau-tiem-nang\",\"name\":\"Nh\\u00e0 th\\u1ea7u ti\\u1ec1m n\\u0103ng\",\"url\":\"\\/nha-thau\\/tiem-nang\\/\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#nha-thau-thuong-hieu\",\"name\":\"Nh\\u00e0 th\\u1ea7u th\\u01b0\\u01a1ng hi\\u1ec7u\",\"url\":\"\\/nha-thau\\/#thi-cong\"},{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"SiteNavigationElement\",\"@id\":\"\\/#du-an-thi-cong\",\"name\":\"D\\u1ef1 \\u00e1n thi c\\u00f4ng\",\"url\":\"\\/nha-thau\\/du-an-moi\\/\"}]},\n\n{\"@context\":\"https:\\/\\/schema.org\\/\",\"@type\":\"BreadcrumbList\",\"@id\":\"\\/du-an-moi-thau\\/nha-pho-can-ho-dich-vu-ha-noi\\/#breadcrumb\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"item\":{\"@id\":\"\\/\",\"name\":\"Dezon\"}},{\"@type\":\"ListItem\",\"position\":2,\"item\":{\"@id\":\"\\/du-an-moi-thau\\/\",\"name\":\"D\\u1ef1 \\u00e1n m\\u1eddi th\\u1ea7u\"}},{\"@type\":\"ListItem\",\"position\":3,\"item\":{\"@id\":\"\\/du-an-moi-thau\\/nha-pho-can-ho-dich-vu-ha-noi\\/\",\"name\":\"Nh\\u00e0 ph\\u1ed1 C\\u0103n h\\u1ed9 d\\u1ecbch v\\u1ee5 &#8211; H\\u00e0 N\\u1ed9i\"}}]}]",
    },
    {
      tag: "style",
      attrs: { id: "dz-dezon-catmega-css" },
      text: "#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu::before { content:\"\"; position:absolute; left:0; top:-16px; width:100%; height:18px; background:transparent; }\n#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu .mega-nav-item { white-space:nowrap; line-height:1.3; justify-content:flex-start; gap:10px; text-align:left; padding:11px 18px; }\n#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu .mega-nav-item i { margin-left:auto; flex-shrink:0; font-size:16px; color:#999; }\n#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu .mega-nav-link { color:inherit; text-decoration:none; flex:1; }\n#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu.show-right-col .mega-right { width:500px !important; padding:20px 24px !important; background:#fff !important; max-height:76vh; overflow-y:auto; }\n#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu .mega-panel ul { column-count:2; column-gap:28px; }\n.cat-mega-menu .mega-panel ul li { break-inside:avoid; }\n.cat-mega-menu .mega-panel ul li a { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:5px 0; font-size:14px; color:#555; }\n.cat-mega-menu .mega-panel ul li a:hover { color:#0A0A0A; }\n.cat-mega-menu .mega-panel .cat_mega_cnt { font-size:11px; color:#c2c2c2; }\n.cat-mega-menu .mega-panel ul li .mega-soon { display:flex; align-items:center; padding:5px 0; font-size:14px; color:#b3b3b3; cursor:default; }\n/* FIX tràn ngang: panel 786px vốn absolute theo <li> \"Sản phẩm\" (nằm sát phải header) nên vượt mép phải\n   -> cả trang bị scroll ngang KỂ CẢ khi menu chưa mở (panel visibility:hidden nhưng vẫn chiếm layout).\n   Cho <li> về static để containing block là #header_site (position:sticky). */\n#header_site .menu_site li.menu-item-has-children:has( > .sub-menu.cat-mega-menu) { position:static; }\n\n/* Lịch sử 3 bản vá, mỗi bản chữa cái trước:\n     1. `right:24px` -> hết tràn ngang nhưng panel rơi hẳn về mép phải màn hình.\n     2. `left:50%` (căn giữa header) -> đỡ hơn, NHƯNG mép phải panel dừng trước chữ\n        \"Sản phẩm\" nên chừa một ĐOẠN HỞ giữa nút và panel (user báo 10/08).\n     3. (nay) CĂN THEO ĐÚNG NÚT từ 1200px trở lên: <li> về `relative` + panel `right:0`\n        => mép phải panel trùng mép phải nút, hết hở, và panel mọc sang TRÁI nên không\n        thể tràn mép phải.\n   Đã thử gán `left` bằng JS: KHÔNG ĂN — theme có JS mega riêng ghi đè lại inline style.\n   CSS `!important` thắng inline không-important nên bản CSS mới là bản chắc ăn.\n   Ngưỡng 1200px là bắt buộc: panel rộng 786px, dưới ngưỡng đó mép phải nút \"Sản phẩm\"\n   tụt xuống dưới 786px => căn phải sẽ đẩy panel âm và bị cắt mép trái (đo thật @992: -55px).\n   Nên 992–1199px giữ nguyên CĂN GIỮA — vẫn an toàn vì 786 < 992. */\n@media (min-width: 992px) {\n\t#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu {\n\t\tleft: 50% !important;\n\t\tright: auto !important;\n\t\ttransform: translate(-50%, 10px) !important;\n\t}\n\t#header_site .menu_site li.menu-item-has-children.mega-menu-wrapper:hover .sub-menu.custom-mega-menu.cat-mega-menu {\n\t\ttransform: translate(-50%, 0) !important;\n\t}\n}\n@media (min-width: 1200px) {\n\t#header_site .menu_site li.menu-item-has-children:has( > .sub-menu.cat-mega-menu) { position: relative; }\n\t#header_site .menu_site li.menu-item-has-children .sub-menu.custom-mega-menu.cat-mega-menu {\n\t\tleft: auto !important;\n\t\tright: 0 !important;\n\t\ttransform: translate(0, 10px) !important;\n\t}\n\t#header_site .menu_site li.menu-item-has-children.mega-menu-wrapper:hover .sub-menu.custom-mega-menu.cat-mega-menu {\n\t\ttransform: translate(0, 0) !important;\n\t}\n}",
    },
    {
      tag: "style",
      attrs: {},
      text: ".dz-sa-navitem > a{display:inline-flex;align-items:center;gap:6px}.dz-sa-navitem svg{flex:0 0 auto}@media(min-width:992px){#header_site .dz-sa-navtext{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}}",
    },
    {
      tag: "style",
      attrs: { id: "dz-fav-css" },
      text: "/* deck UxUi 07/09 slide 24: popup mời đăng nhập khi chạm trần lưu yêu thích. */\n.dzfav-modal{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px}\n.dzfav-modal__backdrop{position:absolute;inset:0;background:rgba(10,10,10,.45)}\n.dzfav-modal__box{position:relative;width:100%;max-width:380px;background:#fff;border-radius:16px;padding:28px 24px 22px;text-align:center;box-shadow:0 20px 60px -12px rgba(0,0,0,.3)}\n.dzfav-modal__heart{font-size:34px;line-height:1;margin-bottom:10px}\n.dzfav-modal__h{font-size:19px;font-weight:700;margin:0 0 8px;color:#0A0A0A}\n.dzfav-modal__p{font-size:14px;line-height:1.55;color:#666;margin:0 0 18px}\n.dzfav-modal__go{display:block;background:#0A0A0A;color:#fff;text-decoration:none;font-weight:600;font-size:15px;padding:11px 18px;border-radius:10px}\n.dzfav-modal__go:hover{color:#fff;opacity:.9}\n.dzfav-modal__x{display:block;width:100%;margin-top:10px;background:none;border:0;color:#8a8a8a;font-size:14px;padding:8px;cursor:pointer}\n.dz-fav-btn{position:absolute;bottom:10px;left:10px;z-index:20;width:38px;height:38px;border:none;border-radius:50%;background:rgba(0,0,0,.5);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45));transition:transform .15s,background .15s,bottom .2s}\n.dz-has-fav{-webkit-mask-image:none!important;mask-image:none!important}\n/* Badge \"số lượt view\" (.meta-bottom-left) hiện ở góc trái-dưới khi hover (vị trí khoá cứng, không\n   dời được bằng CSS). Mobile không có hover nên không đụng. Khi hover card trên desktop → nhấc nút\n   tim LÊN TRÊN (bottom:52) để số view hiện rõ bên dưới, không bị che. Lúc nghỉ: tim vẫn ở góc trái-dưới. */\n.item_post:hover figure.dz-has-fav .dz-fav-btn{bottom:52px}\n.dz-has-fav .dz-fav-btn:not(.is-fav){opacity:0;pointer-events:none;transition:opacity .15s,transform .15s,background .15s,bottom .2s}\n@media (hover:hover) and (pointer:fine){.dz-has-fav:hover .dz-fav-btn,.item_post:hover .dz-fav-btn{opacity:1;pointer-events:auto}}\n.dz-tap-heart{position:absolute;top:50%;left:50%;width:96px;height:96px;margin:-48px 0 0 -48px;pointer-events:none;z-index:99999;opacity:0;filter:drop-shadow(0 3px 10px rgba(0,0,0,.45))}\n.dz-tap-heart svg{width:100%;height:100%}\n.dz-tap-heart.go{animation:dzTapHeart .85s ease forwards}\n@keyframes dzTapHeart{0%{transform:scale(.2);opacity:0}15%{transform:scale(1.25);opacity:.95}30%{transform:scale(.92)}45%{transform:scale(1.02)}60%{transform:scale(1);opacity:.95}100%{transform:scale(1);opacity:0}}\n.dz-fav-btn svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2}\n.dz-fav-btn:hover{transform:scale(1.12);background:rgba(0,0,0,.6)}\n.dz-fav-btn.is-fav{background:rgba(255,255,255,.92)}\n.dz-fav-btn.is-fav svg{fill:#ff3b5c;stroke:#ff3b5c}\n/* Card dự án featured (có overlay view count + danh mục): tim về góc trái-dưới, TRÊN số view — không đè danh mục */\nfigure.project-slide-wrapper:has(.meta-bottom-left) .dz-fav-btn{position:absolute!important;left:16px!important;right:auto!important;top:auto!important;bottom:64px!important;z-index:30!important}\n.item_post:hover figure.project-slide-wrapper:has(.meta-bottom-left) .dz-fav-btn{bottom:64px!important}\n.dz-fav-fb-btn{background:transparent;border:none;cursor:pointer;width:44px;height:44px;display:flex;align-items:center;justify-content:center;padding:0;order:-1;pointer-events:auto}\n.dz-fav-fb-btn svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:2;transition:transform .15s}\n.dz-fav-fb-btn:hover svg{transform:scale(1.15)}\n.dz-fav-fb-btn.is-fav svg{fill:#ff3b5c;stroke:#ff3b5c}\n.dz-fav-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);z-index:2147483600;background:#1a1a1a;color:#fff;border-radius:12px;padding:12px 16px;display:flex;align-items:center;gap:12px;max-width:92vw;box-shadow:0 8px 30px rgba(0,0,0,.3);opacity:0;transition:.35s;font-size:14px;line-height:1.4}\n.dz-fav-toast.show{opacity:1;transform:translate(-50%,0)}\n.dz-fav-toast .dz-fav-login{background:#fff;color:#1a1a1a;padding:7px 14px;border-radius:8px;text-decoration:none;font-weight:600;white-space:nowrap}\n.dz-fav-toast .dz-fav-x{background:none;border:none;color:#aaa;font-size:22px;cursor:pointer;line-height:1;padding:0}\n.dz-fav-link{position:relative;display:inline-flex;align-items:center}\n.dz-fav-link .dz-fav-badge{position:absolute;top:-6px;right:-8px;min-width:17px;height:17px;background:#ff3b5c;color:#fff;border-radius:9px;font-size:11px;font-weight:700;line-height:17px;text-align:center;padding:0 4px}\n.dz-fav-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin:8px 0 40px}\n.dz-fav-item{position:relative;margin:0;border-radius:12px;overflow:hidden;background:#f3f3f3;border:1px solid #eee}\n.dz-fav-item img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}\n.dz-fav-item figcaption{padding:8px 11px;font-size:13px;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dz-fav-rm{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;border:none;background:rgba(0,0,0,.5);color:#fff;font-size:18px;line-height:1;cursor:pointer}\n.dz-fav-empty{color:#888;padding:40px 16px;text-align:center;font-size:15px}\n.dz-fav-ph{display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;width:100%;background:#eef0f2;color:#6b7480;font-size:16px;font-weight:600;text-align:center;padding:14px;line-height:1.3;box-sizing:border-box}\n.dz-fav-stats{display:flex;flex-wrap:wrap;gap:12px;margin:4px 0 18px}\n.dz-fav-stat{background:#f6f6f6;border-radius:12px;padding:10px 18px;min-width:84px;text-align:center}\n.dz-fav-stat b{display:block;font-size:22px;font-weight:700;color:#1a1a1a;line-height:1.1}\n.dz-fav-stat span{font-size:12.5px;color:#888}\n.dz-fav-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;border-bottom:1px solid #ececec;padding-bottom:14px}\n.dz-fav-tab{background:#fff;border:1px solid #e5e5e5;border-radius:999px;padding:7px 16px;font-size:14px;color:#555;cursor:pointer;transition:all .15s}\n.dz-fav-tab:hover{border-color:#1a1a1a;color:#1a1a1a}\n.dz-fav-tab.is-active{background:#1a1a1a;border-color:#1a1a1a;color:#fff}\n.dz-fav-tab i{font-style:normal;font-size:11px;opacity:.6;margin-left:2px}\n.dz-ent-heart{position:absolute;top:8px;right:8px;z-index:6;width:34px;height:34px;border-radius:50%;border:none;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(0,0,0,.14);color:#888;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:color .15s,transform .15s}\n.dz-ent-heart:hover{color:#ff3b5c;transform:scale(1.08)}.dz-ent-heart.is-fav{color:#ff3b5c}.dz-ent-heart.is-fav svg{fill:#ff3b5c}\n.project-slide-wrapper{position:relative}\n.project-slide-wrapper .dz-ent-heart:not(.is-fav){opacity:0;pointer-events:none;transition:opacity .15s,color .15s,transform .15s}\n@media (hover:hover) and (pointer:fine){.project-slide-wrapper:hover .dz-ent-heart,.item_post:hover .dz-ent-heart{opacity:1;pointer-events:auto}}\n/* Bo tim tren CARD du an (de badge \"Can ho\") — tim chi giu trong fancybox/gallery */\nfigure.project-slide-wrapper .dz-ent-heart,figure.project-slide-wrapper .dz-fav-btn{display:none!important}\n/* Nut tim NHO LAI tren card avatar/logo (studio/creator/expert/brand/supplier) de khong che\n   avatar — feedback deck UxUi S1. Cac listing nay avatar tron nho nen tim 34px che mat logo. */\nfigure.avatar .dz-ent-heart{width:24px;height:24px;top:5px;right:5px}\nfigure.avatar .dz-ent-heart svg{width:13px;height:13px}\n.user_avatar{position:relative}",
    },
    {
      tag: "link",
      attrs: { rel: "icon", href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-32x32.png", sizes: "32x32" },
    },
    {
      tag: "link",
      attrs: { rel: "icon", href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-192x192.png", sizes: "192x192" },
    },
    {
      tag: "link",
      attrs: { rel: "apple-touch-icon", href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-180x180.png" },
    },
    {
      tag: "meta",
      attrs: {
        name: "msapplication-TileImage",
        content: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-270x270.png",
      },
    },
    {
      tag: "style",
      attrs: { id: "dz-bid-list-0916" },
      text: ".project_bidding .bidding-item h5{font-weight:700!important;}\n.project_bidding .bidding-item .status-sign.dz-closed{background:transparent!important;padding:0!important;border-radius:0!important;box-shadow:none!important;}\n.project_bidding .bidding-item .status-sign.dz-closed p{display:inline-block;background:#ECECEC!important;color:#6B7280!important;font-size:13px!important;font-weight:600!important;padding:6px 14px!important;border-radius:999px!important;line-height:1.3!important;}\n/* DZ-DECK0923 slide 3: trang dự án ĐÃ ĐÓNG THẦU — 2 nút thành 1 nhãn xám */\n.dz-bid-closed-badge{display:inline-flex;align-items:center;background:#ECECEC;color:#6B7280;font-size:14px;font-weight:600;padding:9px 18px;border-radius:999px;line-height:1.3;white-space:nowrap;}\nbody.dz-bid-closed .btn-join-bidding,body.dz-bid-closed .btn-ask-bidding{display:none!important;}\n/* DZ-DECK0924 slide 4: dự án đã đóng thầu thì ẩn luôn nút trái tim (nút nằm ngay sau nút Tham gia) */\nbody.dz-bid-closed .btn-join-bidding ~ .btn-style{display:none!important;}\n/* DZ-DECK0926 (anh Hưng 23/09 gửi ảnh \"sửa lại trái tim theo shape này\"): nút tim cạnh Tham gia gói thầu\n   từ ô vuông bo 8px viền đen → viên thuốc viền xám nhạt, cao bằng 2 nút bên cạnh */\nbody.single-project_bidding .btn-join-bidding ~ .btn-style{border:1px solid #D4D4D4!important;border-radius:999px!important;width:64px;height:40px;display:flex;align-items:center;justify-content:center;background:#fff;transition:border-color .15s;}\nbody.single-project_bidding .btn-join-bidding ~ .btn-style:hover{border-color:#1A1A1A!important;}\nbody.single-project_bidding .btn-join-bidding ~ .btn-style>a{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:999px;color:#1A1A1A;}\n/* 12/10 deck UxUi slide 6: nút tim đã nối Yêu thích — lúc nghỉ chỉ viền (svg vẽ sẵn dạng dz-heart-v2), đã lưu thì tô đỏ */\nbody.single-project_bidding .dz-bid-heart.is-fav svg path{fill:#E5484D;stroke:#E5484D}\nbody.single-project_bidding .btn-join-bidding ~ .btn-style:has(.dz-bid-heart.is-fav){border-color:#E5484D!important}\n.project_bidding .bidding-item .status-sign.dz-soon{background:transparent!important;padding:0!important;border-radius:0!important;box-shadow:none!important;}\n.project_bidding .bidding-item .status-sign.dz-soon p{display:inline-block;background:#FFF4E0!important;color:#B45309!important;border:1px solid #F5C77E;font-size:13px!important;font-weight:600!important;padding:5px 14px!important;border-radius:999px!important;line-height:1.3!important;}\n.project_bidding .bidding-item .status-sign.dz-open{background:transparent!important;padding:0!important;border-radius:0!important;box-shadow:none!important;}\n.project_bidding .bidding-item .status-sign.dz-open p{display:inline-block;background:#094BF4!important;color:#fff!important;\n  font-size:13px!important;font-weight:600!important;padding:6px 14px!important;border-radius:999px!important;line-height:1.3!important;}",
    },
    {
      tag: "style",
      attrs: { id: "dz-card-slidernav-fix" },
      text: "@media (max-width: 991px) {\n\t.item_post .slider-nav,\n\t.project-slide-wrapper .slider-nav {\n\t\tdisplay: flex !important;\n\t\topacity: 1 !important;\n\t}\n}",
    },
    {
      tag: "style",
      attrs: { id: "dz-nav-oneline" },
      text: "@media (min-width:992px){\n  #header_site .menu_site{flex-wrap:nowrap!important;}\n  #header_site .menu_site>li{flex:0 0 auto;}\n  #header_site .menu_site>li>a{padding-left:8px!important;padding-right:8px!important;font-size:16px!important;white-space:nowrap;}\n}\n@media (min-width:992px) and (max-width:1200px){\n  #header_site .menu_site>li>a{padding-left:6px!important;padding-right:6px!important;font-size:15px!important;}\n}\n/* Cụm phải (Đăng nhập · D&B Planning) trước đây fw-bold(700)/fw-semibold(600) nên nhìn nặng\n   hơn hẳn menu (500) dù cùng 16px. Cho về đúng cỡ + độ đậm của menu, kể cả nhịp thu nhỏ\n   ở 992–1200px, để cả hàng đọc như một khối. */\n@media (min-width:992px){\n  #header_site .dz-hdr-cta{font-weight:500!important;font-size:16px!important;}\n}\n@media (min-width:992px) and (max-width:1200px){\n  #header_site .dz-hdr-cta{font-size:15px!important;}\n}\n/* 12/10 deck UxUi slide 2 — \"Màn hình MacBook Air 13 inch header bị xuống dòng\". Cửa sổ trình duyệt\n   992–1399px thì khung Bootstrap chỉ rộng 960/1140px, trong khi logo + 11 mục menu + cụm Đăng nhập /\n   Lập kế hoạch xây dựng cần ~1270px → cụm phải rớt xuống hàng 2. Ở dải này: nới khung header ra sát\n   mép (24px), chữ menu + cụm phải 14px, khe giữa các mục hẹp lại. Đo: 1200/1280/1366/1398px đều 1 hàng\n   cả khi chưa và đã đăng nhập; dưới 1200px (tablet ngang) vẫn có thể 2 hàng. */\n@media (min-width:992px) and (max-width:1399.98px){\n  #header_site .container{max-width:none!important;padding-left:24px;padding-right:24px;}\n  #header_site .menu_site>li>a{padding-left:4px!important;padding-right:4px!important;font-size:14px!important;}\n  #header_site .user_action>li>a{padding-left:10px!important;padding-right:10px!important;font-size:14px!important;}\n  #header_site .dz-hdr-cta{font-size:14px!important;}\n  #header_site .user_action>li+li{margin-left:6px!important;}\n}",
    },
    {
      tag: "style",
      attrs: { id: "dz-menu-sub" },
      text: "#header_site .menu_site li.menu-item-has-children:not(.mega-menu-wrapper){position:relative;}\n#header_site .menu_site li.menu-item-has-children:not(.mega-menu-wrapper)>.sub-menu{width:max-content;min-width:220px;left:0;padding:8px 0;margin:0;list-style:none;background:#FFFFFF;border:1px solid #ECECEC;border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.10);z-index:120;}\n#header_site .menu_site li.menu-item-has-children:not(.mega-menu-wrapper)>.sub-menu>li{display:block;margin:0;padding:0;}\n#header_site .menu_site li.menu-item-has-children:not(.mega-menu-wrapper)>.sub-menu>li>a{display:block;padding:9px 18px;margin:0;font-size:15px;line-height:1.4;color:#1A1A1A;white-space:nowrap;}\n#header_site .menu_site li.menu-item-has-children:not(.mega-menu-wrapper)>.sub-menu>li>a:hover{background:#F5F5F5;color:#0D6EFD;}",
    },
    {
      tag: "style",
      attrs: { id: "dz-mobile-menu-0926" },
      text: "@media (max-width: 991.98px) {\n  #menu_mobile ul.menu_site{flex:0 0 auto!important;max-height:none!important;height:auto!important;overflow:visible!important;\n    display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:16px;row-gap:0;padding:0 30px!important;margin:0 0 6px!important;}\n  #menu_mobile ul.menu_site>li{margin:0!important;min-width:0;}\n  #menu_mobile ul.menu_site>li>a{padding:10px 0!important;font-size:17px;line-height:1.35;}\n  /* mục có menu con (Dữ liệu) mở ra thì chiếm trọn hàng cho dễ đọc */\n  #menu_mobile ul.menu_site>li.show_submenu{grid-column:1 / -1;}\n  #menu_mobile ul.menu_site .sub-menu a{padding-left:14px!important;}\n  /* Ảnh yêu thích + Đăng nhập / Chào … / Đăng xuất: gọn, không chiếm nửa màn hình */\n  #menu_mobile>.btn-action{margin:6px 0!important;}\n  #menu_mobile>.btn-action .btn{padding-top:9px!important;padding-bottom:9px!important;font-size:15px!important;}\n  /* Lập kế hoạch xây dựng: 4 nút xếp 2×2, tiêu đề thẳng lề với danh sách */\n  #menu_mobile .dz-plan-group{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;padding:0 30px;margin-top:10px!important;}\n  #menu_mobile .dz-plan-group .dz-plan-group-title{grid-column:1 / -1;margin:0 0 2px!important;padding:0!important;text-align:left;}\n  #menu_mobile .dz-plan-group>.btn-action{padding:0!important;margin:0!important;}\n  #menu_mobile .dz-plan-group .btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;padding:8px 6px!important;font-size:14px!important;line-height:1.25;white-space:normal;}\n}",
    },
    {
      tag: "style",
      attrs: { id: "dz-plan-menu" },
      text: ".dz-plan-menu{position:relative;}\n.dz-plan-menu .dz-plan-toggle{\n  background:none;border:0;padding:0;cursor:pointer;color:inherit;font:inherit;\n  display:inline-flex;align-items:center;gap:6px;white-space:nowrap;\n}\n.dz-plan-menu .dz-plan-caret{\n  width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;\n  border-top:5px solid currentColor;transition:transform .15s ease;\n}\n.dz-plan-menu .dz-plan-toggle[aria-expanded=\"true\"] .dz-plan-caret{transform:rotate(180deg);}\n.dz-plan-menu .dz-plan-drop{\n  position:absolute;top:100%;left:0;z-index:1000;min-width:210px;margin:8px 0 0;padding:8px 0;\n  list-style:none;background:#fff;border:1px solid #e6e6e6;border-radius:10px;\n  box-shadow:0 8px 24px rgba(0,0,0,.12);\n  opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .15s ease,transform .15s ease,visibility .15s;\n}\n/* Đệm vô hình nối nút với hộp: không có nó thì chuột đi qua khe 8px là hộp đóng mất. */\n.dz-plan-menu .dz-plan-drop::before{content:\"\";position:absolute;left:0;right:0;top:-10px;height:10px;}\n.dz-plan-menu:hover .dz-plan-drop,\n.dz-plan-menu .dz-plan-drop.is-open{opacity:1;visibility:visible;transform:translateY(0);}\n.dz-plan-menu .dz-plan-drop li{margin:0;}\n.dz-plan-menu .dz-plan-drop a{\n  display:block;padding:9px 16px;color:#111;font-size:15px;font-weight:500;text-decoration:none;white-space:nowrap;\n}\n.dz-plan-menu .dz-plan-drop a:hover,\n.dz-plan-menu .dz-plan-drop a:focus{background:#f4f4f4;color:#000;}\n\n/* Nhóm trong menu trượt của điện thoại */\n.dz-plan-group-title{\n  margin:0 0 4px;font-size:13px;font-weight:600;letter-spacing:.02em;\n  text-transform:uppercase;color:#888;\n}",
    },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
    { tag: "link", attrs: { href: "/_ext/fonts.googleapis.com/css2-F624C4858E.css", rel: "stylesheet" } },
    {
      tag: "style",
      attrs: { id: "dz-quote-ask-0919" },
      text: "/* ── slide 8: Ask Dezon xổ 3 lựa chọn (Bộ icon liên hệ Zalo Messenger.zip, bản chốt: pill 168×48, Manrope 800) ── */\n/* 24/09 slide 5: \"4 button này thu nhỏ size 50% và cần thẳng trục\" → 168x48 còn 100x30, cả 4 nút\n   (3 pill + nút Ask Dezon) cùng bề ngang nên mép trái/phải trùng trục. */\n.dzask-stack{position:fixed;z-index:99999;display:flex;flex-direction:column;gap:8px;align-items:flex-end;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .16s ease,transform .16s ease;}\n.dzask-stack.is-open{opacity:1;transform:none;pointer-events:auto;}\n.dzask-btn{box-sizing:border-box;width:100px;height:30px;padding:0 10px;border-radius:15px;border:1.2px solid #111;background:#fff;box-shadow:0 3px 7px rgba(0,0,0,.18);\n  display:flex;align-items:center;justify-content:center;font-family:\"Manrope\",system-ui,-apple-system,sans-serif;font-size:12.5px;font-weight:800;letter-spacing:-.01em;line-height:1;white-space:nowrap;\n  color:#111!important;text-decoration:none!important;transition:background-color .16s ease,color .16s ease,box-shadow .16s ease,transform .16s ease;}\n.dzask-btn:hover{background:#111;color:#fff!important;box-shadow:0 5px 11px rgba(0,0,0,.28);}\n.dzask-btn:active{transform:translateY(1px);}\n.dzask-btn:focus-visible{outline:2px solid #111;outline-offset:3px;}\n#ask-dezon-global-btn,#decox-chat-toggle{box-sizing:border-box!important;width:100px!important;min-width:100px!important;max-width:100px!important;height:30px!important;padding:0 10px!important;border-radius:15px!important;border:1.2px solid #111!important;background:#111!important;color:#fff!important;\n  display:inline-flex!important;align-items:center!important;justify-content:center!important;font-family:\"Manrope\",system-ui,sans-serif!important;font-size:12.5px!important;font-weight:800!important;letter-spacing:-.01em;line-height:1!important;box-shadow:0 3px 7px rgba(0,0,0,.22)!important;}\n.dzcp-cta .dzq-btn{padding:10px 20px!important;font-size:14px!important;}",
    },
    {
      tag: "style",
      attrs: { id: "dz-plan-title-fix" },
      text: "@media(max-width:767px){h3.fs-36:has(+ #planning-form){font-size:clamp(14px,4.3vw,24px)!important;white-space:nowrap;line-height:1.25}}",
    },
    {
      tag: "style",
      attrs: { id: "wp-custom-css" },
      text: "/* ===== FIX KHUNG TRANG CHON THAU (dezon.vn/chon-thau) — GIU Ask Dezon ===== */\nhtml body.dz-chonthau{ overflow-x:hidden !important; }\n\n@media (max-width:700px){\n  html body.dz-chonthau .hero-grid{ display:block !important; }\n  html body.dz-chonthau .hero-grid > *{ width:100% !important; max-width:100% !important; min-width:0 !important; }\n  html body.dz-chonthau .hero h1{ width:auto !important; font-size:clamp(26px,7.5vw,34px) !important; line-height:1.12 !important; }\n  html body.dz-chonthau .hero-sub{ width:auto !important; }\n  html body.dz-chonthau .stat-row{ display:flex !important; flex-wrap:wrap !important; gap:18px 22px !important; }\n  html body.dz-chonthau .stat{ min-width:0 !important; }\n  html body.dz-chonthau .doc-card{ width:100% !important; max-width:100% !important; min-width:0 !important; }\n  html body.dz-chonthau .doc-card *{ max-width:100% !important; }\n  html body.dz-chonthau .doc-card input,\n  html body.dz-chonthau .doc-card select,\n  html body.dz-chonthau .doc-card textarea,\n  html body.dz-chonthau .doc-card button,\n  html body.dz-chonthau .doc-card .btn{ width:100% !important; min-width:0 !important; box-sizing:border-box !important; }\n  html body.dz-chonthau .table-scroll{ overflow-x:auto !important; -webkit-overflow-scrolling:touch; }\n}\n\n/* An nut Ask Dezon tren trang Chon thau */\nhtml body.dz-chonthau #decox-gemini-widget{ display:none !important; }",
    },
    {
      tag: "script",
      attrs: { type: "speculationrules" },
      text: "{\"prefetch\":[{\"source\":\"document\",\"where\":{\"and\":[{\"href_matches\":\"/*\"},{\"not\":{\"href_matches\":[\"/wp-*.php\",\"/wp-admin/*\",\"/wp-content/uploads/*\",\"/wp-content/*\",\"/wp-content/plugins/*\",\"/wp-content/themes/decox/*\",\"/*\\\\?(.+)\"]}},{\"not\":{\"selector_matches\":\"a[rel~=\\\"nofollow\\\"]\"}},{\"not\":{\"selector_matches\":\".no-prefetch, .no-prefetch a\"}}]},\"eagerness\":\"conservative\"}]}",
    },
  ],
  scripts: [
    { src: "/wp-includes/js/jquery/jquery.min.js", attrs: { id: "jquery-core-js" } },
    {
      code: "(function () {\n\tvar _dzAnim = new WeakSet(); // khoá theo từng wrap, tránh chồng animation\n\tfunction changeSlide(wrap, dir) {\n\t\tif (_dzAnim.has(wrap)) return;\n\t\tvar items = wrap.querySelectorAll('.slide-item');\n\t\tif (items.length < 2) return;\n\t\tvar cur = -1;\n\t\tfor (var i = 0; i < items.length; i++) {\n\t\t\tif (items[i].classList.contains('active')) { cur = i; break; }\n\t\t}\n\t\tif (cur < 0) cur = 0;\n\t\tvar nxt = dir === 'next'\n\t\t\t? (cur + 1) % items.length\n\t\t\t: (cur - 1 + items.length) % items.length;\n\t\tif (nxt === cur) return;\n\t\t_dzAnim.add(wrap);\n\t\tvar curEl = items[cur], nxtEl = items[nxt];\n\t\t// Hiệu ứng SLIDE ngang (khớp .slide-item{transition:transform .4s}): đặt ảnh kế\n\t\t// ngoài khung rồi trượt vào, ảnh hiện tại trượt ra.\n\t\tnxtEl.classList.add('animating');\n\t\tnxtEl.style.transform = dir === 'next' ? 'translateX(100%)' : 'translateX(-100%)';\n\t\tvoid nxtEl.offsetWidth; // ép reflow để transition chạy\n\t\tcurEl.style.transform = dir === 'next' ? 'translateX(-100%)' : 'translateX(100%)';\n\t\tnxtEl.style.transform = 'translateX(0)';\n\t\tsetTimeout(function () {\n\t\t\tcurEl.classList.remove('active', 'animating');\n\t\t\tcurEl.style.transform = '';\n\t\t\tnxtEl.classList.remove('animating');\n\t\t\tnxtEl.classList.add('active');\n\t\t\tnxtEl.style.transform = '';\n\t\t\t_dzAnim.delete(wrap);\n\t\t}, 400);\n\t}\n\t// Capture-phase: chạy TRƯỚC handler bubble của theme, đảm bảo bắt được click native\n\t// (mà handler delegated cũ của load-more.js bỏ lọt). stopPropagation để không chạy trùng.\n\tdocument.addEventListener('click', function (e) {\n\t\tvar t = e.target;\n\t\tif (!t || !t.closest) return;\n\t\tvar arrow = t.closest('.nav-arrow');\n\t\tif (!arrow) return;\n\t\tvar wrap = arrow.closest('.project-slide-wrapper');\n\t\tif (!wrap) return;\n\t\te.preventDefault();\n\t\te.stopPropagation();\n\t\tchangeSlide(wrap, arrow.classList.contains('next-slide') ? 'next' : 'prev');\n\t}, true);\n\n\t// (2) Nút cuộn ‹ › hàng chip loại phòng (.room-tabs-nav) ở trang /phong/<slug>/:\n\t// handler inline trong template (taxonomy-project_room.php) KHÔNG attach (script bị\n\t// AO gộp / không chạy) → click không cuộn dù ul overflow. Vá delegated capture-phase.\n\tdocument.addEventListener('click', function (e) {\n\t\tvar t = e.target;\n\t\tif (!t || !t.closest) return;\n\t\tvar navBtn = t.closest('.room-tabs-nav');\n\t\tif (!navBtn) return;\n\t\tvar wrap = navBtn.closest('.room-tabs-wrap');\n\t\tvar ul = wrap ? (wrap.querySelector('.has-thumbs ul') || wrap.querySelector('ul')) : null;\n\t\tif (!ul) return;\n\t\te.preventDefault();\n\t\te.stopPropagation();\n\t\tvar dir = navBtn.classList.contains('prev') ? -1 : 1;\n\t\t// GOTCHA: ul có scroll-snap-type:x + scroll-behavior:smooth → scrollBy({behavior:'smooth'})\n\t\t// bị snap kéo về 0 (không cuộn). Ép instant bằng inline scroll-behavior:auto + gán scrollLeft.\n\t\tul.style.scrollBehavior = 'auto';\n\t\tul.scrollLeft += dir * ul.clientWidth * 0.75;\n\t}, true);\n})();",
      attrs: { id: "dz-card-slidernav-click", "data-noptimize": "1", "data-cfasync": "false" },
    },
    {
      code: "jQuery(document).ready(function($) {\n\n    /* ── Load more files — Desktop (AJAX, offset bắt đầu từ 12) ── */\n    $('#btn-load-more-files').on('click', function(e) {\n        e.preventDefault();\n        var btn = $(this), spinner = $('#file-loading-spinner');\n        var post_id = btn.data('postid'),\n            offset  = btn.data('offset'),\n            limit   = btn.data('limit');\n\n        btn.hide(); spinner.show();\n\n        $.post('https://dezon.vn/wp-admin/admin-ajax.php', {\n            action: 'bidding_load_more_files',\n            post_id: post_id,\n            offset: offset,\n            limit: limit\n        }, function(r) {\n            spinner.hide();\n            if (r.success) {\n                $.each(r.data.items, function(i, html) {\n                    var $el = $(html).hide();\n                    $('#bidding-file-list').append($el);\n                    $el.fadeIn(400);\n                });\n                btn.data('offset', offset + r.data.loaded);\n                r.data.has_more ? btn.show() : btn.remove();\n            } else {\n                btn.remove();\n            }\n        }).fail(function() { spinner.hide(); btn.show(); });\n    });\n\n    /* ── Load more files — Mobile (AJAX, offset bắt đầu từ 5) ── */\n    $('#btn-load-more-files-mobile').on('click', function(e) {\n        e.preventDefault();\n        var btn = $(this), spinner = $('#file-loading-spinner-mobile');\n        var post_id = btn.data('postid'),\n            offset  = btn.data('offset'),\n            limit   = btn.data('limit');\n\n        btn.hide(); spinner.show();\n\n        $.post('https://dezon.vn/wp-admin/admin-ajax.php', {\n            action: 'bidding_load_more_files',\n            post_id: post_id,\n            offset: offset,\n            limit: limit\n        }, function(r) {\n            spinner.hide();\n            if (r.success) {\n                // Trước tiên hiện các item đang bị ẩn bởi file-hidden-mobile (item 6-12)\n                $('#bidding-file-list .file-hidden-mobile').fadeIn(400).removeClass('file-hidden-mobile');\n                // Append thêm item mới từ AJAX (nếu tổng > 12)\n                $.each(r.data.items, function(i, html) {\n                    var $el = $(html).hide();\n                    $('#bidding-file-list').append($el);\n                    $el.fadeIn(400);\n                });\n                btn.data('offset', offset + r.data.loaded);\n                // Nếu còn hơn nữa thì giữ nút (trường hợp > 12 file trên mobile)\n                // nhưng cần tính lại: đã hiện hết item ẩn + item AJAX\n                var totalShown = offset + r.data.loaded + $('.file-hidden-mobile').length;\n                r.data.has_more ? btn.show() : btn.remove();\n            } else {\n                // Vẫn hiện các item ẩn dù AJAX lỗi\n                $('#bidding-file-list .file-hidden-mobile').fadeIn(400).removeClass('file-hidden-mobile');\n                btn.remove();\n            }\n        }).fail(function() {\n            spinner.hide();\n            $('#bidding-file-list .file-hidden-mobile').fadeIn(400).removeClass('file-hidden-mobile');\n            btn.show();\n        });\n    });\n\n    /* ── Load more images (AJAX, giữ nguyên logic cũ) ── */\n    $('#btn-load-more-images').on('click', function(e) {\n        e.preventDefault();\n        var btn = $(this), spinner = $('#image-loading-spinner');\n        var post_id = btn.data('postid'),\n            offset  = btn.data('offset'),\n            limit   = btn.data('limit');\n\n        btn.hide(); spinner.show();\n\n        $.post('https://dezon.vn/wp-admin/admin-ajax.php', {\n            action: 'bidding_load_more_images',\n            post_id: post_id,\n            offset: offset,\n            limit: limit\n        }, function(r) {\n            spinner.hide();\n            if (r.success) {\n                $.each(r.data.items, function(i, html) {\n                    var $el = $(html).hide();\n                    $('#bidding-image-list').append($el);\n                    $el.fadeIn(400);\n                });\n                btn.data('offset', offset + r.data.loaded);\n                r.data.has_more ? btn.show() : btn.remove();\n            } else {\n                btn.remove();\n            }\n        }).fail(function() { spinner.hide(); btn.show(); });\n    });\n\n});",
      attrs: {},
    },
    {
      code: "window.lazySizesConfig=window.lazySizesConfig||{};window.lazySizesConfig.loadMode=1;",
      attrs: { "data-noptimize": "1" },
    },
    {
      src: "/wp-content/plugins/autoptimize/classes/external/js/lazysizes.min.js",
      attrs: { async: "", "data-noptimize": "1" },
    },
    {
      code: "var load_more_params = {\"ajax_url\":\"https://dezon.vn/wp-admin/admin-ajax.php\",\"nonce\":\"9efdac09d7\",\"theme_uri\":\"https://dezon.vn/wp-content/themes/decox\"};\n//# sourceURL=load-more-projects-js-extra",
      attrs: { id: "load-more-projects-js-extra" },
    },
    {
      code: "var DezonTrack = {\"ajaxUrl\":\"https://dezon.vn/wp-admin/admin-ajax.php\",\"days\":\"30\",\"page\":{\"type\":\"\"}};\n//# sourceURL=dezon-tracker-js-extra",
      attrs: { id: "dezon-tracker-js-extra" },
    },
    {
      code: "window._googlesitekit = window._googlesitekit || {};\nwindow._googlesitekit.contentEvents = {\"postID\":48235,\"isSinglePost\":false,\"hasVimeoEmbed\":false};\n//# sourceURL=googlesitekit-events-provider-content-events-js-before",
      attrs: { defer: "", id: "googlesitekit-events-provider-content-events-js-before" },
    },
    {
      code: "(function(){\n  var mask=document.getElementById('dzjb-mask'), box=document.getElementById('dzjb-box'),\n      form=document.getElementById('dzjb-form'), msg=document.getElementById('dzjb-msg'),\n      btn=form.querySelector('.dzjb-submit'), lastFocus=null;\n  var CFG={ajax:\"https:\\/\\/dezon.vn\\/wp-admin\\/admin-ajax.php\",\n           nonce:\"f9c1197bf6\",\n           project:48235};\n\n  function open(e){ if(e){e.preventDefault();} lastFocus=document.activeElement;\n    mask.classList.add('is-open'); box.classList.add('is-open');\n    document.body.style.overflow='hidden'; document.getElementById('dzjb-name').focus(); }\n  function close(){ mask.classList.remove('is-open'); box.classList.remove('is-open');\n    document.body.style.overflow=''; if(lastFocus){lastFocus.focus();} }\n\n  // Nút \"Tham gia gói thầu\" vốn là <a href=\"\"> (bấm vào là tải lại trang) -> chặn lại.\n  document.querySelectorAll('.btn-join-bidding a').forEach(function(a){ a.addEventListener('click', open); });\n  document.getElementById('dzjb-close').addEventListener('click', close);\n  mask.addEventListener('click', close);\n  document.addEventListener('keydown', function(e){ if(e.key==='Escape' && box.classList.contains('is-open')) close(); });\n\n  form.addEventListener('submit', function(e){\n    e.preventDefault();\n    msg.className='dzjb-msg'; msg.textContent='';\n    var fd=new FormData(form);\n    var name=(fd.get('name')||'').trim(), email=(fd.get('email')||'').trim(), phone=(fd.get('phone')||'').trim();\n    if(!name||!email||!phone){ msg.className='dzjb-msg err'; msg.textContent='Vui lòng điền đủ 3 ô có dấu *.'; return; }\n    if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){ msg.className='dzjb-msg err'; msg.textContent='Email chưa đúng định dạng.'; return; }\n    if(phone.replace(/\\D/g,'').length<9){ msg.className='dzjb-msg err'; msg.textContent='Số điện thoại chưa đúng.'; return; }\n\n    btn.disabled=true; btn.textContent='Đang gửi…';\n    fd.append('action','dzjb_signup'); fd.append('nonce',CFG.nonce); fd.append('project',CFG.project);\n    fetch(CFG.ajax,{method:'POST',body:fd,credentials:'same-origin'})\n      .then(function(r){return r.json();})\n      .then(function(j){\n        if(j&&j.success){ form.reset(); msg.className='dzjb-msg ok';\n          msg.textContent='Đã nhận thông tin. Dezon sẽ liên hệ với anh/chị sớm nhất.';\n          setTimeout(close,2200);\n        } else { msg.className='dzjb-msg err'; msg.textContent=(j&&j.data)||'Gửi không thành công, thử lại giúp em.'; }\n      })\n      .catch(function(){ msg.className='dzjb-msg err'; msg.textContent='Lỗi kết nối, thử lại giúp em.'; })\n      .finally(function(){ btn.disabled=false; btn.textContent='Gửi thông tin'; });\n  });\n})();",
      attrs: { id: "dz-jb-js" },
    },
    {
      src: "/wp-content/cache/autoptimize/js/autoptimize_3b88420185112809dc4df19de0c3beae.js",
      attrs: { defer: "" },
    },
  ],
}

export const DS_MENU_BIDDING = [
  { link: "#overview", scrollLink: "Tổng quan" },
  { link: "#file-attached", scrollLink: "File đính kèm" },
  { link: "#image-attached", scrollLink: "Hình ảnh đính kèm" },
  { link: "#result", scrollLink: "Thông báo kết quả" },
]

export const DS_SLIDER_BREAKCRUMB = [
  { className: "item-breakcrumb active", link: "#infor", scrollLink: "Thông tin" },
  { className: "item-breakcrumb", link: "#overview", scrollLink: "Tổng quan" },
  { className: "item-breakcrumb", link: "#file-attached", scrollLink: "File đính kèm" },
  { className: "item-breakcrumb", link: "#image-attached", scrollLink: "Hình ảnh đính kèm" },
  { className: "item-breakcrumb", link: "#result", scrollLink: "Thông báo kết quả" },
]

export const DS_INFOR_ELE = [
  { inforEle: "Hạng mục đấu thầu", inforEle2: "Nhà phố" },
  { inforEle: "Tình trạng dự án", inforEle2: "Đang mời thầu" },
  { inforEle: "Giá trị dự án", inforEle2: "12.000.000.000 VNĐ" },
  { inforEle: "Tỉnh/ thành phố", inforEle2: "Hà Nội" },
]

export const DS_INFOR_ELE_2 = [
  { inforEle: "Diện tích khuôn viên", inforEle2: "6.6 x 20" },
  { inforEle: "Diện tích sàn", inforEle2: "126" },
  { inforEle: "Số tầng", inforEle2: "6" },
  { inforEle: "Tổng DT sàn", inforEle2: "882" },
  { inforEle: "Loại đầu tư", inforEle2: "Xây mới" },
]

export const DS_INFOR_ELE_3 = [
  { inforEle: "Khởi công", inforEle2: "01/10/2026" },
  { inforEle: "Hoàn công", inforEle2: "26/08/2026" },
  { inforEle: "Ngày mở thầu", inforEle2: "26/08/2026" },
  { inforEle: "Ngày đóng thầu", inforEle2: "26/02/2027" },
]

export const DS_BIDDING_IMAGE_LIST = [
  {
    link: "/wp-content/uploads/2026/08/1785241587978_2902906229971832421_g9073139208884926662_3c44ac53a379f6b581e8aa46b3f1f72d.jpg",
    anh: "/wp-content/uploads/2026/08/1785241587978_2902906229971832421_g9073139208884926662_3c44ac53a379f6b581e8aa46b3f1f72d-332x720.jpg",
  },
  {
    link: "/wp-content/uploads/2026/08/1785241588011_2902906229971832421_g9073139208884926662_af5386f6e88201bd804a6717b1d8e3a2.jpg",
    anh: "/wp-content/uploads/2026/08/1785241588011_2902906229971832421_g9073139208884926662_af5386f6e88201bd804a6717b1d8e3a2-332x720.jpg",
  },
  {
    link: "/wp-content/uploads/2026/08/1785241588044_2902906229971832421_g9073139208884926662_cf1de3e86b2f80afa67ea7f208f7b5c6.jpg",
    anh: "/wp-content/uploads/2026/08/1785241588044_2902906229971832421_g9073139208884926662_cf1de3e86b2f80afa67ea7f208f7b5c6-332x720.jpg",
  },
]

export const DS_DZJB_FIELDSET = [
  {
    forVal: "dzjb-name",
    dzjbRow: "Tên nhà thầu/nhà cung cấp ",
    type: "text",
    id: "dzjb-name",
    name: "name",
    placeholder: "Nhập tên khách hàng",
  },
  {
    forVal: "dzjb-email",
    dzjbRow: "Email ",
    type: "email",
    id: "dzjb-email",
    name: "email",
    placeholder: "example@email.com",
  },
  {
    forVal: "dzjb-phone",
    dzjbRow: "Số điện thoại ",
    type: "tel",
    id: "dzjb-phone",
    name: "phone",
    placeholder: "0xxxxxxxxx",
  },
]
