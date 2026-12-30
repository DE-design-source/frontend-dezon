// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Menu trên điện thoại (#menu_mobile) và lớp phủ khi mở menu. Mục đang mở tính theo URL (useNav).
import { useNav } from '../../hooks/useNav'
import { MENU_SITE, SUB_MENU, DZ_PLAN_GROUP } from '../../data/navigation'

export default function MobileMenu() {
  const { navClass, ariaCurrent } = useNav()
  return (
    <>
      <div id="menu_mobile">
        {" "}
        <a href="" className="hamburger_btn d-lg-none">
          <div className="hamburger-icon">
            {" "}
            <span />
            {" "}
            <span />
            {" "}
            <span />
            {" "}
            <span />
            {" "}
            <span />
            {" "}
            <span />
          </div>
          {" "}
        </a>
        <ul className="menu_site">
          {MENU_SITE.map((m, i) => (
            <li key={i} id={m.id} className={navClass("menu-item menu-item-type-post_type menu-item-object-page", m.link)}>
              <a href={m.link} aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", m.link)}>
                {m.menuItem}
              </a>
            </li>
          ))}
          <li id="menu-item-45978" className={navClass("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children", "/nha-thau/")}>
            <a href="/nha-thau/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children", "/nha-thau/")}>
              Nhà thầu
            </a>
            <ul className="sub-menu">
              {SUB_MENU.map((m, i) => (
                <li key={i} id={m.id} className={navClass("menu-item menu-item-type-custom menu-item-object-custom", m.link)}>
                  <a href={m.link} aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", m.link)}>
                    {m.menuItem}
                  </a>
                </li>
              ))}
            </ul>
          </li>
          <li id="menu-item-21653" className={navClass("menu-item menu-item-type-post_type menu-item-object-page", "/creator/")}>
            <a href="/creator/" aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", "/creator/")}>
              Creators
            </a>
          </li>
          <li id="menu-item-871" className={navClass("menu-item menu-item-type-custom menu-item-object-custom", "/mau-thiet-ke/")}>
            <a href="/mau-thiet-ke/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", "/mau-thiet-ke/")}>
              Thiết kế
            </a>
          </li>
          <li id="menu-item-872" className={navClass("menu-item menu-item-type-post_type menu-item-object-page", "/podcasts/")}>
            <a href="/podcasts/" aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", "/podcasts/")}>
              Podcast
            </a>
          </li>
          <li id="menu-item-39396" className={navClass("menu-item menu-item-type-custom menu-item-object-custom", "/phong/phong-khach/")}>
            <a href="/phong/phong-khach/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", "/phong/phong-khach/")}>
              Hình ảnh
            </a>
          </li>
          <li id="menu-item-42546" className={navClass("menu-item menu-item-type-custom menu-item-object-custom", "https://shop.dezon.vn/")}>
            <a href="https://shop.dezon.vn/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", "https://shop.dezon.vn/")}>
              Sản phẩm
            </a>
          </li>
          <li className={navClass("menu-item dz-sa-navitem", "/tim-kiem/")}>
            <a href="/tim-kiem/" aria-label="Tìm kiếm" aria-current={ariaCurrent("menu-item dz-sa-navitem", "/tim-kiem/")}>
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span className="dz-sa-navtext">Tìm kiếm</span>
            </a>
          </li>
        </ul>
        <div className="btn-action my-3">
          <a className="dz-fav-link" href="/yeu-thich/" title="Anh yeu thich" style={{ color: "inherit", display: "inline-flex", alignItems: "center" }}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span style={{ marginLeft: "10px", fontSize: "16px", fontWeight: "500" }}>Ảnh yêu thích</span>
            <span className="dz-fav-badge" data-dz-fav-count="" style={{ display: "none", marginLeft: "8px" }}>0</span>
          </a>
        </div>
        <div className="btn-action my-3">
          {" "}
          <a className="btn btn-black" rel="nofollow" href="/?trigger_sso=1">Đăng nhập</a>
        </div>
        <div className="dz-plan-group mt-3">
          <p className="dz-plan-group-title">Lập kế hoạch xây dựng</p>
          {DZ_PLAN_GROUP.map((m, i) => (
            <div key={i} className="btn-action mt-2">
              {" "}
              <a href={m.link} target="_blank" rel="noopener noreferrer" className="btn btn-black">{m.btn}</a>
            </div>
          ))}
        </div>
      </div>
      <div className="overlay_menu" />
    </>
  )
}
