// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Header site chính: logo, menu, tìm kiếm, đăng nhập. Mục đang mở tính theo URL (useNav).
import { useNav } from '../../hooks/useNav'
import { MENU_SITE_2, SUB_MENU_2, MEGA_LEFT, MEGA_RIGHT, MEGA_SOON, DZ_PLAN_DROP } from '../../data/navigation'

export default function Header() {
  const { navClass, ariaCurrent } = useNav()
  return (
    <header id="header_site" className="sticky-top">
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-auto">
            {" "}
            <a href="/" className="logo_site">
              {" "}
              <img loading="eager" decoding="async" src="/wp-content/uploads/2026/03/Dezon-2026-SVG-black.svg" className="img-fluid" alt="" />
              {" "}
            </a>
          </div>
          <div className="col-auto d-block d-lg-none">
            <div className="d-flex d-lg-none justify-content-end align-items-center">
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
            </div>
          </div>
          <div className="col-lg d-none d-lg-block">
            <div className="d-flex align-items-center">
              <ul className="menu_site fs-18">
                {MENU_SITE_2.map((m, i) => (
                  <li key={i} className={navClass("menu-item menu-item-type-post_type menu-item-object-page", m.link)}>
                    <a href={m.link} aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", m.link)}>
                      {m.menuItem}
                    </a>
                  </li>
                ))}
                <li className={navClass("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children", "/nha-thau/")}>
                  <a href="/nha-thau/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children", "/nha-thau/")}>
                    Nhà thầu
                  </a>
                  <ul className="sub-menu">
                    {SUB_MENU_2.map((m, i) => (
                      <li key={i} className={navClass("menu-item menu-item-type-custom menu-item-object-custom", m.link)}>
                        <a href={m.link} aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", m.link)}>
                          {m.menuItem}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className={navClass("menu-item menu-item-type-post_type menu-item-object-page", "/creator/")}>
                  <a href="/creator/" aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", "/creator/")}>
                    Creators
                  </a>
                </li>
                <li className={navClass("menu-item menu-item-type-custom menu-item-object-custom", "/mau-thiet-ke/")}>
                  <a href="/mau-thiet-ke/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", "/mau-thiet-ke/")}>
                    Thiết kế
                  </a>
                </li>
                <li className={navClass("menu-item menu-item-type-post_type menu-item-object-page", "/podcasts/")}>
                  <a href="/podcasts/" aria-current={ariaCurrent("menu-item menu-item-type-post_type menu-item-object-page", "/podcasts/")}>
                    Podcast
                  </a>
                </li>
                <li className={navClass("menu-item menu-item-type-custom menu-item-object-custom", "/phong/phong-khach/")}>
                  <a href="/phong/phong-khach/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom", "/phong/phong-khach/")}>
                    Hình ảnh
                  </a>
                </li>
                <li className={navClass("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children mega-menu-wrapper", "https://shop.dezon.vn/")}>
                  <a href="https://shop.dezon.vn/" aria-current={ariaCurrent("menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children mega-menu-wrapper", "https://shop.dezon.vn/")}>
                    Sản phẩm
                  </a>
                  <div className="sub-menu custom-mega-menu cat-mega-menu show-right-col">
                    <div className="mega-inner">
                      <div className="mega-left">
                        {MEGA_LEFT.map((m, i) => (
                          <div key={i} className={m.className} data-target={m.target}>
                            <a className="mega-nav-link" href={m.link}>{m.megaNavLink}</a>
                            {" "}
                            <i className="fa fa-angle-right" />
                          </div>
                        ))}
                        <div className="mega-nav-item" data-target="mega-grp-sap-ra-mat">
                          <span className="mega-nav-link">Sắp ra mắt</span>
                          {" "}
                          <i className="fa fa-angle-right" />
                        </div>
                      </div>
                      <div className="mega-right">
                        {MEGA_RIGHT.map((m, i) => (
                          <div key={i} className={m.className} id={m.id}>
                            <ul>
                              {m.catMegaCnts.map((m2, i2) => (
                                <li key={i2}>
                                  <a href={m2.link}>
                                    {m2.text}
                                    <span className="cat_mega_cnt">{m2.catMegaCnt}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="mega-panel" id="mega-grp-sap-ra-mat">
                          <ul>
                            {MEGA_SOON.map((m, i) => (
                              <li key={i}>
                                <span className="mega-soon">{m.megaSoon}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mega-col-3" />
                    </div>
                  </div>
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
            </div>
          </div>
          <div className="col-auto d-none d-lg-block">
            <ul className="user_action fs-18">
              <li>
                {" "}
                <a href="/?trigger_sso=1" className="dz-hdr-cta" rel="nofollow">Đăng nhập</a>
              </li>
              <li className="my-auto dz-plan-menu">
                {" "}
                <button type="button" className="dz-hdr-cta dz-plan-toggle" aria-expanded="false" aria-haspopup="true">
                  {" Lập kế hoạch xây dựng "}
                  <span className="dz-plan-caret" aria-hidden="true" />
                  {" "}
                </button>
                <ul className="dz-plan-drop">
                  {DZ_PLAN_DROP.map((m, i) => (
                    <li key={i}>
                      <a href={m.link} target="_blank" rel="noopener noreferrer">{m.text}</a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  )
}
