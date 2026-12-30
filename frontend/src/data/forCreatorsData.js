// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/creator/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Dezon for Creators — Trở thành cầu nối sáng tạo trong hệ sinh thái Kiến trúc & Xây dựng",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Dezon mời gọi các nhà sáng tạo nội dung hình ảnh và video cùng tham gia hệ sinh thái Kiến trúc, Nội thất và Xây dựng — trở thành cầu nối giữa Nhà thầu, Nhà cung cấp, Studio và khách hàng.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/creator/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/creator/" } },
    {
      tag: "meta",
      attrs: {
        property: "og:title",
        content: "Dezon for Creators — Trở thành cầu nối sáng tạo trong hệ sinh thái Kiến trúc & Xây dựng",
      },
    },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Dezon mời gọi các nhà sáng tạo nội dung hình ảnh và video cùng tham gia hệ sinh thái Kiến trúc, Nội thất và Xây dựng — trở thành cầu nối giữa Nhà thầu, Nhà cung cấp, Studio và khách hàng.",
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
        content: "Dezon for Creators — Trở thành cầu nối sáng tạo trong hệ sinh thái Kiến trúc & Xây dựng",
      },
    },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Dezon mời gọi các nhà sáng tạo nội dung hình ảnh và video cùng tham gia hệ sinh thái Kiến trúc, Nội thất và Xây dựng — trở thành cầu nối giữa Nhà thầu, Nhà cung cấp, Studio và khách hàng.",
      },
    },
    { tag: "meta", attrs: { name: "twitter:image", content: "/business/assets/img/og-dezon-business.jpg" } },
    { tag: "link", attrs: { rel: "stylesheet", href: "../assets/lp.css?v=20260806" } },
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
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n  .mini .grid-4 > div { display: flex; flex-direction: column; height: 100%; }\n  .mini .grid-4 > div > a { margin-top: auto; padding-top: 8px; }\n  .section--dark .icard .ico { color: var(--blue); }\n",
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
  kicker: "for Creators",
  nav: [
    { label: "Business", href: "../", path: "/business/", active: false },
    { label: "for Studios", href: "../studio/", path: "/business/studio/", active: false },
    { label: "for Suppliers", href: "../supplier/", path: "/business/supplier/", active: false },
    { label: "for Creators", href: "./", path: "/business/creator/", active: true },
    { label: "for Contractors", href: "../contractor/", path: "/business/contractor/", active: false },
    { label: "Register", href: "../register/", path: "/business/register/", active: false },
  ],
}
