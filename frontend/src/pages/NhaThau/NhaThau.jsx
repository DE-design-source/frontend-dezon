// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-thau/ (bản gốc: html/nha-thau/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_ANCHOR_NAV, DS_MUC_ARTICLE, DS_MUC_A, DS_MUC_A_2, DS_DZNT_CT_STATS_ROW, DS_DZCT_FROW, DS_DZCT_FROW_2, DS_DZCT_FROW_3, DS_DZCT_CHILDGROUP, DS_DZCT_CHILDGROUP_2, DS_DZCT_GRID } from '../../data/nhaThauData'
import MucSpan from './components/MucSpan'
import MucArticle from './components/MucArticle'
import MucA from './components/MucA'
import MucA2 from './components/MucA2'
import DzntCtStat from './components/DzntCtStat'
import DzctChip from './components/DzctChip'
import DzctChip2 from './components/DzctChip2'
import DzctChip3 from './components/DzctChip3'
import DzctChip4 from './components/DzctChip4'
import DzctCard from './components/DzctCard'

export default function NhaThau() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{".dzct-wrap{max-width:1200px;margin:0 auto;padding:44px 16px 60px;}\n.dzct-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;}\n.dzct-card{position:relative;border:1px solid #ececec;border-radius:14px;overflow:hidden;background:#fff;text-decoration:none;transition:box-shadow .2s,transform .2s;display:block;}\n.dzct-card:hover{box-shadow:0 8px 26px rgba(0,0,0,.09);transform:translateY(-3px);}\n.dzct-cover{display:block;width:100%;padding-bottom:64%;background:#eee center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:600;color:#bbb;}\n.dzct-body{display:block;padding:13px 14px 16px;text-align:center;}\n.dzct-name{font-size:15px;font-weight:600;color:#1a1a1a;line-height:1.3;display:block;min-height:2.6em;}\n.dzct-cnt{font-size:12.5px;color:#666;margin-top:4px;display:block;}.dzct-cnt b{color:#1a1a1a;}\n.dzct-go{font-size:13px;color:#1a1a1a;font-weight:600;margin-top:9px;display:inline-block;}\n/* --- bộ 3 menu (deck UxUi S4): loại CT cha + loại CT con + thanh search --- */\n.dzct-filter{margin-bottom:26px;}\n/* deck UxUi 31/07 (rep Cao Hưng): giãn khoảng cách giữa các dòng chip rộng gấp đôi */\n.dzct-frow{display:flex;column-gap:8px;row-gap:18px;flex-wrap:wrap;margin-bottom:22px;}\n.dzct-childgroup{display:flex;column-gap:8px;row-gap:18px;flex-wrap:wrap;}\n.dzct-chip{font-size:13px;padding:7px 15px;border-radius:999px;border:1px solid #e5e5e5;background:#fff;color:#555;cursor:pointer;transition:all .15s;white-space:nowrap;}\n.dzct-chip span{color:#bbb;font-weight:600;font-size:.9em;}\n.dzct-chip:hover{border-color:#1a1a1a;color:#1a1a1a;}\n.dzct-chip.is-active{background:#1a1a1a;border-color:#1a1a1a;color:#fff;}\n.dzct-chip.is-active span{color:rgba(255,255,255,.6);}\n.dzct-chip-child{background:#f7f7f7;border-color:#f0f0f0;}\n.dzct-search{margin-top:14px;}\n.dzct-search input{width:100%;font-size:15px;padding:13px 20px;border:1px solid #e5e5e5;border-radius:999px;background:#fafafa;outline:none;transition:border-color .15s,background .15s;}\n.dzct-search input:focus{border-color:#1a1a1a;background:#fff;}\n.dzct-empty{grid-column:1/-1;text-align:center;color:#888;padding:40px 0;}\n@media(max-width:991px){.dzct-grid{grid-template-columns:repeat(3,1fr);}}\n@media(max-width:700px){.dzct-grid{grid-template-columns:repeat(2,1fr);}.dzct-frow{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;}.dzct-frow::-webkit-scrollbar{display:none}}"}</style>
      <div className="dzct-wrap">
        <div className="dz-dc dz-dc-listing">
          <main style={{ maxWidth: "1320px", margin: "0 auto", padding: "44px 24px 0" }}>
            <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 32px" }}>
              <h1 style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: "36px",
                fontWeight: "600",
                lineHeight: "1.2",
                margin: "0 0 12px",
                color: "#0A0A0A",
              }}>
                Danh sách nhà thầu
              </h1>
              <p style={{ fontSize: "16px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                Tổng hợp các đơn vị nhà thầu thi công từ dự án thực tế trên Dezon
              </p>
            </div>
            <nav id="anchor-nav" style={{
              position: "sticky",
              top: "65px",
              zIndex: "90",
              background: "#FFFFFF",
              borderBottom: "1px solid #ECECEC",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}>
              {" "}
              <span>
                {" "}
                <button data-dc-anchor="tiem-nang" style={{
                  appearance: "none",
                  border: "0",
                  background: "none",
                  padding: "14px 18px 15px",
                  whiteSpace: "nowrap",
                  marginBottom: "-1px",
                  borderBottom: "2px solid #1A1A1A",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#0A0A0A",
                  cursor: "pointer",
                }}>
                  Nhà thầu tiềm năng
                </button>
                {" "}
              </span>
              {" "}
              {DS_ANCHOR_NAV.map((item, i) => [i > 0 && ' ', <MucSpan key={i} {...item} />])}
            </nav>
            <div id="tiem-nang" style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderBottom: "1px solid #ECECEC",
              paddingBottom: "14px",
              marginBottom: "28px",
              flexWrap: "wrap",
              scrollMarginTop: "130px",
            }}>
              <h2 style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: "20px",
                fontWeight: "600",
                lineHeight: "1.2",
                margin: "0",
                color: "#0A0A0A",
              }}>
                <a className="dznt-gh" href="/nha-thau/tiem-nang/">Nhà thầu tiềm năng</a>
              </h2>
              {" "}
              <span style={{
                fontSize: "12.5px",
                fontWeight: "600",
                color: "#FFFFFF",
                background: "#0D6EFD",
                borderRadius: "9999px",
                padding: "2px 9px",
              }}>
                74
              </span>
            </div>
            <section>
              <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0 0 20px" }}>
                Danh sách nhà thầu tiềm năng dựa trên các tiêu chí đã được thẩm định từ Dezon
              </p>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, max(240px, calc((100% - 60px) / 4))), 1fr))",
                gap: "20px",
              }}>
                {DS_MUC_ARTICLE.map((item, i) => <MucArticle key={i} {...item} />)}
              </div>
              <div style={{ display: "flex", justifyContent: "center", padding: "36px 0 12px" }}>
                {" "}
                <a href="/nha-thau/tiem-nang/" style={{
                  fontFamily: "inherit",
                  fontSize: "13px",
                  color: "#555555",
                  background: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  borderRadius: "9999px",
                  padding: "10px 22px",
                  transition: "all 200ms ease",
                }} className="dcx-3">
                  Xem tất cả nhà thầu tiềm năng
                </a>
              </div>
            </section>
            <section id="nha-thau-go" style={{ paddingTop: "44px", scrollMarginTop: "130px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: "1px solid #ECECEC",
                paddingBottom: "14px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}>
                <h2 style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: "20px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                  margin: "0",
                  color: "#0A0A0A",
                }}>
                  <a className="dznt-gh" href="https://dezon.vn/nha-thau/go/">Nhà thầu gỗ</a>
                </h2>
                {" "}
                <span style={{
                  fontSize: "12.5px",
                  fontWeight: "600",
                  color: "#FFFFFF",
                  background: "#0D6EFD",
                  borderRadius: "9999px",
                  padding: "2px 9px",
                }}>
                  6
                </span>
              </div>
              <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0 0 20px" }}>
                Xưởng và đơn vị thi công nội thất gỗ, ốp tường, sàn và đồ rời theo thiết kế
              </p>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, max(280px, calc((100% - 64px) / 3))), 1fr))",
                columnGap: "32px",
                borderTop: "1px solid #ECECEC",
              }}>
                {" "}
                {DS_MUC_A.map((item, i) => [i > 0 && ' ', <MucA key={i} {...item} />])}
              </div>
              <div style={{ display: "flex", justifyContent: "center", padding: "36px 0 12px" }}>
                {" "}
                <a href="https://dezon.vn/nha-thau/go/" style={{
                  fontFamily: "inherit",
                  fontSize: "13px",
                  color: "#555555",
                  background: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  borderRadius: "9999px",
                  padding: "10px 22px",
                  transition: "all 200ms ease",
                }} className="dcx-5">
                  Xem tất cả nhà thầu gỗ
                </a>
              </div>
            </section>
            <section id="co-dien-mep" style={{ paddingTop: "44px", scrollMarginTop: "130px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: "1px solid #ECECEC",
                paddingBottom: "14px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}>
                <h2 style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: "20px",
                  fontWeight: "600",
                  lineHeight: "1.2",
                  margin: "0",
                  color: "#0A0A0A",
                }}>
                  <a className="dznt-gh" href="https://dezon.vn/nha-thau/mep/">Nhà thầu cơ điện MEP</a>
                </h2>
                {" "}
                <span style={{
                  fontSize: "12.5px",
                  fontWeight: "600",
                  color: "#FFFFFF",
                  background: "#0D6EFD",
                  borderRadius: "9999px",
                  padding: "2px 9px",
                }}>
                  7
                </span>
              </div>
              <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0 0 20px" }}>
                Đơn vị thi công hệ thống điện, nước, HVAC và phòng cháy cho dự án trên Dezon
              </p>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, max(280px, calc((100% - 64px) / 3))), 1fr))",
                columnGap: "32px",
                borderTop: "1px solid #ECECEC",
              }}>
                {" "}
                {DS_MUC_A_2.map((item, i) => [i > 0 && ' ', <MucA2 key={i} {...item} />])}
                {" "}
                <a href="https://dezon.vn/nha-thau/lgp/" style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "18px 4px",
                  borderBottom: "1px solid #ECECEC",
                  color: "#0A0A0A",
                  transition: "background 200ms ease",
                }} className="dcx-6">
                  <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                      <h3 style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: "16px",
                        fontWeight: "600",
                        lineHeight: "1.3",
                        margin: "0",
                        color: "#1A1A1A",
                      }}>
                        LGP
                      </h3>
                      {" "}
                      <span style={{ fontSize: "14px", color: "#888888" }}>Tp.Hồ Chí Minh</span>
                    </div>
                    <p style={{
                      fontSize: "14px",
                      lineHeight: "1.4",
                      color: "#555555",
                      margin: "0",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }} />
                  </div>
                  <div style={{ flex: "none", textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    {" "}
                    <strong style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: "20px",
                      fontWeight: "600",
                      lineHeight: "1.1",
                      color: "#0A0A0A",
                    }}>
                      0
                    </strong>
                    {" "}
                    <span style={{ fontSize: "12.5px", color: "#888888" }}>công trình</span>
                  </div>
                  {" "}
                  <span style={{
                    flex: "none",
                    width: "36px",
                    height: "36px",
                    borderRadius: "9999px",
                    border: "1px solid #E5E5E5",
                    display: "grid",
                    placeItems: "center",
                    color: "#0A0A0A",
                  }}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10" />
                      <path d="M9 4l4 4-4 4" />
                    </svg>
                  </span>
                  {" "}
                </a>
              </div>
              <div style={{ display: "flex", justifyContent: "center", padding: "36px 0 12px" }}>
                {" "}
                <a href="https://dezon.vn/nha-thau/mep/" style={{
                  fontFamily: "inherit",
                  fontSize: "13px",
                  color: "#555555",
                  background: "#FFFFFF",
                  border: "1px solid #E5E5E5",
                  borderRadius: "9999px",
                  padding: "10px 22px",
                  transition: "all 200ms ease",
                }} className="dcx-7">
                  Xem tất cả nhà thầu MEP
                </a>
              </div>
            </section>
            <section id="dznt-ct" aria-labelledby="dznt-ct-h">
              <div className="dznt-ct-grid">
                <div>
                  <h2 id="dznt-ct-h">
                    Nhận báo giá xây dựng,
                    <br />
                    {"nội thất từ "}
                    <em>
                      đúng nhà thầu,
                      <br />
                      đúng ngân sách
                    </em>
                  </h2>
                  <p className="dznt-ct-sub">
                    Kết nối nhà thầu phù hợp, phân tích dựa trên dữ liệu thị trường giúp giảm rủi ro, tối ưu chi phí.
                  </p>
                  <div className="dznt-ct-stats">
                    <div className="dznt-ct-stats-label">Khám phá hệ sinh thái dữ liệu</div>
                    <div className="dznt-ct-stats-row">
                      {DS_DZNT_CT_STATS_ROW.map((item, i) => <DzntCtStat key={i} {...item} />)}
                    </div>
                  </div>
                </div>
                <div className="dznt-ct-card">
                  <div id="dznt-ct-form-state">
                    {" "}
                    <span className="dznt-ct-tag">Hồ sơ dự án</span>
                    <h3>Cung cấp thông tin dự án</h3>
                    <p className="dznt-ct-hint">Đội ngũ Dezon sẽ liên hệ để tư vấn sớm nhất.</p>
                    <form id="dznt-ct-form" noValidate>
                      <div className="dznt-ct-field">
                        {" "}
                        <label htmlFor="dznt-ct-name">Họ tên</label>
                        {" "}
                        <input type="text" id="dznt-ct-name" placeholder="Tên của bạn" autoComplete="name" required />
                      </div>
                      <div className="dznt-ct-row">
                        <div className="dznt-ct-field">
                          {" "}
                          <label htmlFor="dznt-ct-phone">Số điện thoại</label>
                          {" "}
                          <input type="tel" id="dznt-ct-phone" placeholder="09xx xxx xxx" autoComplete="tel" required />
                        </div>
                        <div className="dznt-ct-field">
                          {" "}
                          <label htmlFor="dznt-ct-region">Khu vực</label>
                          <div className="dznt-ct-combo" id="dznt-ct-combo">
                            {" "}
                            <input type="text" id="dznt-ct-region" placeholder="Chọn tỉnh/TP" autoComplete="off" required />
                            {" "}
                            <input type="hidden" id="dznt-ct-region-val" />
                            <ul className="dznt-ct-list" id="dznt-ct-list" hidden>
                              <li data-value="An Giang">An Giang</li>
                              <li data-value="Bắc Ninh">Bắc Ninh</li>
                              <li data-value="Cao Bằng">Cao Bằng</li>
                              <li data-value="Cà Mau">Cà Mau</li>
                              <li data-value="TP. Cần Thơ">TP. Cần Thơ</li>
                              <li data-value="TP. Đà Nẵng">TP. Đà Nẵng</li>
                              <li data-value="Đắk Lắk">Đắk Lắk</li>
                              <li data-value="Điện Biên">Điện Biên</li>
                              <li data-value="Đồng Nai">Đồng Nai</li>
                              <li data-value="Đồng Tháp">Đồng Tháp</li>
                              <li data-value="Gia Lai">Gia Lai</li>
                              <li data-value="TP. Hà Nội">TP. Hà Nội</li>
                              <li data-value="Hà Tĩnh">Hà Tĩnh</li>
                              <li data-value="TP. Hải Phòng">TP. Hải Phòng</li>
                              <li data-value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</li>
                              <li data-value="TP. Huế">TP. Huế</li>
                              <li data-value="Hưng Yên">Hưng Yên</li>
                              <li data-value="Khánh Hòa">Khánh Hòa</li>
                              <li data-value="Lai Châu">Lai Châu</li>
                              <li data-value="Lạng Sơn">Lạng Sơn</li>
                              <li data-value="Lào Cai">Lào Cai</li>
                              <li data-value="Lâm Đồng">Lâm Đồng</li>
                              <li data-value="Nghệ An">Nghệ An</li>
                              <li data-value="Ninh Bình">Ninh Bình</li>
                              <li data-value="Phú Thọ">Phú Thọ</li>
                              <li data-value="Quảng Ngãi">Quảng Ngãi</li>
                              <li data-value="Quảng Ninh">Quảng Ninh</li>
                              <li data-value="Quảng Trị">Quảng Trị</li>
                              <li data-value="Sơn La">Sơn La</li>
                              <li data-value="Tây Ninh">Tây Ninh</li>
                              <li data-value="Thanh Hóa">Thanh Hóa</li>
                              <li data-value="Thái Nguyên">Thái Nguyên</li>
                              <li data-value="Tuyên Quang">Tuyên Quang</li>
                              <li data-value="Vĩnh Long">Vĩnh Long</li>
                              <li data-value="Khác">Khác</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="dznt-ct-field">
                        {" "}
                        <label htmlFor="dznt-ct-type">Loại công trình</label>
                        {" "}
                        <select id="dznt-ct-type" required>
                          <option value="">Chọn loại hình</option>
                          <option value="Nhà phố">Nhà phố</option>
                          <option value="Biệt thự">Biệt thự</option>
                          <option value="Căn hộ / Cải tạo nội thất">Căn hộ / Cải tạo nội thất</option>
                          <option value="Văn phòng">Văn phòng</option>
                          <option value="FnB">FnB</option>
                          <option value="Showroom">Showroom</option>
                          <option value="Toà nhà">Toà nhà</option>
                          <option value="Căn hộ dịch vụ">Căn hộ dịch vụ</option>
                          <option value="Khác">Khác</option>
                        </select>
                      </div>
                      {" "}
                      <button type="submit" className="dznt-ct-btn">Nhận báo giá từ nhà thầu phù hợp</button>
                      <p className="dznt-ct-note">Thông tin của anh/chị chỉ dùng để kết nối nhà thầu phù hợp.</p>
                    </form>
                  </div>
                  <div id="dznt-ct-done" hidden>
                    <div className="dznt-ct-stamp">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <h3>Đã ghi nhận thông tin dự án</h3>
                    <p className="dznt-ct-hint">
                      Đội ngũ Dezon đang chọn lọc nhà thầu phù hợp. Anh/chị sẽ nhận được cuộc gọi xác nhận trong hôm nay.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <style id="dznt-ct-css">{"#dznt-ct{margin:8px 0 44px;padding:36px 0 40px;border-top:1px solid #D4D4D4;font-family:'Inter Tight',system-ui,sans-serif;color:#0A0A0A}\n#dznt-ct .dznt-ct-grid{display:grid;grid-template-columns:1.3fr 0.85fr;gap:48px;align-items:center}\n#dznt-ct h2{font-size:clamp(26px,3vw,38px);font-weight:700;line-height:1.12;margin:0 0 18px;color:#0A0A0A}\n#dznt-ct h2 em{font-style:normal;color:#2A74EA}\n#dznt-ct .dznt-ct-sub{font-size:16px;line-height:1.6;color:#6B6B6B;max-width:460px;margin:0 0 28px}\n#dznt-ct .dznt-ct-stats{padding-top:22px;border-top:1px solid #E5E5E5}\n#dznt-ct .dznt-ct-stats-label{font-size:13px;font-weight:600;color:#0A0A0A;margin-bottom:14px}\n#dznt-ct .dznt-ct-stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}\n#dznt-ct .dznt-ct-stat b{display:block;font-size:26px;font-weight:700;line-height:1.1;margin-bottom:4px;color:#0A0A0A}\n#dznt-ct .dznt-ct-stat a{font-size:13.5px;font-weight:600;color:#6B6B6B;text-decoration:none}\n#dznt-ct .dznt-ct-stat a:hover{color:#2A74EA;text-decoration:underline}\n#dznt-ct .dznt-ct-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:16px;padding:28px 28px 24px;box-shadow:0 24px 48px -28px rgba(10,10,10,.28)}\n#dznt-ct .dznt-ct-tag{display:inline-block;font-size:13px;font-weight:600;color:#0A0A0A;border:1px solid #E0E0E0;padding:5px 12px;border-radius:8px;margin-bottom:14px}\n#dznt-ct .dznt-ct-card h3{font-size:21px;font-weight:700;margin:0 0 6px;color:#0A0A0A}\n#dznt-ct .dznt-ct-hint{font-size:14px;color:#6B6B6B;margin:0 0 18px}\n#dznt-ct .dznt-ct-field{margin-bottom:14px;position:relative}\n#dznt-ct .dznt-ct-field label{display:block;font-size:13px;font-weight:600;color:#0A0A0A;margin-bottom:6px}\n#dznt-ct .dznt-ct-field input,#dznt-ct .dznt-ct-field select{width:100%;height:44px;padding:0 13px;font-family:inherit;font-size:14px;color:#0A0A0A;background:#FFFFFF;border:1px solid #DCDCDC;border-radius:8px;outline:none}\n#dznt-ct .dznt-ct-field input::placeholder{color:#A3A3A6}\n#dznt-ct .dznt-ct-field input:focus,#dznt-ct .dznt-ct-field select:focus{border-color:#2A74EA;box-shadow:0 0 0 3px rgba(42,116,234,.12)}\n#dznt-ct .dznt-ct-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n#dznt-ct .dznt-ct-combo{position:relative}\n#dznt-ct .dznt-ct-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);max-height:220px;overflow:auto;margin:0;padding:6px;list-style:none;background:#FFFFFF;border:1px solid #E5E5E5;border-radius:10px;box-shadow:0 12px 28px -16px rgba(10,10,10,.35)}\n#dznt-ct .dznt-ct-list li{padding:9px 10px;border-radius:6px;font-size:14px;color:#0A0A0A;cursor:pointer}\n#dznt-ct .dznt-ct-list li[hidden]{display:none}\n#dznt-ct .dznt-ct-list li:hover,#dznt-ct .dznt-ct-list li.on{background:rgba(42,116,234,.1);color:#2A74EA}\n#dznt-ct .dznt-ct-btn{width:100%;height:46px;margin-top:4px;border:0;border-radius:8px;font-family:inherit;font-size:14.5px;font-weight:600;color:#FFFFFF;cursor:pointer;background:linear-gradient(180deg,#4F9DFF 0%,#2A74EA 100%);box-shadow:0 4px 12px rgba(42,116,234,.35),inset 0 1px 0 rgba(255,255,255,.25)}\n#dznt-ct .dznt-ct-btn[disabled]{opacity:.7;cursor:default}\n#dznt-ct .dznt-ct-note{font-size:12.5px;color:#8A8A8A;margin:12px 0 0;text-align:center}\n#dznt-ct .dznt-ct-stamp{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#FFFFFF;background:#22A06B;margin-bottom:14px}\n#dznt-ct .dznt-ct-stamp svg{width:22px;height:22px}\n@media (max-width:1000px){#dznt-ct .dznt-ct-grid{grid-template-columns:1fr;gap:28px}#dznt-ct .dznt-ct-sub{max-width:none}}\n@media (max-width:620px){#dznt-ct .dznt-ct-stats-row{grid-template-columns:1fr 1fr;gap:14px}#dznt-ct .dznt-ct-row{grid-template-columns:1fr}#dznt-ct .dznt-ct-card{padding:22px 18px 20px}}"}</style>
          </main>
        </div>
        <div id="thi-cong" style={{ scrollMarginTop: "120px" }} />
        <div className="dznt-brand-head" style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          borderBottom: "1px solid #ECECEC",
          padding: "44px 0 14px",
          marginBottom: "28px",
          flexWrap: "wrap",
          fontFamily: "'Inter Tight', system-ui, sans-serif",
        }}>
          <h2 style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: "20px",
            fontWeight: "600",
            lineHeight: "1.2",
            margin: "0",
            color: "#0A0A0A",
          }}>
            Nhà thầu thương hiệu
          </h2>
          <span style={{
            fontSize: "12.5px",
            fontWeight: "600",
            color: "#FFFFFF",
            background: "#0D6EFD",
            borderRadius: "9999px",
            padding: "2px 9px",
          }}>
            297
          </span>
        </div>
        <div className="dzct-filter" id="dzct-filter">
          <div className="dzct-frow dzct-parentrow">
            {" "}
            <a href="/nha-thau/" type="button" className="dzct-chip is-active" data-cat="">Tất cả loại công trình</a>
            {" "}
            <a href="/nha-thau/loai/nha-o/" type="button" className="dzct-chip" data-cat="nha-o" data-haschild="1">
              {"Nhà Ở "}
              <span>181</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/khach-san/" type="button" className="dzct-chip" data-cat="khach-san">
              {"Khách Sạn "}
              <span>44</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/thuong-mai-van-phong/" type="button" className="dzct-chip" data-cat="thuong-mai-van-phong" data-haschild="1">
              {"Thương Mại & Văn Phòng "}
              <span>51</span>
            </a>
            {" "}
            {DS_DZCT_FROW.map((item, i) => [i > 0 && ' ', <DzctChip key={i} {...item} />])}
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/giao-duc/" type="button" className="dzct-chip" data-cat="giao-duc" data-haschild="1">
              {"Giáo Dục "}
              <span>11</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/cai-tao/" type="button" className="dzct-chip" data-cat="cai-tao">
              {"Cải Tạo "}
              <span>3</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/thuong-mai/" type="button" className="dzct-chip" data-cat="thuong-mai">
              {"Thương Mại "}
              <span>1</span>
            </a>
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/van-hoa/" type="button" className="dzct-chip" data-cat="van-hoa" data-haschild="1">
              {"Văn Hóa "}
              <span>7</span>
            </a>
            {" "}
            {DS_DZCT_FROW_2.map((item, i) => [i > 0 && ' ', <DzctChip key={i} {...item} />])}
            {" "}
            <a href="https://dezon.vn/nha-thau/loai/suc-khoe/" type="button" className="dzct-chip" data-cat="suc-khoe" data-haschild="1">
              {"Sức Khỏe "}
              <span>1</span>
            </a>
            {" "}
            {DS_DZCT_FROW_3.map((item, i) => [i > 0 && ' ', <DzctChip2 key={i} {...item} />])}
          </div>
          <div className="dzct-frow dzct-childrow" style={{ display: "none" }}>
            <div className="dzct-childgroup" data-parent="nha-o" style={{ display: "none" }}>
              {" "}
              {DS_DZCT_CHILDGROUP.map((item, i) => [i > 0 && ' ', <DzctChip3 key={i} {...item} />])}
            </div>
            <div className="dzct-childgroup" data-parent="thuong-mai-van-phong" style={{ display: "none" }}>
              {" "}
              {DS_DZCT_CHILDGROUP_2.map((item, i) => [i > 0 && ' ', <DzctChip4 key={i} {...item} />])}
            </div>
            <div className="dzct-childgroup" data-parent="giao-duc" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/truong-dai-hoc/" type="button" className="dzct-chip dzct-chip-child" data-cat="truong-dai-hoc" data-parent="giao-duc">
                {"Trường Đại Học "}
                <span>3</span>
              </a>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/truong-hoc/" type="button" className="dzct-chip dzct-chip-child" data-cat="truong-hoc" data-parent="giao-duc">
                {"Trường học "}
                <span>1</span>
              </a>
            </div>
            <div className="dzct-childgroup" data-parent="van-hoa" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/phong-trung-bay/" type="button" className="dzct-chip dzct-chip-child" data-cat="phong-trung-bay" data-parent="van-hoa">
                {"Phòng trưng bày "}
                <span>2</span>
              </a>
            </div>
            <div className="dzct-childgroup" data-parent="suc-khoe" style={{ display: "none" }}>
              {" "}
              <a href="https://dezon.vn/nha-thau/loai/spa/" type="button" className="dzct-chip dzct-chip-child" data-cat="spa" data-parent="suc-khoe">
                {"Spa "}
                <span>1</span>
              </a>
            </div>
          </div>
          <div className="dzct-search">
            {" "}
            <input type="search" id="dzct-q" placeholder="Tìm nhà thầu theo tên..." autoComplete="off" aria-label="Tìm nhà thầu" />
          </div>
        </div>
        <div className="dzct-grid" id="dzct-grid">
          {" "}
          {DS_DZCT_GRID.map((item, i) => [i > 0 && ' ', <DzctCard key={i} {...item} />])}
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
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
      <style id="dz-ctwall-css">{"#dz-ctwall{position:fixed;inset:0;z-index:100000;display:none;\n  background:rgba(255,255,255,.72);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);}\n#dz-ctwall.is-on{display:flex;align-items:center;justify-content:center;}\n#dz-ctwall .box{width:min(420px,calc(100vw - 32px));background:#fff;border-radius:16px;\n  padding:34px 30px 30px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.22);}\n#dz-ctwall .box img{height:28px;margin-bottom:18px;}\n#dz-ctwall .box h2{margin:0 0 8px;font-size:20px;font-weight:700;color:#111;}\n#dz-ctwall .box p{margin:0 0 22px;font-size:14.5px;line-height:1.55;color:#666;}\n#dz-ctwall .box a{display:block;padding:13px;border-radius:9px;background:#0A0A0A;color:#fff;\n  font-size:15px;font-weight:600;text-decoration:none;}\n#dz-ctwall .box a:hover{background:#000;}\n#dz-ctwall .box .sub{margin:14px 0 0;font-size:12.5px;color:#999;}\n#dz-ctwall .box{position:relative;}\n#dz-ctwall .dz-ctwall-x{position:absolute;top:10px;right:10px;width:32px;height:32px;padding:0;\n  border:0;border-radius:50%;background:transparent;color:#9aa0a6;font-size:22px;line-height:32px;\n  cursor:pointer;display:flex;align-items:center;justify-content:center;}\n#dz-ctwall .dz-ctwall-x:hover{background:#f1f3f4;color:#111;}\n#dz-ctwall .dz-ctwall-x:focus-visible{outline:2px solid #0A0A0A;outline-offset:2px;}\nhtml.dz-ctwall-lock,body.dz-ctwall-lock{overflow:hidden!important;}"}</style>
      <div id="dz-ctwall" role="dialog" aria-modal="true" aria-labelledby="dz-ctwall-title">
        <div className="box">
          {" "}
          <button type="button" className="dz-ctwall-x" aria-label="Đóng">×</button>
          {" "}
          <noscript />
          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/03/Dezon-2026-SVG-black.svg" alt="Dezon" />
          <h2 id="dz-ctwall-title">Đăng nhập để xem tiếp</h2>
          <p>
            Hồ sơ nhà thầu là dữ liệu dành cho thành viên Dezon. Đăng nhập miễn phí để xem đầy đủ năng lực, dự án đã thực hiện và thông tin liên hệ.
          </p>
          {" "}
          <a href={"/?trigger_sso=1&return_after="} data-sso-base={"/?trigger_sso=1&return_after="} rel="nofollow">
            Đăng nhập / Tạo tài khoản
          </a>
          <p className="sub">Miễn phí · đăng nhập bằng Google</p>
        </div>
      </div>
    </PageShell>
  )
}
