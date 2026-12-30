// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /gioi-thieu/ (bản gốc: html/gioi-thieu/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_MUC_DIV, DS_FEAT, DS_FEAT_2, DS_FEAT_3, DS_MUC_DIV_2, DS_FEAT_4 } from '../../data/gioiThieuData'
import MucDiv6 from './components/MucDiv6'
import MucLi10 from './components/MucLi10'
import MucLi11 from './components/MucLi11'
import MucDiv7 from './components/MucDiv7'
import MucLi12 from './components/MucLi12'

export default function GioiThieu() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div style={{ maxWidth: "1340px", margin: "0 auto", padding: "28px 24px" }}>
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="dz-ov" data-l="vi">
              <style>{".dz-ov{font-family:inherit;--ink:#0a0a0a;--gray:#525252;--muted:#a3a3a3;--line:#e5e5e5;\n  max-width:1280px;margin:0 auto;padding:8px 4px 40px;color:var(--gray);line-height:1.6}\n.dz-ov *{box-sizing:border-box}\n.dz-ov .toprow{display:flex;justify-content:flex-end;margin-bottom:20px}\n.dz-ov .toggle{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}\n.dz-ov .toggle button{border:0;background:transparent;padding:7px 16px;font-size:13px;font-weight:500;color:var(--muted);cursor:pointer;font-family:inherit}\n.dz-ov .toggle button.active{background:var(--ink);color:#fff}\n.dz-ov .eyebrow{font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:0 0 20px}\n.dz-ov .hero{padding:36px 0 52px;text-align:center;border-bottom:1px solid var(--line)}\n.dz-ov .hero h1{font-size:clamp(32px,5.4vw,54px);font-weight:500;line-height:1.12;letter-spacing:-.01em;color:var(--ink);margin:0 auto 22px;max-width:18ch}\n.dz-ov .hero .lede{font-size:clamp(17px,2.3vw,21px);color:var(--gray);margin:0 auto;max-width:58ch}\n.dz-ov .statement{padding:56px 0;border-bottom:1px solid var(--line)}\n.dz-ov .statement h2{font-size:clamp(23px,3.3vw,34px);font-weight:500;line-height:1.3;color:var(--ink);margin:0 0 18px;max-width:34ch}\n.dz-ov .statement p{font-size:18px;color:var(--gray);margin:0;max-width:64ch}\n.dz-ov .grid2{display:grid;grid-template-columns:1fr 1fr;gap:32px 44px;padding:52px 0;border-bottom:1px solid var(--line)}\n.dz-ov .grid2 h3{font-size:20px;font-weight:500;color:var(--ink);margin:0 0 8px}\n.dz-ov .grid2 p{font-size:16px;color:var(--gray);margin:0}\n.dz-ov .num-sec{display:grid;grid-template-columns:110px 1fr;gap:20px;padding:48px 0;border-bottom:1px solid var(--line)}\n.dz-ov .num{font-size:18px;font-weight:500;color:var(--muted)}\n.dz-ov .num-sec h2{font-size:clamp(23px,3.2vw,32px);font-weight:500;color:var(--ink);margin:0 0 14px;line-height:1.2}\n.dz-ov .num-sec .intro{font-size:17px;color:var(--gray);margin:0 0 18px;max-width:60ch}\n.dz-ov .feat{list-style:none;padding:0;margin:0;display:grid;gap:11px}\n.dz-ov .feat li{font-size:16px;color:var(--gray);padding-left:20px;position:relative}\n.dz-ov .feat li::before{content:\"\";position:absolute;left:0;top:9px;width:6px;height:6px;border-radius:50%;background:var(--ink)}\n.dz-ov .feat b{color:var(--ink);font-weight:500}\n.dz-ov .feat a,.dz-ov .intro a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--muted)}\n.dz-ov .cta{text-align:center;padding:72px 0 12px}\n.dz-ov .cta h2{font-size:clamp(26px,4vw,40px);font-weight:500;color:var(--ink);margin:0 auto 26px;max-width:22ch;line-height:1.15}\n.dz-ov .cta .btns{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}\n.dz-ov .cta a{font-size:15px;font-weight:500;text-decoration:none;padding:11px 22px;border-radius:999px}\n.dz-ov .cta a.primary{background:var(--ink);color:#fff}\n.dz-ov .cta a.ghost{border:1px solid var(--line);color:var(--ink)}\n.dz-ov .imgrow{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:26px}\n.dz-ov .imgrow.two{grid-template-columns:repeat(2,1fr)}\n.dz-ov .imgrow img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block;background:#f2f2f2}\n.dz-ov [data-lang]{display:none}\n.dz-ov[data-l=\"vi\"] [data-lang=\"vi\"],.dz-ov[data-l=\"en\"] [data-lang=\"en\"]{display:block}\n@media(max-width:640px){.dz-ov .grid2{grid-template-columns:1fr;gap:26px;padding:40px 0}.dz-ov .num-sec{grid-template-columns:1fr;gap:6px;padding:38px 0}.dz-ov .num{font-size:15px}.dz-ov .imgrow{grid-template-columns:repeat(2,1fr);gap:8px}}"}</style>
              <div className="toprow">
                <span className="toggle">
                  {" "}
                  <button className="active" data-set="vi">Tiếng Việt</button>
                  {" "}
                  <button data-set="en">English</button>
                  {" "}
                </span>
              </div>
              <div className="hero">
                <p className="eyebrow" data-lang="vi">Giới thiệu Dezon</p>
                <p className="eyebrow" data-lang="en">About Dezon</p>
                <h1 data-lang="vi">Từ nguồn cảm hứng đến ngôi nhà hoàn thiện — tất cả trên một nền tảng.</h1>
                <h1 data-lang="en">From inspiration to a finished home — all on one platform.</h1>
                <p className="lede" data-lang="vi">
                  Dezon kết nối dự án thực tế, studio, kiến trúc sư, nhà cung cấp vật liệu và công cụ báo giá trong cùng một không gian.
                </p>
                <p className="lede" data-lang="en">
                  Dezon connects real projects, studios, architects, material suppliers and quotation tools in one space.
                </p>
              </div>
              <div className="statement">
                <div data-lang="vi">
                  <h2>Chúng tôi tin rằng làm nhà không nên là hành trình đơn độc và mù mờ.</h2>
                  <p>
                    Dezon xây dựng một hệ sinh thái nơi mọi bước — tìm cảm hứng, chọn đơn vị thiết kế, lựa vật liệu và ước tính chi phí — đều minh bạch, kết nối và nằm gọn trong một nền tảng tiếng Việt, tối ưu cho thị trường trong nước.
                  </p>
                </div>
                <div data-lang="en">
                  <h2>We believe building a home shouldn’t be a lonely or opaque journey.</h2>
                  <p>
                    Dezon builds an ecosystem where every step — finding inspiration, choosing a design team, selecting materials and estimating costs — is transparent, connected and gathered on one Vietnamese-first platform built for the local market.
                  </p>
                </div>
              </div>
              <div className="grid2">
                {DS_MUC_DIV.map((item, i) => <MucDiv6 key={i} {...item} />)}
              </div>
              <div className="num-sec">
                <div className="num">01</div>
                <div>
                  <h2 data-lang="vi">{"Khám phá dự án & cộng đồng"}</h2>
                  <h2 data-lang="en">{"Discover projects & community"}</h2>
                  <p className="intro" data-lang="vi">Kho cảm hứng thiết kế thực tế và mạng lưới chuyên gia đầu ngành.</p>
                  <p className="intro" data-lang="en">A library of real design inspiration and a network of leading experts.</p>
                  <ul className="feat" data-lang="vi">
                    {DS_FEAT.map((item, i) => <MucLi10 key={i} {...item} />)}
                  </ul>
                  <ul className="feat" data-lang="en">
                    {DS_FEAT_2.map((item, i) => <MucLi10 key={i} {...item} />)}
                  </ul>
                  <div className="imgrow">
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/484983086_3172279272949186_8516389396498679540_n-1024x683.jpg" alt="Penthouse Sky Garden" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/481703282_3161830880660692_6737705405487189997_n-1024x675.jpg" alt="Villa 177" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/Lee-Tee-House-7-1024x683-1.webp" alt={"Lee&Tee House"} />
                  </div>
                </div>
              </div>
              <div className="num-sec">
                <div className="num">02</div>
                <div>
                  <h2 data-lang="vi">{"Trợ lý AI & nội dung tư vấn"}</h2>
                  <h2 data-lang="en">{"AI assistant & advisory content"}</h2>
                  <p className="intro" data-lang="vi">
                    Công cụ hỗ trợ lên phương án, tìm báo giá và nội dung giáo dục chuyên sâu.
                  </p>
                  <p className="intro" data-lang="en">Tools to plan and find quotes, plus in-depth educational content.</p>
                  <ul className="feat" data-lang="vi">
                    <li>
                      <b>
                        <a href="/planning/">Dezon Planning</a>
                      </b>
                      {" — mô tả dự án một lần, kết nối nhiều nhà thầu & NCC, so sánh báo giá minh bạch."}
                    </li>
                    <li>
                      <b>
                        <a href="/tin-tuc/">{"Tin tức, Podcast & Video"}</a>
                      </b>
                      {" — hướng dẫn kỹ thuật và kinh nghiệm từ chính các kiến trúc sư."}
                    </li>
                    <li>
                      <b>Trang theo loại công trình</b>
                      {" — nhà phố, căn hộ, biệt thự: dự án, studio và gợi ý vật liệu phù hợp."}
                    </li>
                  </ul>
                  <ul className="feat" data-lang="en">
                    <li>
                      <b>
                        <a href="/planning/">Dezon Planning</a>
                      </b>
                      {" — describe once, connect to contractors & suppliers, compare quotes transparently."}
                    </li>
                    <li>
                      <b>
                        <a href="/tin-tuc/">{"News, Podcast & Video"}</a>
                      </b>
                      {" — technical guides and experience straight from architects."}
                    </li>
                    <li>
                      <b>Property-type pages</b>
                      {" — townhouse, apartment, villa: projects, studios and matching materials."}
                    </li>
                  </ul>
                  <div className="imgrow">
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/482032853_3168146593362454_3747267621249401200_n-1024x683.jpg" alt="Du House" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/Undefined-Living-Space-7-720x480-1.jpg" alt="Undefined Living Space" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/The-Access-Group-11-720x480-1.jpg" alt="The Access Group" />
                  </div>
                </div>
              </div>
              <div className="num-sec">
                <div className="num">03</div>
                <div>
                  <h2 data-lang="vi">{"Cửa hàng vật liệu & khái toán"}</h2>
                  <h2 data-lang="en">{"Materials shop & cost estimation"}</h2>
                  <p className="intro" data-lang="vi">
                    {"Biến ý tưởng thành danh mục vật liệu cụ thể và con số dự toán — tại "}
                    <a href="https://shop.dezon.vn">shop.dezon.vn</a>
                    .
                  </p>
                  <p className="intro" data-lang="en">
                    {"Turn ideas into concrete material lists and budget figures — at "}
                    <a href="https://shop.dezon.vn">shop.dezon.vn</a>
                    .
                  </p>
                  <ul className="feat" data-lang="vi">
                    <li>
                      <b>{"Cửa hàng & Nhà cung cấp"}</b>
                      {" — vật liệu & thiết bị theo danh mục/thương hiệu, kèm dự án thực tế đã dùng."}
                    </li>
                    <li>
                      <b>{"Giỏ hàng & Khái toán"}</b>
                      {" — dự toán nhanh chi phí và gửi yêu cầu báo giá tới nhà cung cấp."}
                    </li>
                  </ul>
                  <ul className="feat" data-lang="en">
                    <li>
                      <b>{"Shop & Suppliers"}</b>
                      {" — materials & equipment by category/brand, with real projects that used them."}
                    </li>
                    <li>
                      <b>{"Cart & Cost Estimate"}</b>
                      {" — quickly estimate costs and send quote requests to suppliers."}
                    </li>
                  </ul>
                  <div className="imgrow">
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/ct-6009-d8-be-mat-laminate-van-go-oc-cho.jpg" alt="Vật liệu laminate vân gỗ" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/may-rua-chen-doc-lap-siemens-sr23ew24ke-iq300-45-cm-mau-trang.jpg" alt="Thiết bị bếp Siemens" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/styal-desk-1024x1024.jpg" alt="Nội thất Styal" />
                  </div>
                </div>
              </div>
              <div className="num-sec">
                <div className="num">04</div>
                <div>
                  <h2 data-lang="vi">{"Tài khoản & hậu mãi"}</h2>
                  <h2 data-lang="en">{"Account & after-sales"}</h2>
                  <p className="intro" data-lang="vi">Một tài khoản, trọn hệ sinh thái — cùng chăm sóc sau bàn giao.</p>
                  <p className="intro" data-lang="en">One account, the whole ecosystem — plus care after handover.</p>
                  <ul className="feat" data-lang="vi">
                    <li>
                      <b>Đăng nhập một lần (SSO)</b>
                      {" — dùng chung cho dezon.vn & shop.dezon.vn, đăng nhập nhanh Google/Facebook."}
                    </li>
                    <li>
                      <b>{"Hồ sơ & Hậu mãi"}</b>
                      {" — yêu thích, báo giá, sổ bảo hành liên kết & đồng bộ một nơi."}
                    </li>
                  </ul>
                  <ul className="feat" data-lang="en">
                    <li>
                      <b>Single sign-on (SSO)</b>
                      {" — shared across dezon.vn & shop.dezon.vn, quick sign-in via Google/Facebook."}
                    </li>
                    <li>
                      <b>{"Profile & After-sales"}</b>
                      {" — favorites, quotes and warranty linked & synced in one place."}
                    </li>
                  </ul>
                  <div className="imgrow two">
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/06/484862531_1255550489526948_6688755322179025274_n-1024x683.jpg" alt="Tuấn An home" />
                    <noscript />
                    <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" decoding="async" loading="lazy" data-src="/wp-content/uploads/2026/07/z7943412738433_5cd788ce4840030dc3caaeb82e241070-1-1024x683.jpg" alt="HimLam Quận 6" />
                  </div>
                </div>
              </div>
              <div className="num-sec">
                <div className="num" data-lang="vi">Mới</div>
                <div className="num" data-lang="en">New</div>
                <div>
                  <h2 data-lang="vi">Cập nhật gần đây</h2>
                  <h2 data-lang="en">Recent updates</h2>
                  <ul className="feat" data-lang="vi">
                    <li>Trang "Giới thiệu Dezon" — tổng quan nền tảng (song ngữ Việt/Anh)</li>
                    <li>Trang "Nhật ký cập nhật" công khai</li>
                    <li>Tối ưu tốc độ tải trang và trải nghiệm trên di động</li>
                    <li>Click vào thẻ dự án ở trang chủ đã vào đúng trang chi tiết</li>
                    <li>Trang nhà cung cấp không còn hiển thị nhầm bài viết của thương hiệu khác</li>
                    <li>Click ảnh theo phòng mở đúng dự án</li>
                    <li>Tăng cường bảo mật và bảo vệ dữ liệu người dùng</li>
                  </ul>
                  <ul className="feat" data-lang="en">
                    {DS_FEAT_3.map((item, i) => <MucLi11 key={i} {...item} />)}
                  </ul>
                  <p style={{ marginTop: "18px" }}>
                    <a href="/cap-nhat/" data-lang="vi" style={{ color: "#0a0a0a", borderBottom: "1px solid #a3a3a3", textDecoration: "none", fontWeight: "500" }}>
                      Xem toàn bộ nhật ký cập nhật →
                    </a>
                    <a href="/cap-nhat/" data-lang="en" style={{ color: "#0a0a0a", borderBottom: "1px solid #a3a3a3", textDecoration: "none", fontWeight: "500" }}>
                      View the full changelog →
                    </a>
                  </p>
                </div>
              </div>
              <div className="statement">
                <p className="eyebrow">Giới thiệu Dezon</p>
                <h2>Thư viện dữ liệu ngành Kiến trúc, Nội thất và Xây dựng tại Việt Nam</h2>
                <p>
                  Dezon là hệ thống thư viện dữ liệu chuyên ngành trong lĩnh vực Kiến trúc, Nội thất và Xây dựng tại Việt Nam. Chúng tôi ra đời với sứ mệnh chuẩn hóa dữ liệu ngành, tạo nên một nền tảng số hóa giúp các Nhà cung cấp (Supplier), Nhà thiết kế, nhà thầu, và khách hàng quản lý thông tin một cách khoa học, hiệu quả.
                </p>
                <p>
                  Không chỉ dừng lại ở vai trò lưu trữ, Dezon còn là “cầu nối” chiến lược, trực tiếp kết nối các đơn vị cung ứng với đội ngũ Kiến trúc sư, Chủ đầu tư và các dự án tiềm năng, định hình một chuẩn mực làm việc chuyên nghiệp và minh bạch.
                </p>
              </div>
              <div className="statement">
                <p className="eyebrow">04 Giá trị cốt lõi</p>
                <h2>Tại Dezon, chúng tôi mang đến giải pháp dựa trên dữ liệu thực tế thông qua 4 giá trị.</h2>
              </div>
              <div className="grid2">
                {DS_MUC_DIV_2.map((item, i) => <MucDiv7 key={i} {...item} />)}
              </div>
              <div className="statement">
                <p>Tìm hiểu thêm về cách thức tham gia vào hệ sinh thái của Dezon, vui lòng liên hệ với đội ngũ hỗ trợ tại:</p>
                <ul className="feat">
                  {DS_FEAT_4.map((item, i) => <MucLi12 key={i} {...item} />)}
                </ul>
              </div>
              <div className="cta">
                <h2 data-lang="vi">Bắt đầu hành trình ngôi nhà của bạn</h2>
                <h2 data-lang="en">Start your home journey</h2>
                <div className="btns">
                  {" "}
                  <a className="primary" href="/">dezon.vn</a>
                  {" "}
                  <a className="ghost" href="https://shop.dezon.vn">shop.dezon.vn</a>
                  {" "}
                  <a className="ghost" href="/planning/" data-lang="vi">{"Lên phương án & nhận báo giá"}</a>
                  {" "}
                  <a className="ghost" href="/planning/" data-lang="en">{"Plan & get quotes"}</a>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fgioi-thieu%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fgioi-thieu%2F"} rel="nofollow" data-dz-acctpop-go="">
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
    </PageShell>
  )
}
