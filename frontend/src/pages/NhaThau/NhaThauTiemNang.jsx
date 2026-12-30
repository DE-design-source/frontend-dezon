// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /nha-thau/tiem-nang/ (bản gốc: html/nha-thau/tiem-nang/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_BUTTON, DS_MUC_ARTICLE, DS_MUC_ARTICLE_2, DS_MUC_ARTICLE_3, DS_MUC_ARTICLE_4, DS_MUC_ARTICLE_5, DS_MUC_ARTICLE_6, DS_MUC_ARTICLE_7, DS_MUC_ARTICLE_8, DS_MUC_ARTICLE_9, DS_DZNT_PCARD } from '../../data/nhaThauTiemNangData'
import MucButton from './components/MucButton'
import MucArticle2 from './components/MucArticle2'
import MucArticle3 from './components/MucArticle3'
import MucArticle4 from './components/MucArticle4'
import MucArticle5 from './components/MucArticle5'
import MucArticle6 from './components/MucArticle6'
import MucArticle7 from './components/MucArticle7'
import MucArticle8 from './components/MucArticle8'
import MucArticle9 from './components/MucArticle9'
import DzntPcard from './components/DzntPcard'

export default function NhaThauTiemNang() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="dz-dc dz-dc-group">
        <main style={{ maxWidth: "1320px", margin: "0 auto", padding: "32px 24px 0" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            color: "#888888",
            marginBottom: "28px",
          }}>
            {" "}
            <a href="/nha-thau/" style={{ color: "#666666" }}>Danh sách nhà thầu</a>
            {" "}
            <span>/</span>
            {" "}
            <span style={{ color: "#0A0A0A", fontWeight: "500" }}>Nhà thầu tiềm năng</span>
          </div>
          <div style={{ maxWidth: "760px", margin: "0 0 28px" }}>
            <h1 style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: "36px",
              fontWeight: "700",
              lineHeight: "1.2",
              margin: "0 0 12px",
              color: "#0A0A0A",
            }}>
              Nhà thầu tiềm năng
            </h1>
            <p style={{ fontSize: "16px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
              Danh sách nhà thầu tiềm năng dựa trên các tiêu chí đã được thẩm định từ Dezon
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
            {" "}
            <button data-dc-tag="" style={{
              appearance: "none",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: "500",
              color: "#FFFFFF",
              background: "#1A1A1A",
              border: "1px solid #1A1A1A",
              borderRadius: "9999px",
              padding: "8px 16px",
              cursor: "pointer",
            }}>
              Tất cả chuyên môn
            </button>
            {" "}
            {DS_MUC_BUTTON.map((item, i) => [i > 0 && ' ', <MucButton key={i} {...item} />])}
          </div>
          {" "}
          <input type="text" placeholder="Tìm nhà thầu theo tên..." defaultValue="" data-dc-change="onQuery" style={{
            width: "100%",
            boxSizing: "border-box",
            background: "#F5F5F5",
            border: "1px solid #ECECEC",
            borderRadius: "9999px",
            padding: "14px 24px",
            fontSize: "15px",
            color: "#666666",
            marginBottom: "28px",
          }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
            {DS_MUC_ARTICLE.map((item, i) => <MucArticle2 key={i} {...item} />)}
            <article data-card="" data-name="thiên hưng" data-tags="nhà phố|biệt thự" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/thien-hung/" aria-label="Thiên Hưng" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/thien-hung/RPJQbHgSaoh9iNxkbBmldjwR.jpg" alt="Công trình thực tế Thiên Hưng" loading="lazy" decoding="async" />
                {" "}
                <span data-verified="" style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#0D6EFD",
                  background: "#FFFFFF",
                  borderRadius: "9999px",
                  padding: "4px 12px",
                  whiteSpace: "nowrap",
                  opacity: "0",
                  transform: "translateY(-4px)",
                  transition: "opacity 200ms ease-out, transform 200ms ease-out",
                }}>
                  Đề xuất
                </span>
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/thien-hung/">Thiên Hưng</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP Hà Nội · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>6</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>7</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    biệt thự
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/thien-hung/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_2.map((item, i) => <MucArticle3 key={i} {...item} />)}
            {DS_MUC_ARTICLE_3.map((item, i) => <MucArticle4 key={i} {...item} />)}
            <article data-card="" data-name="h77cons" data-tags="" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/h77cons/" aria-label="H77Cons" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/h77cons/IQwnbytXuomBclxhZQglEy7H.jpg" alt="Công trình thực tế H77Cons" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/h77cons/">H77Cons</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP. Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>3</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>7</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }} />
                {" "}
                <a href="https://dezon.vn/nha-thau/h77cons/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="huland" data-tags="nhà phố|biệt thự|văn phòng" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/huland/" aria-label="Huland" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/huland/DF1Zb6ggtoTQfZx6tKsl3JZ5.jpg" alt="Công trình thực tế Huland" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/huland/">Huland</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"Mai Hiên Đông Anh Hà nội · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>3</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>4</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Văn phòng
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/huland/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="hồng thái" data-tags="nhà phố|biệt thự" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/hong-thai/" aria-label="Hồng Thái" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/hong-thai/FPL8bADbwo7TIbxmYchlkLnW.jpg" alt="Công trình thực tế Hồng Thái" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/hong-thai/">Hồng Thái</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"Thành phố Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>2</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>20</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    biệt thự
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/hong-thai/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_4.map((item, i) => <MucArticle5 key={i} {...item} />)}
            <article data-card="" data-name="lê anh sky" data-tags="" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/le-anh-sky/" aria-label="Lê Anh Sky" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/le-anh-sky/HilBbmEwSoG9TMxMh5pli6yz.jpg" alt="Công trình thực tế Lê Anh Sky" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/le-anh-sky/">Lê Anh Sky</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP.Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>2</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>12</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }} />
                {" "}
                <a href="https://dezon.vn/nha-thau/le-anh-sky/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_5.map((item, i) => <MucArticle6 key={i} {...item} />)}
            <article data-card="" data-name="hoàng giang" data-tags="nhà phố|biệt thự|căn hộ" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/hoang-giang/" aria-label="Hoàng Giang" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/hoang-giang/Fbnlb9WTNoFUFRx4DNul9iy3.jpg" alt="Công trình thực tế Hoàng Giang" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/hoang-giang/">Hoàng Giang</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP. Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>2</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>9</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Căn hộ
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/hoang-giang/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="ttpcons" data-tags="nhà phố|biệt thự|căn hộ" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/ttpcons/" aria-label="TTPCons" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/ttpcons/VqIJbluzconQuVxaLPOlFps0.jpg" alt="Công trình thực tế TTPCons" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/ttpcons/">TTPCons</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP. Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>2</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>8</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Căn hộ
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/ttpcons/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="thiết công" data-tags="nhà phố|biệt thự" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/thiet-cong/" aria-label="Thiết Công" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/thiet-cong/XFSMb34iroZCYmx9ZMjlXc8q.jpg" alt="Công trình thực tế Thiết Công" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/thiet-cong/">Thiết Công</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP.HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>2</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>6</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/thiet-cong/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="tân vinh phúc" data-tags="nhà phố|biệt thự|nhà xưởng công nghiệp" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/tan-vinh-phuc/" aria-label="Tân Vinh Phúc" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/tan-vinh-phuc/JxXwbp92ioLHnOxyGqWlG6HO.jpg" alt="Công trình thực tế Tân Vinh Phúc" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/tan-vinh-phuc/">Tân Vinh Phúc</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>22</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà xưởng công nghiệp
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/tan-vinh-phuc/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="an bảo khang" data-tags="nhà phố|biệt thự" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/an-bao-khang/" aria-label="An Bảo Khang" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/an-bao-khang/Hjk8bfBm2oOCbkxI3VplYZze.jpg" alt="Công trình thực tế An Bảo Khang" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/an-bao-khang/">An Bảo Khang</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP.HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>14</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    biệt thự
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/an-bao-khang/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_6.map((item, i) => <MucArticle7 key={i} {...item} />)}
            <article data-card="" data-name="tấn tài" data-tags="nhà phố" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/tan-tai/" aria-label="Tấn Tài" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/tan-tai/S6ozbisVHoFhj6x5W5Wlgcz3.jpg" alt="Công trình thực tế Tấn Tài" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/tan-tai/">Tấn Tài</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>8</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/tan-tai/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="dicol" data-tags="" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/dicol/" aria-label="Dicol" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/dicol/DyQkbKdvBojyY1xeKFilEUL2.jpg" alt="Công trình thực tế Dicol" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/dicol/">Dicol</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>8</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }} />
                {" "}
                <a href="https://dezon.vn/nha-thau/dicol/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="công ty tnhh xây lắp kinh tế biển" data-tags="nhà phố|biệt thự|nhà xưởng công nghiệp" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/cong-ty-tnhh-xay-lap-kinh-te-bien/" aria-label="Công ty TNHH Xây Lắp Kinh Tế Biển" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/cong-ty-tnhh-xay-lap-kinh-te-bien/OFWhbW7CfouLAzx2p9gl8FCF.jpg" alt="Công trình thực tế Công ty TNHH Xây Lắp Kinh Tế Biển" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/cong-ty-tnhh-xay-lap-kinh-te-bien/">
                      Công ty TNHH Xây Lắp Kinh Tế Biển
                    </a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>7</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà xưởng công nghiệp
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/cong-ty-tnhh-xay-lap-kinh-te-bien/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="khang hưng phú" data-tags="biệt thự|nhà phố" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/khang-hung-phu/" aria-label="Khang Hưng Phú" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/khang-hung-phu/M1DabHKTzoS7dDx21hrlOHMG.jpg" alt="Công trình thực tế Khang Hưng Phú" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/khang-hung-phu/">Khang Hưng Phú</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP. Hồ Chí Minh · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>7</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/khang-hung-phu/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_7.map((item, i) => <MucArticle8 key={i} {...item} />)}
            <article data-card="" data-name="hoàn thành" data-tags="" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/hoan-thanh/" aria-label="Hoàn Thành" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/hoan-thanh/J7dob5JxWoNfm8xug06lvjB5.jpg" alt="Công trình thực tế Hoàn Thành" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/hoan-thanh/">Hoàn Thành</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>5</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }} />
                {" "}
                <a href="https://dezon.vn/nha-thau/hoan-thanh/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_8.map((item, i) => <MucArticle7 key={i} {...item} />)}
            <article data-card="" data-name="hồng phát" data-tags="" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/hong-phat/" aria-label="Hồng Phát" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/hong-phat/FeJRbu2lLo6Crhx8ty1lqVg4.jpg" alt="Công trình thực tế Hồng Phát" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/hong-phat/">Hồng Phát</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"TP HCM · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>0</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }} />
                {" "}
                <a href="https://dezon.vn/nha-thau/hong-phat/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            <article data-card="" data-name="avora" data-tags="nhà phố|biệt thự|công trình khác" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/avora/" aria-label="Avora" />
                <noscript />
                <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload dz-dc-img" data-src="/wp-content/uploads/dz-data/nt/avora/ANnRbtYeHozb2gx5P7zl4epU.jpg" alt="Công trình thực tế Avora" loading="lazy" decoding="async" />
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/avora/">Avora</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"Hà Nội https://maps.app.goo.gl/YXLMRKJX3 · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>1</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>0</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    biệt thự
                  </span>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Công trình khác
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/avora/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
            {DS_MUC_ARTICLE_9.map((item, i) => <MucArticle9 key={i} {...item} />)}
            <article data-card="" data-name="sao việt" data-tags="nhà phố" style={{
              border: "1px solid #ECECEC",
              borderRadius: "14px",
              background: "#FFFFFF",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 200ms ease, border-color 200ms ease",
            }} className="dcx-1">
              <div style={{
                position: "relative",
                aspectRatio: "4 / 3",
                background: "#F2F2F2",
                display: "grid",
                placeItems: "center",
                fontSize: "14px",
                color: "#A3A3A3",
              }}>
                <a className="dznt-cover" href="https://dezon.vn/nha-thau/sao-viet/" aria-label="Sao Việt" />
                Ảnh dự án
              </div>
              <div style={{
                padding: "20px 18px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "12px",
                flex: "1",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "16px",
                    fontWeight: "600",
                    lineHeight: "1.3",
                    margin: "0 0 6px",
                    color: "#1A1A1A",
                    textWrap: "balance",
                  }}>
                    <a className="dznt-name" href="https://dezon.vn/nha-thau/sao-viet/">Sao Việt</a>
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                    {"Quận Tân bình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>0</strong>
                    {" công trình · "}
                    <strong style={{ color: "#0A0A0A", fontWeight: "600" }}>8</strong>
                    {" năm"}
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px" }}>
                  {" "}
                  <span style={{
                    fontSize: "12.5px",
                    lineHeight: "1.4",
                    color: "#555555",
                    border: "1px solid #E5E5E5",
                    borderRadius: "9999px",
                    padding: "3px 10px",
                    whiteSpace: "nowrap",
                  }}>
                    Nhà phố
                  </span>
                </div>
                {" "}
                <a href="https://dezon.vn/nha-thau/sao-viet/" style={{ marginTop: "auto", fontSize: "14px", fontWeight: "500", color: "#0A0A0A" }} className="dcx-2">
                  Xem hồ sơ →
                </a>
              </div>
            </article>
          </div>
          <p data-dc-empty="" style={{
            fontSize: "14px",
            color: "#888888",
            margin: "0",
            border: "1px dashed #ECECEC",
            borderRadius: "14px",
            padding: "28px",
            textAlign: "center",
          }}>
            Không tìm thấy nhà thầu phù hợp với tiêu chí đang chọn
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "36px 0 12px" }}>
            {" "}
            <button data-dc-page="prev" style={{
              appearance: "none",
              fontFamily: "inherit",
              fontSize: "13px",
              color: "#555555",
              background: "#FFFFFF",
              border: "1px solid #E5E5E5",
              borderRadius: "9999px",
              padding: "8px 16px",
              cursor: "pointer",
            }} className="dcx-3">
              ← Trước
            </button>
            {" "}
            <span>
              {" "}
              <button data-dc-page="1" style={{
                appearance: "none",
                fontFamily: "inherit",
                fontSize: "14px",
                fontWeight: "600",
                color: "#FFFFFF",
                background: "#1A1A1A",
                border: "1px solid #1A1A1A",
                borderRadius: "9999px",
                minWidth: "40px",
                height: "40px",
                cursor: "pointer",
              }}>
                1
              </button>
              {" "}
            </span>
            {" "}
            <button data-dc-page="next" style={{
              appearance: "none",
              fontFamily: "inherit",
              fontSize: "13px",
              color: "#555555",
              background: "#FFFFFF",
              border: "1px solid #E5E5E5",
              borderRadius: "9999px",
              padding: "8px 16px",
              cursor: "pointer",
            }} className="dcx-5">
              Sau →
            </button>
          </div>
          <p data-dc-range="" data-tpl="Hiển thị %d trong 74 nhà thầu tiềm năng" style={{ textAlign: "center", fontSize: "12.5px", color: "#888888", margin: "0 0 8px" }}>
            Hiển thị 74 trong 74 nhà thầu tiềm năng
          </p>
          <section id="du-an-moi" style={{ borderTop: "1px solid #ECECEC", marginTop: "64px", paddingTop: "56px" }}>
            <div style={{ maxWidth: "760px", margin: "0 0 28px" }}>
              <h2 style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: "32px",
                fontWeight: "700",
                lineHeight: "1.2",
                margin: "0 0 12px",
                color: "#0A0A0A",
              }}>
                Dự án mới cập nhật
              </h2>
              <p style={{ fontSize: "16px", lineHeight: "1.5", color: "#666666", margin: "0" }}>
                Các dự án mới nhất đang được nhà thầu tiềm năng triển khai
              </p>
            </div>
            <div data-dc-plist="" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {DS_DZNT_PCARD.map((item, i) => <DzntPcard key={i} {...item} />)}
            </div>
            <div data-dc-ppager="" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "36px 0 12px" }} />
          </section>
        </main>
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
