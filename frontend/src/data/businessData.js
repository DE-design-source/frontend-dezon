// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Dezon Business — Hệ thống thư viện dữ liệu chuyên ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Nền tảng số hóa dữ liệu ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam. Dezon kết nối Nhà cung cấp, Nhà thiết kế, Nhà thầu và Chủ đầu tư qua một hệ thống thư viện dữ liệu chuyên ngành chuẩn hóa, minh bạch.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/" } },
    {
      tag: "meta",
      attrs: {
        property: "og:title",
        content: "Dezon Business — Hệ thống thư viện dữ liệu chuyên ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam",
      },
    },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Nền tảng số hóa dữ liệu ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam. Dezon kết nối Nhà cung cấp, Nhà thiết kế, Nhà thầu và Chủ đầu tư qua một hệ thống thư viện dữ liệu chuyên ngành chuẩn hóa, minh bạch.",
      },
    },
    { tag: "meta", attrs: { property: "og:image", content: "/business/assets/img/og-dezon-business.jpg" } },
    {
      tag: "meta",
      attrs: { property: "og:image:secure_url", content: "/business/assets/img/og-dezon-business.jpg" },
    },
    { tag: "meta", attrs: { property: "og:image:type", content: "image/jpeg" } },
    { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", attrs: { property: "og:image:alt", content: "Dezon" } },
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    {
      tag: "meta",
      attrs: {
        name: "twitter:title",
        content: "Dezon Business — Hệ thống thư viện dữ liệu chuyên ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam",
      },
    },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Nền tảng số hóa dữ liệu ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam. Dezon kết nối Nhà cung cấp, Nhà thiết kế, Nhà thầu và Chủ đầu tư qua một hệ thống thư viện dữ liệu chuyên ngành chuẩn hóa, minh bạch.",
      },
    },
    { tag: "meta", attrs: { name: "twitter:image", content: "/business/assets/img/og-dezon-business.jpg" } },
    { tag: "link", attrs: { rel: "stylesheet", href: "assets/lp.css?v=20260806" } },
    {
      tag: "link",
      attrs: {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-32x32.png",
      },
    },
    {
      tag: "link",
      attrs: {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-192x192.png",
      },
    },
    {
      tag: "link",
      attrs: { rel: "apple-touch-icon", href: "/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1-180x180.png" },
    },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
    { tag: "link", attrs: { href: "/_ext/fonts.googleapis.com/css2-C43ECC9F38.css", rel: "stylesheet" } },
    {
      tag: "style",
      attrs: {},
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n\n  /* ---------- bổ sung riêng cho trang chủ Dezon Business ---------- */\n  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }\n  .wrap--wide { max-width: 1400px; }\n  .icard h3 { font-size: 17px; }\n  .icard .more { display: inline-block; margin-top: 14px; font-size: 13px; font-weight: 600; color: var(--blue); text-decoration: none; }\n  .icard .more:hover { text-decoration: underline; }\n  .hub { border: 1px solid var(--line); border-radius: var(--radius); padding: 28px; height: 100%; background: #fff; }\n  .hub .kicker { display: block; font-size: 12px; color: var(--muted); margin-bottom: 6px; }\n  .hub h3 { margin-bottom: 10px; }\n  .hub p { font-size: 14px; color: var(--muted); margin: 0 0 16px; }\n  .contact-row { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; }\n  .contact-row .ico { width: 48px; height: 48px; flex: none; border-radius: 10px; background: none; color: var(--blue); display: grid; place-items: center; }\n  .contact-row .ico svg { width: 27px; height: 27px; }\n  .contact-row h4 { margin: 0; }\n  .contact-row p, .contact-row a { font-size: 14px; color: var(--muted); margin: 0; text-decoration: none; }\n  .contact-row a { color: var(--blue); font-weight: 600; }\n  @media (max-width: 900px) {\n    .grid-4 { grid-template-columns: 1fr 1fr; }\n  }\n  @media (max-width: 600px) {\n    .grid-4 { grid-template-columns: 1fr; }\n  }\n",
    },
    {
      tag: "script",
      attrs: { type: "application/ld+json" },
      text: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"/#organization\",\"name\":\"Dezon\",\"url\":\"/\",\"logo\":\"/icons/dz-512x512.png\",\"description\":\"Nền tảng chuẩn hóa dữ liệu ngành xây dựng & nội thất, kết nối gia chủ với nhà thầu, nhà cung cấp và giới chuyên môn.\"},{\"@type\":\"WebSite\",\"@id\":\"/business/#website\",\"url\":\"/business/\",\"name\":\"Dezon Business\",\"publisher\":{\"@id\":\"/#organization\"}}]}",
    },
  ],
  scripts: [
    {
      code: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\"js\",new Date());gtag(\"config\",\"GT-PZMDVDX7\");",
      attrs: {},
    },
    {
      code: "(function(){var b=document.querySelector(\".nav-toggle\"),n=document.querySelector(\".topnav\");if(!b||!n)return;b.addEventListener(\"click\",function(){var o=n.classList.toggle(\"is-open\");b.setAttribute(\"aria-expanded\",o?\"true\":\"false\");});})();",
      attrs: {},
    },
  ],
}

export const TOPBAR = {
  brandHref: "/",
  kicker: null,
  nav: [
    { label: "Business", href: "./", path: "/business/", active: true },
    { label: "for Studios", href: "studio/", path: "/business/studio/", active: false },
    { label: "for Suppliers", href: "supplier/", path: "/business/supplier/", active: false },
    { label: "for Creators", href: "creator/", path: "/business/creator/", active: false },
    { label: "for Contractors", href: "contractor/", path: "/business/contractor/", active: false },
    { label: "Register", href: "register/", path: "/business/register/", active: false },
  ],
}

export const DS_GRID = [
  {
    kicker: "for Contractors",
    hub: "Nhà thầu thi công",
    hub2: "Ghi danh năng lực thi công, đưa hồ sơ dự án vào trung tâm quyết định chọn thầu của chủ đầu tư và kiến trúc sư.",
    link: "/business/contractor/",
    more: "Xem trang dành cho Nhà thầu →",
  },
  {
    kicker: "for Studios",
    hub: "Studio thiết kế",
    hub2: "Chuẩn hóa hồ sơ năng lực thiết kế, kết nối trực tiếp với chủ đầu tư và các dự án đang tìm kiếm đơn vị thiết kế phù hợp.",
    link: "/business/studio/",
    more: "Xem trang dành cho Studio →",
  },
  {
    kicker: "for Suppliers",
    hub: "Nhà cung cấp",
    hub2: "Tích hợp sản phẩm và vật tư vào công cụ khái toán Dezon Planning, xuất hiện đúng thời điểm dự án lập kế hoạch.",
    link: "/business/supplier/",
    more: "Xem trang dành cho Nhà cung cấp →",
  },
  {
    kicker: "for Creators",
    hub: "Nhà sáng tạo nội dung",
    hub2: "Tham gia để trở thành những nhà sáng tạo nội dung gồm hình ảnh và video, trở thành cầu nối giữa các bên.",
    link: "/creator/",
    more: "Xem trang dành cho Creators →",
  },
]
