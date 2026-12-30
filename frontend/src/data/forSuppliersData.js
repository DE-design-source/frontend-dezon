// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/supplier/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Dezon for Suppliers — Ghi danh và kết nối đến cộng đồng nhà thiết kế",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Đưa dữ liệu sản phẩm của bạn vào trung tâm quá trình chọn vật liệu và giải pháp của kiến trúc sư, studio và khách hàng. Sở hữu ngay một trang thương hiệu Supplier chuyên nghiệp trên Dezon.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/supplier/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/supplier/" } },
    {
      tag: "meta",
      attrs: { property: "og:title", content: "Dezon for Suppliers — Ghi danh và kết nối đến cộng đồng nhà thiết kế" },
    },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Đưa dữ liệu sản phẩm của bạn vào trung tâm quá trình chọn vật liệu và giải pháp của kiến trúc sư, studio và khách hàng. Sở hữu ngay một trang thương hiệu Supplier chuyên nghiệp trên Dezon.",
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
      attrs: { name: "twitter:title", content: "Dezon for Suppliers — Ghi danh và kết nối đến cộng đồng nhà thiết kế" },
    },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Đưa dữ liệu sản phẩm của bạn vào trung tâm quá trình chọn vật liệu và giải pháp của kiến trúc sư, studio và khách hàng. Sở hữu ngay một trang thương hiệu Supplier chuyên nghiệp trên Dezon.",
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
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n  .mini .grid-4 > div { display: flex; flex-direction: column; height: 100%; }\n  .mini .grid-4 > div > a { margin-top: auto; padding-top: 8px; }\n",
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
  kicker: "for Suppliers",
  nav: [
    { label: "Business", href: "../", path: "/business/", active: false },
    { label: "for Studios", href: "../studio/", path: "/business/studio/", active: false },
    { label: "for Suppliers", href: "./", path: "/business/supplier/", active: true },
    { label: "for Creators", href: "../creator/", path: "/business/creator/", active: false },
    { label: "for Contractors", href: "../contractor/", path: "/business/contractor/", active: false },
    { label: "Register", href: "../register/", path: "/business/register/", active: false },
  ],
}

export const BIZ_LINKS = [
  { label: "Dành cho Nhà thầu", href: "/business/contractor/" },
  { label: "Dành cho Studio", href: "/business/studio/" },
  { label: "Đăng tải dự án", href: "/business/project" },
]

export const DS_MUC_LI = [
  { link: "/planning/", text: "Design & Build Planning", text2: " — tư vấn ngân sách & khái toán bằng AI" },
  { link: "/du-an/", text: "Thư viện vật liệu & thiết bị", text2: " — thông số kỹ thuật chuẩn hóa" },
  { link: "/du-an/", text: "Dự án thực tế", text2: " — sản phẩm gắn với công trình đã thi công" },
  { link: "/supplier/", text: "Trang thương hiệu", text2: " — hồ sơ năng lực chuẩn ngành" },
]

export const DS_GRID = [
  { panel: "Kết nối", lead: "Nền tảng kết nối, quan hệ thương mại thuộc về các bên." },
  { panel: "Năng lực", lead: "Sản phẩm được lựa chọn vì năng lực thi công thực tế." },
  {
    panel: "Dữ liệu là tài sản",
    lead: "Thông tin trong mỗi dự án tích luỹ, thông minh dần lên theo thời gian.",
  },
]

export const DS_TIER = [
  { perk: "Hồ sơ năng lực", perk2: "Sở hữu trang hồ sơ cơ bản, tối ưu hóa hiển thị mọi nền tảng thiết bị." },
  {
    perk: "Lưu lượng truy cập",
    perk2: "Tăng tiếp cận khách hàng tự nhiên thông qua hệ thống từ khóa tiềm năng.",
  },
  {
    perk: "Gia nhập hệ sinh thái dự án",
    perk2: "Ghi danh thương hiệu vào hồ sơ các dự án có cung cấp sản phẩm.",
  },
  {
    perk: "Tiếp cận công cụ cơ bản",
    perk2: "Sử dụng các tính năng tra cứu dữ liệu Studio và thông tin khách hàng cơ bản.",
  },
]

export const DS_TIER_2 = [
  {
    perk: "Đồng hành truyền thông đa kênh",
    perk2: "Sở hữu trang định danh chuyên nghiệp, phát triển sản phẩm truyền thông đa kênh.",
  },
  {
    perk: "Ưu tiên hiển thị",
    perk2: "Được thuật toán ưu tiên đẩy lên các vị trí cao trong luồng tìm kiếm của người dùng.",
  },
  {
    perk: "Công cụ khái toán thông minh",
    perk2: "Sử dụng các tính năng tra cứu dữ liệu và thông tin khách hàng nâng cao.",
  },
  {
    perk: "Hệ thống hậu mãi Wefix",
    perk2: "Đồng hành cùng hệ thống hậu mãi, mang lại giá trị cho khách hàng dài hạn.",
  },
]

export const DS_TIER_3 = [
  {
    perk: "Chiến lược truyền thông riêng",
    perk2: "Đồng phát triển các chiến lược truyền thông với các đặc thù thương hiệu riêng.",
  },
  {
    perk: "Phát triển chiến lược kinh doanh",
    perk2: "Tiếp cận dự án và khách hàng tiềm năng phù hợp với thương hiệu.",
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
  {
    text: "Supplier có thể kỳ vọng mức hiệu quả đầu tư như thế nào?",
    ans: "Hiệu quả không chỉ đo bằng lead tức thời. Giá trị thực đến từ:",
    ans2: "Sự xuất hiện trong các dự án thực tế",
    ans3: "Tần suất được đề xuất bởi AI",
    ans4: "Tích lũy dữ liệu thông minh dần theo thời gian",
    ans5: "Xác suất được lựa chọn trong giai đoạn quyết định",
    ans6: "Càng nhiều dữ liệu chất lượng, vị thế của Supplier trong hệ sinh thái càng mạnh.",
  },
  {
    text: "Cần phải làm gì để tận dụng giá trị của hệ sinh thái Dezon?",
    ans: "Để tận dụng sức mạnh nền tảng, Supplier cần:",
    ans2: "Cung cấp hình ảnh dự án thực tế",
    ans3: "Chuẩn hóa thông tin sản phẩm",
    ans4: "Cập nhật dữ liệu định kỳ",
    ans5: "Kích hoạt Chatbot AI khi dữ liệu đạt ngưỡng",
    ans6: "Dezon hoạt động dựa trên dữ liệu. Dữ liệu càng đầy đủ, khả năng được đề xuất càng chính xác và hiệu quả.",
  },
  {
    text: "Lợi thế dài hạn của Supplier trên Dezon là gì?",
    ans: "Khác với quảng cáo ngắn hạn, Dezon tạo ra:",
    ans2: "Tài sản dữ liệu tích lũy",
    ans3: "Thứ hạng hiển thị dựa trên đóng góp thực tế",
    ans4: "Lịch sử dự án chứng minh năng lực",
    ans5: "AI ưu tiên đề xuất theo độ tin cậy và độ đầy đủ dữ liệu",
    ans6: "Càng tham gia sớm, khoảng cách dữ liệu giữa các bên càng lớn, tạo ra lợi thế dài hạn.",
  },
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
    text: "Kết nối kinh doanh",
    text2: "Khai thác khách hàng tiềm năng và dự án được đẩy phối thông minh từ hệ thống.",
    link: "../studio/",
    text3: "for Studios →",
  },
]
