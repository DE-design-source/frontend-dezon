// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/contractor/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Dezon for Contractors — Ghi danh và kết nối đến cộng đồng chủ đầu tư và dự án tại Việt Nam",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Đưa năng lực thi công của bạn vào trung tâm quá trình chọn thầu của chủ đầu tư và kiến trúc sư. Sở hữu ngay một trang thương hiệu nhà thầu chuyên nghiệp trên Dezon.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/contractor/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/contractor/" } },
    {
      tag: "meta",
      attrs: {
        property: "og:title",
        content: "Dezon for Contractors — Ghi danh và kết nối đến cộng đồng chủ đầu tư và dự án tại Việt Nam",
      },
    },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Đưa năng lực thi công của bạn vào trung tâm quá trình chọn thầu của chủ đầu tư và kiến trúc sư. Sở hữu ngay một trang thương hiệu nhà thầu chuyên nghiệp trên Dezon.",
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
        content: "Dezon for Contractors — Ghi danh và kết nối đến cộng đồng chủ đầu tư và dự án tại Việt Nam",
      },
    },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Đưa năng lực thi công của bạn vào trung tâm quá trình chọn thầu của chủ đầu tư và kiến trúc sư. Sở hữu ngay một trang thương hiệu nhà thầu chuyên nghiệp trên Dezon.",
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
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n  .mini .grid-4 > div { display: flex; flex-direction: column; height: 100%; }\n  .mini .grid-4 > div > a { margin-top: auto; padding-top: 8px; }\n\n  /* ---------- brand-page mockup (bổ sung riêng cho trang Contractor) ---------- */\n  .bshot { border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: #fff; box-shadow: 0 20px 50px rgba(16,17,20,.08); }\n  .bshot .chrome { display: flex; align-items: center; gap: 6px; padding: 12px 16px; background: var(--soft); border-bottom: 1px solid var(--line); }\n  .bshot .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--line); }\n  .bshot .barline { flex: 1; height: 22px; margin-left: 10px; border-radius: 6px; background: #fff; border: 1px solid var(--line); }\n  .bshot .cover { height: 120px; background: linear-gradient(120deg, var(--blue), #3f7cff 60%, #0b2a8f); }\n  .bshot .card-body { padding: 0 28px 28px; }\n  .bshot .avatar {\n    width: 72px; height: 72px; border-radius: 16px; background: var(--dark); color: #fff;\n    display: grid; place-items: center; font-weight: 800; font-size: 20px; letter-spacing: .04em;\n    margin-top: -36px; border: 4px solid #fff;\n  }\n  .bshot .id-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }\n  .bshot .id-row h3 { margin: 12px 0 2px; }\n  .bshot .id-row .role { font-size: 13px; color: var(--muted); }\n  .bshot .badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: var(--blue); background: rgba(9,75,244,.1); border-radius: 999px; padding: 6px 12px; margin-top: 12px; }\n  .bshot .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 18px 0; margin-bottom: 22px; }\n  .bshot .stat b { display: block; font-size: 20px; }\n  .bshot .stat span { font-size: 12px; color: var(--muted); }\n  .bshot .gallery { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 22px; }\n  .bshot .ph { aspect-ratio: 4/3; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); }\n  .bshot .ph:nth-child(1) { background: linear-gradient(160deg,#dbe6ff,#f6f7f9); }\n  .bshot .ph:nth-child(2) { background: linear-gradient(160deg,#e7e2d8,#f6f7f9); }\n  .bshot .ph:nth-child(3) { background: linear-gradient(160deg,#dbeee0,#f6f7f9); }\n  .bshot .ph:nth-child(4) { background: linear-gradient(160deg,#f0dbe0,#f6f7f9); }\n  .bshot .foot-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; }\n  .bshot .rating { font-size: 13px; color: var(--muted); }\n  .bshot .rating b { color: var(--ink); }\n  .blist { margin: 0; padding: 0; list-style: none; }\n  .blist li { display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid var(--line); }\n  .blist li:first-child { border-top: 0; }\n  .blist .n { width: 26px; height: 26px; flex: none; border-radius: 50%; background: rgba(9,75,244,.1); color: var(--blue); font-size: 12px; font-weight: 800; display: grid; place-items: center; }\n  .blist h4 { margin: 0 0 2px; }\n  .blist p { margin: 0; font-size: 13px; color: var(--muted); }\n",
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
  kicker: "for Contractors",
  nav: [
    { label: "Business", href: "../", path: "/business/", active: false },
    { label: "for Studios", href: "../studio/", path: "/business/studio/", active: false },
    { label: "for Suppliers", href: "../supplier/", path: "/business/supplier/", active: false },
    { label: "for Creators", href: "../creator/", path: "/business/creator/", active: false },
    { label: "for Contractors", href: "./", path: "/business/contractor/", active: true },
    { label: "Register", href: "../register/", path: "/business/register/", active: false },
  ],
}

export const BIZ_LINKS = [
  { label: "Dành cho Supplier", href: "/business/supplier/" },
  { label: "Dành cho Studio", href: "/business/studio/" },
  { label: "Đăng tải dự án", href: "/business/project" },
]

export const DS_MUC_LI = [
  {
    link: "/planning/",
    text: "Design & Build Planning",
    text2: " — tư vấn ngân sách & khái toán thi công bằng AI",
  },
  { link: "/du-an/", text: "Thư viện dự án thực tế", text2: " — công trình đã thi công kèm hình ảnh, thông số" },
  { link: "/du-an/", text: "Hồ sơ đấu thầu", text2: " — tiếp cận dự án đang tìm nhà thầu phù hợp" },
  {
    link: "https://dezon.vn/contractor/",
    text: "Trang thương hiệu",
    text2: " — hồ sơ năng lực chuẩn ngành, chuyên nghiệp",
  },
]

export const DS_GRID = [
  { panel: "Kết nối", lead: "Nền tảng kết nối, quan hệ hợp tác thi công thuộc về các bên." },
  { panel: "Năng lực", lead: "Nhà thầu được lựa chọn vì năng lực thi công thực tế đã chứng minh." },
  { panel: "Dữ liệu là tài sản", lead: "Hồ sơ mỗi dự án tích luỹ, uy tín thông minh dần lên theo thời gian." },
]

export const DS_STATS = [
  { stat: "128", stat2: "Dự án đã thi công" },
  { stat: "4.9/5", stat2: "Đánh giá khách hàng" },
  { stat: "12+", stat2: "Năm kinh nghiệm" },
  { stat: "36", stat2: "Đội ngũ kỹ thuật" },
]

export const DS_BLIST = [
  {
    n: "1",
    text: "Nhận diện thương hiệu chuẩn ngành",
    text2: "Logo, ảnh bìa, giới thiệu năng lực và chuyên môn thi công được trình bày nhất quán, chuyên nghiệp.",
  },
  {
    n: "2",
    text: "Thư viện dự án đã thi công",
    text2: "Hình ảnh, thông số và câu chuyện của từng công trình — bằng chứng thuyết phục hơn mọi lời quảng cáo.",
  },
  {
    n: "3",
    text: "Chỉ số năng lực minh bạch",
    text2: "Số dự án, đánh giá khách hàng, năm kinh nghiệm và quy mô đội ngũ hiển thị rõ ràng, dễ đối chiếu.",
  },
  {
    n: "4",
    text: "Tối ưu trên mọi thiết bị",
    text2: "Trang thương hiệu hiển thị đẹp trên di động lẫn máy tính, sẵn sàng chia sẻ với chủ đầu tư mọi lúc.",
  },
]

export const DS_TIER = [
  { perk: "Hồ sơ năng lực", perk2: "Sở hữu trang hồ sơ cơ bản, tối ưu hóa hiển thị mọi nền tảng thiết bị." },
  {
    perk: "Lưu lượng truy cập",
    perk2: "Tăng tiếp cận chủ đầu tư tự nhiên thông qua hệ thống từ khóa tiềm năng.",
  },
  { perk: "Gia nhập hệ sinh thái dự án", perk2: "Ghi danh thương hiệu vào hồ sơ các dự án đang tìm nhà thầu." },
  {
    perk: "Tiếp cận công cụ cơ bản",
    perk2: "Sử dụng các tính năng tra cứu dữ liệu dự án và thông tin khách hàng cơ bản.",
  },
]

export const DS_TIER_2 = [
  {
    perk: "Đồng hành truyền thông đa kênh",
    perk2: "Sở hữu trang định danh chuyên nghiệp, phát triển sản phẩm truyền thông đa kênh.",
  },
  {
    perk: "Ưu tiên hiển thị",
    perk2: "Được thuật toán ưu tiên đẩy lên các vị trí cao trong luồng tìm kiếm của chủ đầu tư.",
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
    perk2: "Đồng phát triển các chiến lược truyền thông với đặc thù thương hiệu nhà thầu.",
  },
  {
    perk: "Phát triển chiến lược kinh doanh",
    perk2: "Tiếp cận dự án và chủ đầu tư tiềm năng phù hợp với năng lực thi công.",
  },
  {
    perk: "Nguồn lực ưu tiên",
    perk2: "Tiếp cận nguồn vật tư và nhân lực với giá trị ưu đãi từ các đối tác chiến lược.",
  },
  {
    perk: "Đồng phát triển sự kiện",
    perk2: "Đồng phát triển hoặc tham dự các chương trình sự kiện uy tín trong năm.",
  },
]

export const DS_FAQ = [
  {
    text: "Nhà thầu có thể kỳ vọng mức hiệu quả đầu tư như thế nào?",
    ans: "Hiệu quả không chỉ đo bằng lead tức thời. Giá trị thực đến từ:",
    ans2: "Sự xuất hiện trong các dự án và hồ sơ đấu thầu thực tế",
    ans3: "Tần suất được đề xuất bởi AI",
    ans4: "Tích lũy dữ liệu năng lực thông minh dần theo thời gian",
    ans5: "Xác suất trúng thầu trong giai đoạn chủ đầu tư ra quyết định",
    ans6: "Càng nhiều dữ liệu chất lượng, vị thế của nhà thầu trong hệ sinh thái càng mạnh.",
  },
  {
    text: "Cần phải làm gì để tận dụng giá trị của hệ sinh thái Dezon?",
    ans: "Để tận dụng sức mạnh nền tảng, nhà thầu cần:",
    ans2: "Cung cấp hình ảnh và thông tin dự án thực tế đã thi công",
    ans3: "Chuẩn hóa hồ sơ năng lực, đội ngũ và chứng chỉ",
    ans4: "Cập nhật dữ liệu định kỳ",
    ans5: "Kích hoạt Chatbot AI khi dữ liệu đạt ngưỡng",
    ans6: "Dezon hoạt động dựa trên dữ liệu. Dữ liệu càng đầy đủ, khả năng được đề xuất càng chính xác và hiệu quả.",
  },
  {
    text: "Lợi thế dài hạn của nhà thầu trên Dezon là gì?",
    ans: "Khác với quảng cáo ngắn hạn, Dezon tạo ra:",
    ans2: "Tài sản dữ liệu năng lực tích lũy",
    ans3: "Thứ hạng hiển thị dựa trên đóng góp và uy tín thực tế",
    ans4: "Lịch sử dự án chứng minh năng lực thi công",
    ans5: "AI ưu tiên đề xuất theo độ tin cậy và độ đầy đủ dữ liệu",
    ans6: "Càng tham gia sớm, khoảng cách dữ liệu giữa các nhà thầu càng lớn, tạo ra lợi thế dài hạn.",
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
    text2: "Công cụ giúp khái toán ngân sách, giá trị vật tư và chốt phương án thi công dựa trên dữ liệu giá thực tế.",
    link: "/planning/",
    text3: "Tìm hiểu thêm →",
  },
  {
    text: "Kết nối kinh doanh",
    text2: "Khai thác khách hàng tiềm năng và dự án được đẩy phối thông minh từ hệ thống.",
    link: "../supplier/",
    text3: "for Suppliers →",
  },
]
