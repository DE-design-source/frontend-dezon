// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /studio/ (bản gốc: html/studio/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_LI, DS_MUC_LI_2, DS_PARTNER_LIST_CONTAINER, DS_PARTNER_LIST_CONTAINER_2, DS_PARTNER_LIST_CONTAINER_3 } from '../../data/studioData'
import MucLi8 from '../../components/ui/MucLi8'
import MucLi15 from './components/MucLi15'
import DzstCard from './components/DzstCard'
import DzstCard2 from './components/DzstCard2'
import DzstCard3 from './components/DzstCard3'

export default function Studio() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="expert_page">
        <h1 id="partner-page-title" className="fs-48 fw-semibold text-center mt-5 mb-3">
          Danh sách chuyên gia và văn phòng thiết kế tại Việt Nam
        </h1>
        <div className="decox_project" style={{ paddingBottom: "0" }}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="menu_cate mb-2">
                  <ul>
                    {DS_MUC_LI.map((item, i) => <MucLi8 key={i} {...item} />)}
                  </ul>
                </div>
                <div className="menu_cate mb-3">
                  <ul>
                    <li className="active">
                      <a href="/studio/">Tất cả khu vực</a>
                    </li>
                    {DS_MUC_LI_2.map((item, i) => <MucLi15 key={i} {...item} />)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-1 explore_form">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <form role="search" method="get" id="studio-search-form" action="/studio/">
                  <div className="input-group">
                    {" "}
                    <input type="search" className="form-control" placeholder="Khám phá..." defaultValue="" name="s" autoComplete="off" />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="advise_partner">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="advise_list" id="partner-list-container">
                  <style>{"#partner-list-container{display:grid !important;grid-template-columns:repeat(3,1fr);gap:16px;}\n#partner-list-container > #partner-pagination-container{grid-column:1/-1;}\n#partner-list-container .advise_action{grid-column:1/-1;margin:0;}\n.dzst-card{position:relative;border:1px solid #ececec;border-radius:14px;overflow:hidden;background:#fff;transition:box-shadow .2s,transform .2s;}\n.dzst-card:hover{box-shadow:0 8px 26px rgba(0,0,0,.09);transform:translateY(-3px);}\n.dzst-card .dz-ent-heart{position:absolute;top:10px;right:10px;z-index:3;}\n.dzst-pin{position:absolute;top:10px;left:10px;z-index:3;background:#1a1a1a;color:#fff;font-size:11px;font-weight:600;line-height:1.6;padding:2px 10px;border-radius:20px;box-shadow:0 2px 8px rgba(0,0,0,.18);}\n.dzst-link{display:block;text-decoration:none;}\n.dzst-cover{display:block;width:100%;padding-bottom:58%;background:#eee center/cover no-repeat;}\n.dzst-body{display:block;padding:0 14px 16px;text-align:center;}\n.dzst-logo{width:64px;height:64px;border-radius:50%;background:#f3f3f3 center/cover no-repeat;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.12);margin:-40px auto 8px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:600;color:#999;position:relative;z-index:1;}\n.dzst-name{font-size:15px;font-weight:600;color:#1a1a1a;line-height:1.3;display:block;}\n.dzst-tag{font-size:11px;background:#f0f0f0;color:#666;padding:1px 8px;border-radius:20px;margin-left:5px;vertical-align:middle;}\n.dzst-loc{font-size:12.5px;color:#999;margin-top:4px;display:block;}\n.dzst-cnt{font-size:12.5px;color:#666;margin-top:5px;display:block;}.dzst-cnt b{color:#1a1a1a;}\n.dzst-go{font-size:13px;color:#1a1a1a;font-weight:600;margin-top:9px;display:inline-block;}\n@media(max-width:991px){#partner-list-container{grid-template-columns:repeat(2,1fr);}}\n@media(max-width:600px){#partner-list-container{grid-template-columns:1fr;}}"}</style>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/12/MAS-Architecture-Workshop-logo-720x720.jpg" data-fav-title="MAS Architecture" data-fav-url="https://dezon.vn/studio/mas-architecture-vietnam/" data-fav-thumb="/wp-content/uploads/2025/12/MAS-Architecture-Workshop-logo-720x720.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <span className="dzst-pin">Podcast</span>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/mas-architecture-vietnam/" title="MAS Architecture">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/11/1688366807365XIGB4539ts2_copy_rs-scaled-1-1024x570.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title={"KA&P Villa"} data-cat="Biệt Thự" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/11/42-BACH-DANG-DA-NANG00001267-copy-s-scaled-1-1024x602.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="G Loft" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/10/maxresdefault-1-1-1024x576.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="STELLA Residence" data-cat="Khách Sạn" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/10/DeSoie05-scaled-1-1024x576.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="DE SOIE" data-cat="Khách Sạn" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/MCHU-Villa-1-1024x581.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="MCHU Villa" data-cat="Biệt Thự" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">{"KA&P Villa"}</span>
                          {" "}
                          <span className="dzst-meta-cat">Biệt Thự</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/12/MAS-Architecture-Workshop-logo-720x720.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">MAS Architecture</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>7</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/11/tho-A-720x720.png" data-fav-title="atelier tho.A" data-fav-url="https://dezon.vn/studio/atelier-tho-a/" data-fav-thumb="/wp-content/uploads/2025/11/tho-A-720x720.png" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/atelier-tho-a/" title="atelier tho.A">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/10/12-4-1024x576.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà hàng Nước" data-cat="Nhà Hàng" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/1-1-1-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="THE PINK BOUTIQUE" data-cat="Khách Sạn" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/Orange-House-2-1024x768.jpeg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Orange House" data-cat="Biệt Thự" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/twin-1-1024x576.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="TWIN" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/11/dom-ino-banner-2-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Dom-Ino Hub" data-cat="Cải Tạo" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Nhà hàng Nước</span>
                          {" "}
                          <span className="dzst-meta-cat">Nhà Hàng</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/11/tho-A-720x720.png" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">atelier tho.A</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>5</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2026/05/302092121_570172881561308_6125371160806235363_n.png" data-fav-title="Converarchi" data-fav-url="https://dezon.vn/studio/converarchi/" data-fav-thumb="/wp-content/uploads/2026/05/302092121_570172881561308_6125371160806235363_n.png" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <span className="dzst-pin">Podcast</span>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/converarchi/" title="Converarchi">
                      {" "}
                      <span className="lazyload dzst-cover" data-bg="/wp-content/uploads/2026/05/04-scaled.jpg" style={{
                        backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                      }} />
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2026/05/302092121_570172881561308_6125371160806235363_n.png" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">Converarchi</span>
                        {" "}
                        <span className="dzst-loc">📍 Hà Nội</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>1</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/11/20260121-121640.jpg" data-fav-title="Decox" data-fav-url="https://dezon.vn/studio/decox/" data-fav-thumb="/wp-content/uploads/2025/11/20260121-121640.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/decox/" title="Decox">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/10/70-1024x547.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Duplex Diamond Island" data-cat="Duplex" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/07/image-74-1024x768.png" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà mẫu Monrei Saigon" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/07/3-min-3-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Modern Tropical Villa" data-cat="Biệt Thự" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/07/Sadora-Sala-5-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Sadora Sala" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/Classia-Khang-dien-6-1024x819.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Chị Hồng – Classia Khang Điền" data-cat="Căn Hộ" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Duplex Diamond Island</span>
                          {" "}
                          <span className="dzst-meta-cat">Duplex</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/11/20260121-121640.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">Decox</span>
                        {" "}
                        <span className="dzst-loc">📍 Hà Nội</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>25</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/12/Story-Architecture-logo-720x491.jpg" data-fav-title="Story Architecture" data-fav-url="https://dezon.vn/studio/story-architecture/" data-fav-thumb="/wp-content/uploads/2025/12/Story-Architecture-logo-720x491.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/story-architecture/" title="Story Architecture">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/06/Vesp-House-6-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Vesp House" data-cat="Biệt Thự" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/03/nha-anh-kien4banner2-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Anh Kiên" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/01/481011192_674595141895800_5959446764565948633_n-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Connect Villa" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/12/nha-anh-bao-giai-phap-thiet-ke-tinh-te-cho-gia-dinh-tre-voi-ba-con-nho-story-architecture_14-1024x700.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Anh Bảo: Giải pháp thiết kế tinh tế cho gia đình trẻ với ba con nhỏ" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/12/tram-huong-house-giai-phap-to-chuc-khong-gian-kep-trong-nha-o-do-thi-story-architecture_3-1-1024x682.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Trầm Hương House: Giải pháp tổ chức không gian kép trong nhà ở đô thị" data-cat="Nhà Phố" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Vesp House</span>
                          {" "}
                          <span className="dzst-meta-cat">Biệt Thự</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/12/Story-Architecture-logo-720x491.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">Story Architecture</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>17</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/11/vtn-artchitectslogo-720x279.png" data-fav-title="Vo Trong Nghia Artchitects" data-fav-url="https://dezon.vn/studio/vtn-artchitects/" data-fav-thumb="/wp-content/uploads/2025/11/vtn-artchitectslogo-720x279.png" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/vtn-artchitects/" title="Vo Trong Nghia Artchitects">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/07/casamia-1-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Casamia Hội An" data-cat="" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/ha-long-villa-21-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Hạ Long Villa" data-cat="Biệt Thự" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/Vedana-Resort-10-1024x575.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Vedana Resort" data-cat="Du Lịch" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/05/DHP7822-1-1024x684.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Avatar Hotel" data-cat="Khách Sạn" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/03/Chicland-HotelDJI_0025Dbanner1-1024x575.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Chicland Hotel" data-cat="Khách Sạn" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Casamia Hội An</span>
                          {" "}
                          <span className="dzst-meta-cat" style={{ display: "none" }} />
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/11/vtn-artchitectslogo-720x279.png" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">Vo Trong Nghia Artchitects</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>14</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  {DS_PARTNER_LIST_CONTAINER.map((item, i) => <DzstCard key={i} {...item} />)}
                  {DS_PARTNER_LIST_CONTAINER_2.map((item, i) => <DzstCard2 key={i} {...item} />)}
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/11/ad-plus-studio-logo-720x720.jpg" data-fav-title="AD+ studio" data-fav-url="https://dezon.vn/studio/adstudio/" data-fav-thumb="/wp-content/uploads/2025/11/ad-plus-studio-logo-720x720.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/adstudio/" title="AD+ studio">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2025/11/22_DSCF0099_SHOP-banner-5-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Quanh Sân" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/03/473422565_1117538119751588_6499209438351838755_n-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Xoay" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/11/06-dhs04988-edit-asidone-banner-1-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Lồng Hẻm Residence" data-cat="Nhà Phố" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/12/hideaway-apartment-can-ho-hien-dai-duoc-cai-tao-tu-bon-can-nha-pho-lien-ke-adstudio_3.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Hideaway Apartment" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/03/158403046_3935333209822834_6049702729909969647_n-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà Triền Dốc" data-cat="Nhà Phố" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Nhà Quanh Sân</span>
                          {" "}
                          <span className="dzst-meta-cat">Nhà Phố</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/11/ad-plus-studio-logo-720x720.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">AD+ studio</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>11</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/11/lehouse.jpg" data-fav-title="Le house" data-fav-url="https://dezon.vn/studio/le-house/" data-fav-thumb="/wp-content/uploads/2025/11/lehouse.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/le-house/" title="Le house">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/06/1-13-1024x692.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Japanese Kawasei Restaurant" data-cat="Nhà Hàng" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/05/Lepine-House-2-1024x772.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Lepine House" data-cat="Du Lịch" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/01/L2-LANDMARK-LE-HOUSE-MA-HOUSING-24-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Penthouse Ecopark" data-cat="Penthouse" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2025/11/Ecopark-Penthouse-Lehouse3691-banner-1-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Căn hộ Penthouse Ecopark" data-cat="Penthouse" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2020/11/Nap-Am-Homestay-TRC_0045.jpg-1024x682.webp" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nap Am Homestay" data-cat="Home Stay" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Japanese Kawasei Restaurant</span>
                          {" "}
                          <span className="dzst-meta-cat">Nhà Hàng</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/11/lehouse.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">Le house</span>
                        {" "}
                        <span className="dzst-loc">📍 Hồ Chí Minh</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>11</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  <div className="dzst-card">
                    {" "}
                    <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="studio" data-fav-img="/wp-content/uploads/2025/12/Nest-Housea-58-720x480.jpg" data-fav-title="QBI Corp" data-fav-url="https://dezon.vn/studio/qbi-corp/" data-fav-thumb="/wp-content/uploads/2025/12/Nest-Housea-58-720x480.jpg" aria-label="Yêu thích">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    {" "}
                    <a className="dzst-link" href="https://dezon.vn/studio/qbi-corp/" title="QBI Corp">
                      {" "}
                      <span className="dzst-cover" data-slides="1">
                        {" "}
                        <span className="dzst-slides">
                          {" "}
                          <span className="lazyload dzst-slide is-on" data-bg="/wp-content/uploads/2026/07/image-209.png" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Căn Hộ Chung Cư Vinhomes Royal City" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/a-by-tung-2-1024x683.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Nhà hàng Å by TUNG" data-cat="Nhà Hàng" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/hat-tieu-1-1024x683.webp" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Căn hộ “Hạt Tiêu”" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/Vinhomes-Royal-City-3-1024x678.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Vinhomes Royal City" data-cat="Căn Hộ" />
                          {" "}
                          <span className="lazyload dzst-slide" data-bg="/wp-content/uploads/2026/06/Royal-City-Hanoi-1-1024x491.jpg" style={{
                            backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                          }} data-title="Royal City Hanoi" data-cat="Căn Hộ" />
                          {" "}
                        </span>
                        {" "}
                        <button type="button" className="dzst-nav prev" aria-label="Dự án trước">‹</button>
                        {" "}
                        <button type="button" className="dzst-nav next" aria-label="Dự án sau">›</button>
                        {" "}
                        <span className="dzst-meta">
                          {" "}
                          <span className="dzst-meta-title">Căn Hộ Chung Cư Vinhomes Royal City</span>
                          {" "}
                          <span className="dzst-meta-cat">Căn Hộ</span>
                          {" "}
                        </span>
                        {" "}
                        <span className="dzst-dots">
                          {" "}
                          <span className="dzst-dot is-on" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          <span className="dzst-dot" />
                          {" "}
                        </span>
                        {" "}
                      </span>
                      {" "}
                      <span className="dzst-body">
                        {" "}
                        <span className="lazyload dzst-logo" data-bg="/wp-content/uploads/2025/12/Nest-Housea-58-720x480.jpg" style={{
                          backgroundImage: "url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20500%20300%22%3E%3C/svg%3E)",
                        }} />
                        {" "}
                        <span className="dzst-name">QBI Corp</span>
                        {" "}
                        <span className="dzst-cnt">
                          <b>9</b>
                          {" công trình"}
                        </span>
                        {" "}
                        <span className="dzst-go">Xem hồ sơ →</span>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </div>
                  {DS_PARTNER_LIST_CONTAINER_3.map((item, i) => <DzstCard3 key={i} {...item} />)}
                  <div id="partner-pagination-container">
                    <div className="j_paging mt-4">
                      <div className="wp-pagenavi" role="navigation">
                        <span aria-current="page" className="page larger current">1</span>
                        {" "}
                        <a className="page larger" href="https://dezon.vn/studio/page/2/">2</a>
                        {" "}
                        <a className="page larger" href="https://dezon.vn/studio/page/3/">3</a>
                        {" "}
                        <span className="page larger dots">…</span>
                        {" "}
                        <a className="page larger" href="https://dezon.vn/studio/page/81/">81</a>
                        {" "}
                        <a className="nextpostslink" href="https://dezon.vn/studio/page/2/">
                          <noscript />
                          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="decox_planning" className="decox_planning">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="content_center">
                  <div className="row justify-content-center">
                    <div className="col-xxl-6 col-lg-8">
                      <div className="text-center">
                        <div className="mb-3">
                          {" "}
                          <span className="btn btn-black">{"Design & Build Planning"}</span>
                        </div>
                        <h3 className="fs-36 fw-semibold mb-3 cl-gray900">{" Từng bước lập kế hoạch cho dự án"}</h3>
                        <form id="planning-form">
                          <div className="input-group">
                            {" "}
                            <input type="text" className="form-control" name="contact_info" placeholder="Mọi thứ bắt đầu từ một cuộc trò chuyện" required />
                            {" "}
                            <input type="submit" className="btn btn-fullblack fs-18 fw-medium" value="Bắt đầu" />
                          </div>
                        </form>
                        <div id="form-message" style={{ marginTop: "15px", fontWeight: "500" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal fade product-quickview-modal" id="productQuickViewModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content">
              {" "}
              <button type="button" className="btn-close-custom" data-bs-dismiss="modal" aria-label="Close">X</button>
              <div className="qv-breadcrumb fs-12" id="qv-breadcrumb" />
              <div className="modal-body" id="qv-modal-body">
                <div className="text-center py-5">
                  <div className="spinner-border text-dark" role="status">
                    {" "}
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              </div>
              <div className="qv-footer text-center py-2">
                {" "}
                <a href="#" id="qv-view-detail" className="fs-18 text-dark text-decoration-none">Xem chi tiết</a>
              </div>
            </div>
          </div>
        </div>
        <div id="video-popup-overlay" className="video-popup">
          <div className="video-popup-content">
            {" "}
            <span className="video-popup-close">×</span>
            <div className="video-popup-iframe-wrapper">
              {" "}
              <iframe id="youtube-player-iframe" data-dz-raw-src="" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          </div>
        </div>
        <Footer />
        <div id="decox-gemini-widget">
          {" "}
          <a href="/planning/" target="_blank" id="decox-chat-toggle" className="mode-dark" style={{ textDecoration: "none" }}>
            {" "}
            <span className="toggle-text">Ask Dezon</span>
            {" "}
          </a>
        </div>
        <noscript />
        <div id="dz-acctpop" className="dz-acctpop" role="dialog" aria-modal="true" aria-labelledby="dz-acctpop-title" hidden>
          <div className="dz-acctpop__overlay" data-dz-acctpop-close="" />
          <div className="dz-acctpop__card" role="document">
            {" "}
            <button type="button" className="dz-acctpop__close" aria-label="Đóng" data-dz-acctpop-close="">×</button>
            <div className="dz-acctpop__logo">
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20118%2026%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="Dezon" width="118" height="26" />
            </div>
            <h3 id="dz-acctpop-title" className="dz-acctpop__title">Tạo tài khoản miễn phí</h3>
            <p className="dz-acctpop__desc">Lưu ý tưởng, nhận báo giá, và kết nối đến các chuyên gia, nhà cung cấp.</p>
            {" "}
            <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fstudio%2F"} data-dz-acctpop-go="">
              Tạo tài khoản miễn phí
            </a>
            <div className="dz-acctpop__login">
              {"Đã có tài khoản? "}
              <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fstudio%2F"} rel="nofollow" data-dz-acctpop-go="">
                Đăng nhập
              </a>
            </div>
          </div>
        </div>
        <style>{".dz-acctpop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}\n.dz-acctpop[hidden]{display:none;}\n.dz-acctpop__overlay{position:absolute;inset:0;background:rgba(10,10,10,.55);opacity:0;transition:opacity .25s ease;}\n.dz-acctpop__card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease;font-family:inherit;}\n.dz-acctpop.is-open .dz-acctpop__overlay{opacity:1;}\n.dz-acctpop.is-open .dz-acctpop__card{transform:none;opacity:1;}\n.dz-acctpop__close{position:absolute;top:12px;right:16px;border:0;background:transparent;font-size:26px;line-height:1;color:#9a9a9a;cursor:pointer;padding:4px;}\n.dz-acctpop__close:hover{color:#0a0a0a;}\n/* Logo GỐC Dezon (SVG) thay vì chữ \"DEZON\" — deck UxUi S13 */\n.dz-acctpop__logo{margin-bottom:18px;line-height:0;}\n.dz-acctpop__logo img{height:26px;width:auto;display:inline-block;}\n.dz-acctpop__title{font-size:22px;font-weight:700;color:#0a0a0a;margin:0 0 10px;}\n.dz-acctpop__desc{font-size:15px;line-height:1.5;color:#555;margin:0 0 22px;}\n.dz-acctpop__cta{display:block;width:100%;background:#0a0a0a;color:#fff;font-weight:600;font-size:16px;padding:13px 16px;border-radius:999px;text-decoration:none;transition:background .2s ease;}\n.dz-acctpop__cta:hover{background:#000;color:#fff;}\n.dz-acctpop__login{margin-top:16px;font-size:14px;color:#555;}\n.dz-acctpop__login a{color:#0a0a0a;font-weight:600;text-decoration:underline;}\n@media (max-width:420px){.dz-acctpop__card{padding:30px 22px 24px;}}\n/* 28/10: trên điện thoại hộp giữa màn che gần hết nội dung (màn 375px, hộp rộng tới 420px).\n   Đổi thành DẢI DƯỚI ĐÁY: nội dung phía trên vẫn đọc được, lớp mờ nhạt hơn và không chặn\n   thao tác. Giữ nguyên kiểu hộp giữa màn trên máy tính. */\n@media (max-width:640px){\n  .dz-acctpop{align-items:flex-end;padding:0;}\n  .dz-acctpop__overlay{background:rgba(10,10,10,.22);pointer-events:none;}\n  .dz-acctpop__card{max-width:none;border-radius:18px 18px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));\n    text-align:left;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(100%);}\n  .dz-acctpop.is-open .dz-acctpop__card{transform:none;}\n  .dz-acctpop__logo{margin-bottom:10px;}\n  .dz-acctpop__logo img{height:22px;}\n  .dz-acctpop__title{font-size:18px;margin:0 0 6px;}\n  .dz-acctpop__desc{font-size:14px;margin:0 0 14px;}\n  .dz-acctpop__cta{padding:12px 16px;font-size:15px;}\n  .dz-acctpop__login{margin-top:10px;font-size:13px;}\n  .dz-acctpop__close{top:10px;right:12px;font-size:24px;}\n}"}</style>
        <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
        <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
        <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
        <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
      </div>
    </PageShell>
  )
}
