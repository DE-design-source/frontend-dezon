// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Menu và liên kết dùng chung: header, menu mobile, footer (lấy từ trang chủ) và footer các trang Business.

export const MENU_SITE = [
  { id: "menu-item-12495", link: "/du-an/", menuItem: "Dự án" },
  { id: "menu-item-8730", link: "/studio/", menuItem: "Studio" },
  { id: "menu-item-21290", link: "/supplier/", menuItem: "Suppliers" },
  { id: "menu-item-40771", link: "/brands/", menuItem: "Thương hiệu" },
]

export const SUB_MENU = [
  { id: "menu-item-54055", link: "/nha-thau/tiem-nang/", menuItem: "Nhà thầu tiềm năng" },
  { id: "menu-item-54056", link: "/nha-thau/#thi-cong", menuItem: "Nhà thầu thương hiệu" },
  { id: "menu-item-54053", link: "/nha-thau/du-an-moi/", menuItem: "Dự án thi công" },
]

export const DZ_PLAN_GROUP = [
  { link: "/planning/", btn: "Lập Khái toán" },
  { link: "/moi-thau/", btn: "Mời thầu" },
  { link: "/chon-thau/", btn: "Chọn thầu" },
  { link: "/tu-van-dong-hanh/", btn: "Tư vấn đồng hành" },
]

export const MENU_SITE_2 = [
  { link: "/du-an/", menuItem: "Dự án" },
  { link: "/studio/", menuItem: "Studio" },
  { link: "/supplier/", menuItem: "Suppliers" },
  { link: "/brands/", menuItem: "Thương hiệu" },
]

export const SUB_MENU_2 = [
  { link: "/nha-thau/tiem-nang/", menuItem: "Nhà thầu tiềm năng" },
  { link: "/nha-thau/#thi-cong", menuItem: "Nhà thầu thương hiệu" },
  { link: "/nha-thau/du-an-moi/", menuItem: "Dự án thi công" },
]

export const MEGA_LEFT = [
  {
    className: "mega-nav-item active",
    target: "mega-grp-chieu-sang",
    link: "https://shop.dezon.vn/c/chieu-sang/",
    megaNavLink: "Đèn chiếu sáng",
  },
  {
    className: "mega-nav-item",
    target: "mega-grp-thiet-bi-ve-sinh",
    link: "https://shop.dezon.vn/c/thiet-bi-ve-sinh/",
    megaNavLink: "Thiết bị vệ sinh",
  },
  {
    className: "mega-nav-item",
    target: "mega-grp-dien-thong-minh",
    link: "https://shop.dezon.vn/c/dien-thong-minh/",
    megaNavLink: "Thiết bị điện",
  },
]

export const MEGA_RIGHT = [
  {
    className: "mega-panel active",
    id: "mega-grp-chieu-sang",
    catMegaCnts: [
      { link: "https://shop.dezon.vn/c/den-trang-tri/", text: "Đèn trang trí ", catMegaCnt: "91" },
      { link: "https://shop.dezon.vn/c/led-day/", text: "Led dây ", catMegaCnt: "23" },
      { link: "https://shop.dezon.vn/c/downlight/", text: "Downlight ", catMegaCnt: "1" },
      { link: "https://shop.dezon.vn/c/spotlight/", text: "Spotlight ", catMegaCnt: "7" },
      { link: "https://shop.dezon.vn/c/tran-xuyen-sang/", text: "Trần xuyên sáng ", catMegaCnt: "11" },
      { link: "https://shop.dezon.vn/c/den-chieu-sang/", text: "Đèn chiếu sáng ", catMegaCnt: "1171" },
      { link: "https://shop.dezon.vn/c/den-treo-cum/", text: "Đèn treo cụm ", catMegaCnt: "2" },
      { link: "https://shop.dezon.vn/c/den-san/", text: "Đèn sàn ", catMegaCnt: "3" },
      { link: "https://shop.dezon.vn/c/den-roi/", text: "Đèn rọi ", catMegaCnt: "23" },
      { link: "https://shop.dezon.vn/c/den-downlight/", text: "Đèn downlight ", catMegaCnt: "50" },
      { link: "https://shop.dezon.vn/c/den-tha-tran/", text: "Đèn thả trần ", catMegaCnt: "7" },
      { link: "https://shop.dezon.vn/c/den-am-san/", text: "Đèn âm sàn ", catMegaCnt: "3" },
      { link: "https://shop.dezon.vn/c/den-ngoai-troi/", text: "Đèn ngoài trời ", catMegaCnt: "9" },
      { link: "https://shop.dezon.vn/c/den-thanh-led/", text: "Đèn thanh LED ", catMegaCnt: "51" },
      { link: "https://shop.dezon.vn/c/den-tru-san-vuon/", text: "Đèn trụ sân vườn ", catMegaCnt: "5" },
      { link: "https://shop.dezon.vn/c/nguon-den/", text: "Nguồn đèn ", catMegaCnt: "17" },
    ],
  },
  {
    className: "mega-panel",
    id: "mega-grp-thiet-bi-ve-sinh",
    catMegaCnts: [
      { link: "https://shop.dezon.vn/c/thiet-bi-sen-voi/", text: "Thiết bị sen vòi ", catMegaCnt: "35" },
      { link: "https://shop.dezon.vn/c/bon-tam/", text: "Bồn tắm ", catMegaCnt: "31" },
      { link: "https://shop.dezon.vn/c/chau-lavabo/", text: "Chậu lavabo ", catMegaCnt: "14" },
      { link: "https://shop.dezon.vn/c/voi-sen-tam/", text: "Vòi sen tắm ", catMegaCnt: "28" },
      { link: "https://shop.dezon.vn/c/combo-thiet-bi-ve-sinh/", text: "Combo thiết bị vệ sinh ", catMegaCnt: "1" },
      { link: "https://shop.dezon.vn/c/bon-cau-2/", text: "Bồn cầu ", catMegaCnt: "92" },
      { link: "https://shop.dezon.vn/c/voi-lavabo-2/", text: "Vòi lavabo ", catMegaCnt: "25" },
      { link: "https://shop.dezon.vn/c/bat-sen-2/", text: "Bát sen ", catMegaCnt: "4" },
      { link: "https://shop.dezon.vn/c/phu-kien-lavabo/", text: "Phụ kiện lavabo ", catMegaCnt: "1" },
      { link: "https://shop.dezon.vn/c/phu-kien-bon-cau/", text: "Phụ kiện bồn cầu ", catMegaCnt: "2" },
      { link: "https://shop.dezon.vn/c/phu-kien-nha-tam-2/", text: "Phụ kiện nhà tắm ", catMegaCnt: "13" },
      { link: "https://shop.dezon.vn/c/bon-tieu-nam/", text: "Bồn tiểu nam ", catMegaCnt: "4" },
      { link: "https://shop.dezon.vn/c/sen-tam/", text: "Sen tắm ", catMegaCnt: "24" },
      { link: "https://shop.dezon.vn/c/guong/", text: "Gương ", catMegaCnt: "4" },
      { link: "https://shop.dezon.vn/c/thiet-bi-nha-tam/", text: "Thiết bị nhà tắm ", catMegaCnt: "147" },
      { link: "https://shop.dezon.vn/c/bon-tam-massage/", text: "Bồn tắm massage ", catMegaCnt: "2" },
      { link: "https://shop.dezon.vn/c/bon-cau-thong-minh/", text: "Bồn cầu thông minh ", catMegaCnt: "8" },
      { link: "https://shop.dezon.vn/c/bon-tam-dat-san/", text: "Bồn tắm đặt sàn ", catMegaCnt: "12" },
      { link: "https://shop.dezon.vn/c/lavabo/", text: "Lavabo ", catMegaCnt: "6" },
    ],
  },
  {
    className: "mega-panel",
    id: "mega-grp-dien-thong-minh",
    catMegaCnts: [
      {
        link: "https://shop.dezon.vn/c/thiet-bi-dien-thong-minh/",
        text: "Thiết bị điện thông minh ",
        catMegaCnt: "18",
      },
      { link: "https://shop.dezon.vn/c/cong-tac-o-cam/", text: "Công tắc - Ổ cắm ", catMegaCnt: "1867" },
      { link: "https://shop.dezon.vn/c/aptomat/", text: "Aptomat ", catMegaCnt: "14" },
      { link: "https://shop.dezon.vn/c/o-cam/", text: "Ổ cắm ", catMegaCnt: "73" },
      { link: "https://shop.dezon.vn/c/cong-tac/", text: "Công tắc ", catMegaCnt: "13" },
      { link: "https://shop.dezon.vn/c/phu-kien-dien/", text: "Phụ kiện điện ", catMegaCnt: "1" },
      { link: "https://shop.dezon.vn/c/khoa-dien-tu/", text: "Khóa điện tử ", catMegaCnt: "29" },
      { link: "https://shop.dezon.vn/c/day-cap-dien/", text: "Dây cáp điện ", catMegaCnt: "104" },
      { link: "https://shop.dezon.vn/c/thiet-bi-dien/", text: "Thiết bị điện ", catMegaCnt: "23" },
    ],
  },
]

export const MEGA_SOON = [
  { megaSoon: "Vật liệu hoàn thiện" },
  { megaSoon: "Nội thất" },
  { megaSoon: "Bếp" },
  { megaSoon: "Cửa & Vách kính" },
  { megaSoon: "Điện gia dụng" },
  { megaSoon: "Cấp thoát nước" },
]

export const DZ_PLAN_DROP = [
  { link: "/planning/", text: "Lập Khái toán" },
  { link: "/moi-thau/", text: "Mời thầu" },
  { link: "/chon-thau/", text: "Chọn thầu" },
  { link: "/tu-van-dong-hanh/", text: "Tư vấn đồng hành" },
]

export const SOCIAL = [
  {
    link: "https://www.facebook.com/dezonvn/",
    d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    link: "https://www.youtube.com/@supportdezon",
    d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    link: "https://www.tiktok.com/@dezonvn?_r=1&_t=ZS-969sEiI9n1w",
    d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    link: "https://x.com/dezonvietnam",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    link: "https://www.instagram.com/dezonvietnam/",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
]

export const MENU_HO_TRO = [
  {
    id: "menu-item-8029",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8029",
    link: "/phong-du-an/",
    menuItem: "Mẫu thiết kế nội thất",
  },
  {
    id: "menu-item-8030",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8030",
    link: "/cap-nhat/",
    menuItem: "Nhật ký cập nhật",
  },
  {
    id: "menu-item-8031",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8031",
    link: "https://shop.dezon.vn/",
    menuItem: "Shop",
  },
]

export const MENU_CONG_TY = [
  {
    id: "menu-item-8033",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8033",
    link: "/gioi-thieu/",
    menuItem: "Giới thiệu",
  },
  {
    id: "menu-item-8035",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8035",
    link: "/supplier/",
    menuItem: "Đối tác",
  },
  {
    id: "menu-item-8036",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-8036",
    link: "/tin-tuc/",
    menuItem: "Blog",
  },
]

export const MENU_PHAP_LY = [
  {
    id: "menu-item-14627",
    className: "menu-item menu-item-type-post_type menu-item-object-page menu-item-14627",
    link: "/chinh-sach-bao-mat-va-quyen-rieng-tu/",
    menuItem: "Chính sách riêng tư",
  },
  {
    id: "menu-item-14632",
    className: "menu-item menu-item-type-post_type menu-item-object-page menu-item-14632",
    link: "/dezon-supplier-terms-partner-policy/",
    menuItem: "Chính sách đối tác",
  },
  {
    id: "menu-item-14635",
    className: "menu-item menu-item-type-post_type menu-item-object-page menu-item-14635",
    link: "/dieu-khoan-su-dung-dich-vu/",
    menuItem: "Điều khoản dịch vụ",
  },
  {
    id: "menu-item-14617",
    className: "menu-item menu-item-type-post_type menu-item-object-page menu-item-14617",
    link: "/dezon-ai-safety/",
    menuItem: "AI Safety",
  },
]

export const MENU_DOI_TAC = [
  {
    id: "menu-item-44987",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-44987",
    link: "/business/supplier/",
    menuItem: "Dành cho Supplier",
  },
  {
    id: "menu-item-44988",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-44988",
    link: "/business/studio/",
    menuItem: "Dành cho Studio",
  },
  {
    id: "menu-item-46203",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-46203",
    link: "/business/contractor/",
    menuItem: "Dành cho Contractor",
  },
  {
    id: "menu-item-46204",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-46204",
    link: "/business/creator/",
    menuItem: "Dành cho Creator",
  },
  {
    id: "menu-item-50583",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-50583",
    link: "/business/project",
    menuItem: "Đăng tải dự án",
  },
  {
    id: "menu-item-46205",
    className: "menu-item menu-item-type-custom menu-item-object-custom menu-item-46205",
    link: "/business/register/",
    menuItem: "Đăng ký",
  },
]

/**
 * Mục menu đang mở trên từng trang, đúng như WordPress đã gắn (hooks/useNav.js).
 * [href, class gốc của <li>, class thêm khi đang mở, <a> có aria-current="page"]
 */
export const NAV_ACTIVE = {
  "/": [],
  "/advisory-board/": [],
  "/advisory-board/riley-kim/": [],
  "/architects/arturo-moreno/": [],
  "/author/admindecox/": [],
  "/brands/": [
    [
      "/brands/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-40769 current_page_item",
      false,
    ],
  ],
  "/cap-nhat/": [
    [
      "/cap-nhat/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-8030",
      "current-menu-item",
      true,
    ],
  ],
  "/category/mau-thiet-ke/": [
    [
      "/mau-thiet-ke/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/chinh-sach-bao-mat-va-quyen-rieng-tu/": [
    [
      "/chinh-sach-bao-mat-va-quyen-rieng-tu/",
      "menu-item menu-item-type-post_type menu-item-object-page menu-item-14627",
      "current-menu-item page_item page-item-14501 current_page_item",
      true,
    ],
  ],
  "/cong-ty-thiet-ke-thi-cong/benh-vien/": [],
  "/content-creator-location/da-nang/": [],
  "/contractor/bac-giang/": [],
  "/creator-location/da-nang/": [],
  "/creator/": [
    [
      "/creator/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-21586 current_page_item",
      false,
    ],
  ],
  "/creator/nguyen-van-quang/": [],
  "/creator/tran-huy/": [],
  "/dezon-ai-safety/": [
    [
      "/dezon-ai-safety/",
      "menu-item menu-item-type-post_type menu-item-object-page menu-item-14617",
      "current-menu-item page_item page-item-14607 current_page_item",
      true,
    ],
  ],
  "/dezon-supplier-terms-partner-policy/": [
    [
      "/dezon-supplier-terms-partner-policy/",
      "menu-item menu-item-type-post_type menu-item-object-page menu-item-14632",
      "current-menu-item page_item page-item-14552 current_page_item",
      true,
    ],
  ],
  "/dia-diem-thau/bac-ninh/": [],
  "/dieu-khoan-su-dung-dich-vu/": [
    [
      "/dieu-khoan-su-dung-dich-vu/",
      "menu-item menu-item-type-post_type menu-item-object-page menu-item-14635",
      "current-menu-item page_item page-item-14521 current_page_item",
      true,
    ],
  ],
  "/dinh-dang-podcast/video-doc/": [],
  "/du-an-moi-thau/": [],
  "/du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/": [],
  "/du-an/": [
    [
      "/du-an/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-12482 current_page_item",
      false,
    ],
  ],
  "/du-an/appellation-healdsburg-resort/": [
    ["/du-an/", "menu-item menu-item-type-post_type menu-item-object-page", "current-menu-item", false],
  ],
  "/du-an/scad-luxe-savannah/": [
    ["/du-an/", "menu-item menu-item-type-post_type menu-item-object-page", "current-menu-item", false],
  ],
  "/events/": [],
  "/events/see-design-fair-2025-con-nguoi-trong-thiet-ke-human-in-design/": [],
  "/expert/": [],
  "/feed-du-an/": [],
  "/gioi-thieu/": [
    [
      "/gioi-thieu/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-8033",
      "current-menu-item",
      true,
    ],
  ],
  "/hang-muc-thau/biet-thu/": [],
  "/khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/": [],
  "/khu-vuc/ha-noi/": [],
  "/khu-vuc/tp-ho-chi-minh/": [],
  "/mau-sac/nau-go/": [],
  "/mau-thiet-ke/": [
    [
      "/mau-thiet-ke/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/mau-thiet-ke/kien-truc/": [],
  "/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/": [
    [
      "/mau-thiet-ke/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/": [
    [
      "/mau-thiet-ke/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/moi-thau/": [],
  "/nha-cung-cap/ho-chi-minh/": [
    [
      "/supplier/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-20561 current_page_item",
      false,
    ],
  ],
  "/nha-thau/": [
    [
      "/nha-thau/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children",
      "current-menu-item current-menu-ancestor current-menu-parent",
      false,
    ],
    [
      "/nha-thau/#thi-cong",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/nha-thau/365-design/": [],
  "/nha-thau/du-an-moi/": [
    [
      "/nha-thau/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children",
      "current-menu-ancestor current-menu-parent",
      false,
    ],
    [
      "/nha-thau/du-an-moi/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/nha-thau/loai/nha-o/": [],
  "/nha-thau/tiem-nang/": [
    [
      "/nha-thau/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children",
      "current-menu-ancestor current-menu-parent",
      false,
    ],
    [
      "/nha-thau/tiem-nang/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/partner-type/design-company/": [],
  "/phong-cach/bac-au/": [],
  "/phong-du-an/": [
    [
      "/phong-du-an/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-8029",
      "current-menu-item",
      true,
    ],
  ],
  "/phong/phong-khach/": [
    [
      "/phong/phong-khach/",
      "menu-item menu-item-type-custom menu-item-object-custom",
      "current-menu-item",
      false,
    ],
  ],
  "/podcast/dezon-podcast-07-nha-hang-nuoc-dong-chay-van-hoa-trong-khong-gian-am-thuc-viet/": [
    [
      "/podcasts/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item",
      false,
    ],
  ],
  "/podcast/dezon-podcast-08-appellation-healdsburg-resort-thiet-ke-khong-gian-khach-san-tu-cau-chuyen-am-thuc/": [
    [
      "/podcasts/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item",
      false,
    ],
  ],
  "/podcasts/": [
    [
      "/podcasts/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-318 current_page_item",
      false,
    ],
  ],
  "/quoc-gia/an-do/": [],
  "/saint-gobain/": [],
  "/studio-expertise/cai-tao-noi-that/": [],
  "/studio-location/bac-lieu/": [],
  "/studio/": [
    [
      "/studio/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-8716 current_page_item",
      false,
    ],
  ],
  "/studio/edg-design/": [],
  "/studio/studio-tho/": [],
  "/supplier/": [
    [
      "/supplier/",
      "menu-item menu-item-type-post_type menu-item-object-page",
      "current-menu-item page_item page-item-20561 current_page_item",
      false,
    ],
    [
      "/supplier/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-8035",
      "current-menu-item",
      true,
    ],
  ],
  "/tag/ba-kieu-lo-gia/": [],
  "/tim-kiem/": [],
  "/tin-tuc/": [
    [
      "/tin-tuc/",
      "menu-item menu-item-type-custom menu-item-object-custom menu-item-8036",
      "current-menu-item",
      true,
    ],
  ],
  "/tp/benh-vien/": [],
  "/tp/cai-tao/": [],
  "/trang-thai-thau/dang-moi-thau/": [],
  "/vat-lieu/be-tong/": [],
  "/yeu-thich/": [],
}

/** Cột "Giải pháp kinh doanh" ở footer các trang Business */
export const BUSINESS_LINKS = [
  { label: "Dành cho Nhà thầu", href: "/business/contractor/" },
  { label: "Dành cho Supplier", href: "/business/supplier/" },
  { label: "Dành cho Studio", href: "/business/studio/" },
  { label: "Đăng tải dự án", href: "/business/project" },
]
