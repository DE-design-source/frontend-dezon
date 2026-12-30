// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Footer site chính.
import { useNav } from '../../hooks/useNav'
import { SOCIAL, MENU_HO_TRO, MENU_CONG_TY, MENU_PHAP_LY, MENU_DOI_TAC } from '../../data/navigation'

export default function Footer() {
  const { navClass, ariaCurrent } = useNav()
  return (
    <footer id="footer_site">
      <style>{"#footer_site .foot_content .social-ft{display:flex;gap:14px;list-style:none;padding:0;margin:12px 0 0;flex-wrap:wrap}\n#footer_site .foot_content .social-ft li{margin:0}\n#footer_site .foot_content .social-ft img{width:22px;height:22px;object-fit:contain;filter:brightness(0) invert(1);opacity:.85;transition:opacity .2s}\n#footer_site .foot_content .social-ft svg{width:21px;height:21px;fill:#fff;opacity:.85;transition:opacity .2s;display:block}\n#footer_site .foot_content .social-ft a:hover svg{opacity:1}\n#footer_site .foot_content .social-ft a:hover img{opacity:1}"}</style>
      <div className="foot_content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              {" "}
              <a href="" className="logo_ft">
                {" "}
                <noscript />
                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/03/Dezon-2026-SVG-white.svg" className="lazyload img-fluid" alt="" />
                {" "}
              </a>
              <div className="slogan fs-16 mb-2">{" Design and build data zone"}</div>
              <div className="slogan fs-16 mb-2">
                {" Hotline: "}
                <a href="tel:0935489789" className="text-decoration-none text-white">0935489789</a>
              </div>
              <div className="slogan fs-16 mb-2">
                {" Email: "}
                <a href={"https://mail.google.com/mail/?view=cm&to=support@dezon.vn"} target="_blank" className="text-decoration-none text-white">
                  support@dezon.vn
                </a>
              </div>
              <ul className="social social-ft mt-2">
                {SOCIAL.map((m, i) => (
                  <li key={i}>
                    <a className="dz-social-link" target="_blank" rel="noopener" href={m.link}>
                      <svg viewBox="0 0 24 24">
                        <path d={m.d} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-8">
              <div className="row">
                <div className="col-lg-3 col-6">
                  <h4 className="fs-16 fw-medium">Hỗ trợ</h4>
                  <ul id="menu-ho-tro" className="fs-18">
                    {MENU_HO_TRO.map((m, i) => (
                      <li key={i} id={m.id} className={navClass(m.className, m.link)}>
                        <a href={m.link} aria-current={ariaCurrent(m.className, m.link)}>{m.menuItem}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-3 col-6">
                  <h4 className="fs-16 fw-medium">Công ty</h4>
                  <ul id="menu-cong-ty" className="fs-18">
                    {MENU_CONG_TY.map((m, i) => (
                      <li key={i} id={m.id} className={navClass(m.className, m.link)}>
                        <a href={m.link} aria-current={ariaCurrent(m.className, m.link)}>{m.menuItem}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-3 col-6">
                  <h4 className="fs-16 fw-medium">Pháp lý</h4>
                  <ul id="menu-phap-ly" className="fs-18">
                    {MENU_PHAP_LY.map((m, i) => (
                      <li key={i} id={m.id} className={navClass(m.className, m.link)}>
                        <a href={m.link} aria-current={ariaCurrent(m.className, m.link)}>{m.menuItem}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-3 col-6">
                  <h4 className="fs-16 fw-medium">
                    <a href="/business/" style={{ color: "inherit", textDecoration: "none" }}>Giải pháp kinh doanh</a>
                  </h4>
                  <ul id="menu-doi-tac" className="fs-18">
                    {MENU_DOI_TAC.map((m, i) => (
                      <li key={i} id={m.id} className={navClass(m.className, m.link)}>
                        <a href={m.link} aria-current={ariaCurrent(m.className, m.link)}>{m.menuItem}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="foot_end">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-auto">
              <div className="copyright fs-16">{" © 2026 Dezon. All rights reserved."}</div>
            </div>
            <div className="col-auto">
              <div className="dz-company" style={{ fontSize: "13px", color: "#6b6b6b", lineHeight: "1.5" }}>
                Công ty TNHH Dezon – MST 0319555775 – 59 Huỳnh Văn Bánh, P. Phú Nhuận, TP.HCM
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
