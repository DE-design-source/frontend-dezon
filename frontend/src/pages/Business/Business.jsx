// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/ (bản gốc: html/business/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR, DS_GRID } from '../../data/businessData'
import Hub from './components/Hub'

export default function Business() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section className="hero">
        <div className="wrap">
          <h1>
            Hệ thống thư viện dữ liệu chuyên ngành
            <br />
            trong lĩnh vực Kiến trúc, Nội thất
            <br />
            và Xây dựng tại Việt Nam
          </h1>
          <p className="cta">
            <a className="btn" href="/business/register/">Đăng ký tham gia</a>
          </p>
          <p className="lead" style={{ marginTop: "34px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
            {" Với sứ mệnh chuẩn hóa dữ liệu ngành, Dezon tạo nên một nền tảng số hóa giúp các Nhà cung cấp (Supplier), Nhà thiết kế, Nhà thầu và khách hàng quản lý thông tin một cách khoa học, hiệu quả. Không chỉ ở vai trò lưu trữ, Dezon còn là cầu nối chiến lược, trực tiếp kết nối các đơn vị nhà thầu xây dựng, nhà cung ứng, đội ngũ kiến trúc sư, chủ đầu tư và các dự án tiềm năng, định hình một chuẩn mực làm việc chuyên nghiệp và minh bạch. "}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: "0" }}>
        <div className="wrap center">
          {" "}
          <span className="tag">04 Giá trị cốt lõi</span>
          {" "}
          <h2>Giải pháp dựa trên dữ liệu thực tế</h2>
          <p className="lead">
            Tại Dezon, chúng tôi mang đến giải pháp dựa trên dữ liệu thực tế thông qua 4 giá trị cốt lõi dành cho toàn bộ hệ sinh thái đối tác kinh doanh.
          </p>
        </div>
        <div className="wrap wrap--wide" style={{ marginTop: "44px" }}>
          <div className="grid grid-4">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="7" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
              </div>
              <h3>Ghi danh Thương hiệu vào Dự án</h3>
              <p>
                Dezon đề cao giá trị thực của sự đóng góp. Khi một dự án được công bố trên thư viện, chúng tôi thực hiện ghi danh trang trọng tên tuổi các Nhà cung cấp, Nhà thầu đã tham gia thực hiện, khẳng định vị thế, xây dựng uy tín dựa trên sản phẩm thực — việc thực, minh chứng năng lực mạnh mẽ nhất với khách hàng tương lai.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                  <path d="m9 14 2 2 4-4" />
                </svg>
              </div>
              <h3>{"Chuẩn hóa Hồ sơ năng lực & đấu thầu"}</h3>
              <p>
                Dezon hỗ trợ đối tác xây dựng bộ Hồ sơ năng lực (Profile) chuyên nghiệp, được chứng thực bởi hình ảnh công trình và dữ liệu dự án thực tế. Tạo dựng niềm tin với khách hàng, kết nối đối tác vào các dự án triển vọng, mở ra cơ hội tiếp cận những công trình quy mô mà các đơn vị đơn lẻ thường khó tiếp cận.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h3>Ấn phẩm truyền thông chuyên nghiệp</h3>
              <p>
                Trong ngành kiến trúc, hình ảnh là ngôn ngữ đại diện giá trị. Dezon hỗ trợ đối tác thực hiện ảnh, video, podcast dự án đạt chuẩn quốc tế, tích hợp vào một trang Profile riêng trên nền tảng Dezon, đưa sản phẩm thương hiệu chạm tới kiến trúc sư và các công ty thiết kế nhanh chóng, tinh tế.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <h3>Tích hợp dữ liệu vào Dezon Planning</h3>
              <p>
                Thông tin sản phẩm của đối tác được tích hợp trực tiếp vào hệ thống dữ liệu; hệ thống tự động đề xuất sản phẩm vào khái toán dự án qua ứng dụng Dezon Planning — giúp thương hiệu xuất hiện và tạo nhận thức ngay từ giai đoạn lập kế hoạch, thời điểm vàng để khách hàng ra quyết định.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section--dark">
        <div className="wrap center">
          {" "}
          <span className="tag" style={{ color: "#fff", borderColor: "#fff", background: "none" }}>Không chỉ là lưu trữ</span>
          {" "}
          <h2>
            Một cầu nối chiến lược cho
            <br />
            toàn ngành Kiến trúc – Xây dựng
          </h2>
          <p className="lead" style={{ maxWidth: "820px", margin: "0 auto" }}>
            Dezon trực tiếp kết nối các đơn vị nhà thầu xây dựng, nhà cung ứng, đội ngũ kiến trúc sư, chủ đầu tư và các dự án tiềm năng — định hình một chuẩn mực làm việc chuyên nghiệp và minh bạch cho toàn hệ sinh thái.
          </p>
          <p style={{ marginTop: "34px" }}>
            <a className="btn btn--onDark" href="/">Khám phá ngay</a>
          </p>
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap center">
          {" "}
          <span className="tag">Hệ sinh thái đối tác</span>
          {" "}
          <h2>
            Chọn đúng hướng đồng hành
            <br />
            với Dezon Business
          </h2>
          <p className="lead">
            Mỗi đối tượng đối tác sở hữu một trang thương hiệu riêng, được chuẩn hóa theo đặc thù ngành nghề trong cùng một hệ sinh thái dữ liệu.
          </p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-4">
            {DS_GRID.map((item, i) => <Hub key={i} {...item} />)}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "22px" }}>
            Sẵn sàng đưa thương hiệu của bạn vào hệ thống thư viện dữ liệu chuyên ngành cùng cộng đồng chủ đầu tư, kiến trúc sư và các dự án tại Việt Nam.
          </p>
          {" "}
          <a className="btn" href="/business/register/">Đăng ký tham gia</a>
          {" "}
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap center">
          {" "}
          <span className="tag">Liên hệ</span>
          {" "}
          <h2>
            Tìm hiểu thêm về cách thức
            <br />
            tham gia vào hệ sinh thái Dezon
          </h2>
        </div>
        <div className="wrap" style={{ marginTop: "40px" }}>
          <div className="grid grid-3">
            <div className="contact-row">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <div>
                <h4>Ghi danh</h4>
                <a href="/business/register/">Ghi danh →</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16v16H4z" opacity="0" />
                  <path d="M22 6c0 1.1-.9 2-2 2H4a2 2 0 0 1-2-2" />
                  <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
                  <polyline points="2 7 12 13 22 7" />
                </svg>
              </div>
              <div>
                <h4>Email</h4>
                <a href="mailto:support@dezon.vn">support@dezon.vn</a>
              </div>
            </div>
            <div className="contact-row">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h4>Hotline</h4>
                <a href="tel:0935489789">0935489789</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BusinessFooter />
    </PageShell>
  )
}
