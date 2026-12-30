// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/studio/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Dezon for Studios — Nền tảng dữ liệu và kết nối cho Kiến trúc & Nội thất",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Đưa dự án đến với công chúng, phát triển nguồn cung ứng tin cậy và khẳng định vị thế chuyên môn trong hệ sinh thái dữ liệu Kiến trúc & Nội thất tại Việt Nam.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/studio/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/studio/" } },
    {
      tag: "meta",
      attrs: { property: "og:title", content: "Dezon for Studios — Nền tảng dữ liệu và kết nối cho Kiến trúc & Nội thất" },
    },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Đưa dự án đến với công chúng, phát triển nguồn cung ứng tin cậy và khẳng định vị thế chuyên môn trong hệ sinh thái dữ liệu Kiến trúc & Nội thất tại Việt Nam.",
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
      attrs: { name: "twitter:title", content: "Dezon for Studios — Nền tảng dữ liệu và kết nối cho Kiến trúc & Nội thất" },
    },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Đưa dự án đến với công chúng, phát triển nguồn cung ứng tin cậy và khẳng định vị thế chuyên môn trong hệ sinh thái dữ liệu Kiến trúc & Nội thất tại Việt Nam.",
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
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n  .mini .grid-4 > div { display: flex; flex-direction: column; height: 100%; }\n  .mini .grid-4 > div > a { margin-top: auto; padding-top: 8px; }\n\n  /* ---------- bổ sung riêng cho trang Studio ---------- */\n  .pillrow { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 30px; max-width: 880px; margin-left: auto; margin-right: auto; }\n  .pillrow span { font-size: 12px; color: var(--muted); border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; }\n",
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
  kicker: "for Studios",
  nav: [
    { label: "Business", href: "../", path: "/business/", active: false },
    { label: "for Studios", href: "./", path: "/business/studio/", active: true },
    { label: "for Suppliers", href: "../supplier/", path: "/business/supplier/", active: false },
    { label: "for Creators", href: "../creator/", path: "/business/creator/", active: false },
    { label: "for Contractors", href: "../contractor/", path: "/business/contractor/", active: false },
    { label: "Register", href: "../register/", path: "/business/register/", active: false },
  ],
}

export const BIZ_LINKS = [
  { label: "Dành cho Nhà thầu", href: "/business/contractor/" },
  { label: "Dành cho Supplier", href: "/business/supplier/" },
  { label: "Đăng tải dự án", href: "/business/project" },
]

export const DS_GRID = [
  { panel: "Đối với Kiến trúc sư", lead: "Một công cụ quản trị dự án và hình ảnh thương hiệu mạnh mẽ." },
  { panel: "Đối với Nhà cung cấp", lead: "Cơ hội tiếp cận đúng người đưa ra quyết định (Decision-makers)." },
  { panel: "Đối với Ngành", lead: "Xây dựng một thư viện dữ liệu minh bạch, hiệu quả và hiện đại." },
]

export const DS_TIER = [
  {
    perk: "Hồ sơ năng lực",
    perk2: "Sở hữu trang định danh chuyên nghiệp, tối ưu hóa hiển thị mọi nền tảng thiết bị.",
  },
  {
    perk: "Lưu lượng truy cập",
    perk2: "Tăng tiếp cận khách hàng tự nhiên thông qua hệ thống từ khóa tiềm năng.",
  },
  {
    perk: "Gia nhập hệ sinh thái",
    perk2: "Công cụ lưu trữ và quản lý Portfolio theo cấu trúc dữ liệu sinh thái.",
  },
  {
    perk: "Tiếp cận công cụ cơ bản",
    perk2: "Sử dụng các tính năng tra cứu dữ liệu nhà cung ứng và thông tin khách hàng cơ bản.",
  },
]

export const DS_TIER_2 = [
  {
    perk: "Đồng hành truyền thông đa kênh",
    perk2: "Sở hữu trang định danh chuyên nghiệp, tối ưu hóa hiển thị mọi nền tảng thiết bị.",
  },
  {
    perk: "Ưu tiên hiển thị",
    perk2: "Được thuật toán ưu tiên đẩy lên các vị trí cao trong luồng tìm kiếm của người dùng.",
  },
  {
    perk: "Công cụ khái toán thông minh",
    perk2: "Sử dụng các tính năng tra cứu dữ liệu nhà cung ứng và thông tin khách hàng cơ bản.",
  },
  {
    perk: "Hệ thống hậu mãi Wefix",
    perk2: "Đồng hành cùng hệ thống hậu mãi, mang lại giá trị cho khách hàng dài hạn.",
  },
]

export const DS_TIER_3 = [
  {
    perk: "Chiến lược truyền thông riêng",
    perk2: "Phát triển các chiến lược truyền thông đa nền tảng với các đặc thù thương hiệu.",
  },
  {
    perk: "Đồng phát triển kinh doanh",
    perk2: "Tiếp cận nguồn khách hàng từ các dự án và khách hàng tiềm năng phù hợp.",
  },
  {
    perk: "Nguồn cung ứng ưu tiên",
    perk2: "Tiếp cận các nguồn cung ứng với giá trị ưu đãi từ các nhà cung cấp chiến lược.",
  },
  {
    perk: "Đồng phát triển sự kiện",
    perk2: "Đồng phát triển hoặc tham dự các chương trình sự kiện uy tín trong năm.",
  },
]

export const DS_FAQ = [
  { text: "Dezon thực sự đang xây dựng điều gì cho Studio?" },
  { text: "Studio có thể kỳ vọng mức độ hiệu quả như thế nào?" },
  { text: "Quyền lợi \"Đồng tài trợ truyền thông từ Supplier\" là như thế nào?" },
  { text: "Cần phải làm gì để tận dụng giá trị của hệ sinh thái Dezon?" },
  { text: "Lợi thế dài hạn của Studio trên Dezon là gì?" },
]

export const DS_MUC_DIV = [
  {
    text: "Liên hệ",
    text2: "Hỗ trợ giải đáp thắc mắc và cách thức vận hành, quyền lợi thành viên và kết nối đối tác.",
    link: "mailto:support@dezon.vn",
    text3: "Liên hệ ngay →",
  },
  {
    text: "Về Dezon planning",
    text2: "Công cụ giúp khái toán ngân sách, giá trị vật tư và chốt mẫu duy trên dữ liệu giá thực tế.",
    link: "/planning/",
    text3: "Tìm hiểu thêm →",
  },
  {
    text: "Trang Studio",
    text2: "Trang thư viện dữ liệu các văn phòng thiết kế và kiến trúc sư tại Việt Nam.",
    link: "/studio/",
    text3: "Dezon Studio →",
  },
]
