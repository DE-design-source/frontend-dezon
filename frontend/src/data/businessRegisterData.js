// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/register/: thông tin <head>, script của theme (chạy sau khi dựng trang) và dữ liệu các danh sách.

export const META = {
  title: "Đăng ký nhận tư vấn — Dezon Business",
  htmlAttrs: { lang: "vi" },
  bodyAttrs: {},
  head: [
    {
      tag: "meta",
      attrs: {
        name: "description",
        content: "Để lại thông tin, đội ngũ Dezon sẽ liên hệ tư vấn, giúp bạn thiết lập hồ sơ, đo lường hiệu quả và tìm thêm nhiều khách hàng.",
      },
    },
    { tag: "link", attrs: { rel: "canonical", href: "/business/register/" } },
    { tag: "meta", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: "Dezon" } },
    { tag: "meta", attrs: { property: "og:locale", content: "vi_VN" } },
    { tag: "meta", attrs: { property: "og:url", content: "/business/register/" } },
    { tag: "meta", attrs: { property: "og:title", content: "Đăng ký nhận tư vấn — Dezon Business" } },
    {
      tag: "meta",
      attrs: {
        property: "og:description",
        content: "Để lại thông tin, đội ngũ Dezon sẽ liên hệ tư vấn, giúp bạn thiết lập hồ sơ, đo lường hiệu quả và tìm thêm nhiều khách hàng.",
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
    { tag: "meta", attrs: { name: "twitter:title", content: "Đăng ký nhận tư vấn — Dezon Business" } },
    {
      tag: "meta",
      attrs: {
        name: "twitter:description",
        content: "Để lại thông tin, đội ngũ Dezon sẽ liên hệ tư vấn, giúp bạn thiết lập hồ sơ, đo lường hiệu quả và tìm thêm nhiều khách hàng.",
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
      text: "\n  /* ---------- đồng bộ font & theme với dezon.vn/gioi-thieu (chỉ áp dụng cho trang này) ---------- */\n  :root {\n    --blue: #094bf4;\n    --ink: #0a0a0a;\n    --muted: #6b6b6b;\n    --line: #e9e9e9;\n    --soft: #f5f5f5;\n    --dark: #0a0a0a;\n  }\n  body { font-family: \"Inter Tight\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif; }\n  h1, h2, h3, h4 { font-weight: 500; letter-spacing: -.01em; }\n  .btn { border-radius: 8px; font-weight: 500; }\n  .btn--outline { background: #fff; }\n  .tag { border-radius: 8px; color: var(--ink); font-weight: 600; border-color: #c7c7c7; background: none; }\n  .tag--accent { border: none; background: rgba(9,75,244,.08); color: var(--blue); }\n\n  /* ---------- bổ sung riêng cho trang Đăng ký ---------- */\n  .form-wrap { max-width: 620px; margin: 0 auto; }\n  .form-card { border: 1px solid var(--line); border-radius: 20px; background: #fff; padding: 40px; margin-top: 44px; }\n  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }\n  .field { margin-bottom: 20px; }\n  .field label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 8px; }\n  .field label .req { color: var(--blue); }\n  .field input, .field select, .field textarea {\n    width: 100%; font-family: inherit; font-size: 14px; color: var(--ink);\n    border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px;\n    background: #fff; outline: none;\n  }\n  .field input::placeholder, .field textarea::placeholder { color: #a0a0a0; }\n  .field input:focus, .field select:focus, .field textarea:focus { border-color: var(--blue); }\n  .field textarea { resize: vertical; min-height: 110px; }\n  .field select { appearance: none; background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b6b6b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\"); background-repeat: no-repeat; background-position: right 14px center; padding-right: 36px; }\n  .consent { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 24px; }\n  .consent input { margin-top: 3px; flex: none; }\n  .consent label { font-size: 13px; color: var(--muted); }\n  .consent a { color: var(--blue); font-weight: 600; text-decoration: none; }\n  .consent a:hover { text-decoration: underline; }\n  .form-card .btn { width: 100%; text-align: center; padding: 13px 22px; font-size: 15px; }\n  .form-note { text-align: center; font-size: 13px; color: var(--muted); margin: 16px 0 0; }\n  @media (max-width: 600px) {\n    .form-grid { grid-template-columns: 1fr; }\n    .form-card { padding: 28px 22px; }\n  }\n",
    },
  ],
  scripts: [
    {
      code: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag(\"js\",new Date());gtag(\"config\",\"GT-PZMDVDX7\");",
      attrs: {},
    },
    {
      code: "\n(function(){var f=document.querySelector(\".form-card\");if(!f)return;\nf.addEventListener(\"submit\",function(e){e.preventDefault();\nif(f.consent&&!f.consent.checked){alert(\"Vui lòng đồng ý điều khoản.\");return;}\nvar b=f.querySelector(\"button[type=submit]\")||f.querySelector(\"button\");var o=b?b.textContent:\"\";if(b){b.disabled=true;b.textContent=\"Đang gửi...\";}\nvar d={fullname:f.fullname?f.fullname.value:\"\",phone:f.phone?f.phone.value:\"\",org:f.org?f.org.value:\"\",type:f.type?f.type.value:\"\",note:f.note?f.note.value:\"\"};\nfetch(\"https://dezon.vn/wp-json/dz/v1/business-lead\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(d)})\n.then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});})\n.then(function(x){if(x.ok&&x.j&&x.j.ok){f.innerHTML=\"<div style=\\\"text-align:center;padding:34px 12px;\\\"><div style=\\\"font-size:42px;line-height:1;margin-bottom:10px;\\\">✅</div><h3 style=\\\"margin:0 0 8px;\\\">Đã gửi yêu cầu</h3><p style=\\\"color:#555;margin:0;\\\">Cảm ơn bạn! Đội ngũ Dezon sẽ liên hệ trong vòng 1 ngày làm việc.</p></div>\";}else{if(b){b.disabled=false;b.textContent=o;}alert((x.j&&x.j.message)||\"Gửi chưa được, vui lòng thử lại.\");}})\n.catch(function(){if(b){b.disabled=false;b.textContent=o;}alert(\"Lỗi kết nối, vui lòng thử lại.\");});\n});})();\n",
      attrs: {},
    },
    {
      code: "(function(){var b=document.querySelector(\".nav-toggle\"),n=document.querySelector(\".topnav\");if(!b||!n)return;b.addEventListener(\"click\",function(){var o=n.classList.toggle(\"is-open\");b.setAttribute(\"aria-expanded\",o?\"true\":\"false\");});})();",
      attrs: {},
    },
  ],
}

export const TOPBAR = {
  brandHref: "/business/",
  kicker: "Business",
  nav: [
    { label: "Business", href: "../", path: "/business/", active: false },
    { label: "for Studios", href: "../studio/", path: "/business/studio/", active: false },
    { label: "for Suppliers", href: "../supplier/", path: "/business/supplier/", active: false },
    { label: "for Creators", href: "../creator/", path: "/business/creator/", active: false },
    { label: "for Contractors", href: "../contractor/", path: "/business/contractor/", active: false },
    { label: "Register", href: ".././dang-ky.html", path: "/business/dang-ky.html", active: true },
  ],
}
