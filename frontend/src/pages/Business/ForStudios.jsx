// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/studio/ (bản gốc: html/business/studio/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR, BIZ_LINKS, DS_GRID, DS_TIER, DS_TIER_2, DS_TIER_3, DS_FAQ, DS_MUC_DIV } from '../../data/forStudiosData'
import Panel from './components/Panel'
import Perk from './components/Perk'
import MucDetails2 from './components/MucDetails2'
import MucDiv2 from './components/MucDiv2'

export default function ForStudios() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section className="hero">
        <div className="wrap">
          <h1>
            Nền tảng dữ liệu kết nối nhà thiết kế
            <br />
            và dự án đến khách hàng phù hợp
          </h1>
          <p className="cta">
            <a className="btn" href="../register/">Ghi danh vào Dezon</a>
          </p>
          <p className="lead" style={{ marginTop: "34px", maxWidth: "820px", marginLeft: "auto", marginRight: "auto" }}>
            {" Đưa dự án đến với công chúng. Phát triển nguồn cung ứng tin cậy."}
            <br />
            {"Khẳng định vị thế chuyên môn trong hệ sinh thái dữ liệu. "}
          </p>
          <div className="pillrow">
            {" "}
            <span>Dữ liệu Studio chuẩn hóa</span>
            {" "}
            <span>Trang profile chuyên nghiệp</span>
            {" "}
            <span>Tập trung portfolio</span>
            {" "}
            <span>Chuẩn SEO ngành thiết kế</span>
            {" "}
            <span>Tối ưu hiển thị dự án</span>
            {" "}
            <span>Hệ cung ứng chọn lọc</span>
            {" "}
            <span>Kết nối trực tiếp</span>
            {" "}
            <span>Dữ liệu vật liệu chuẩn hóa</span>
            {" "}
            <span>AI hỗ trợ so sánh và tư vấn</span>
            {" "}
            <span>Truyền thông chuyên sâu</span>
            {" "}
            <span>Dự án nổi bật</span>
            {" "}
            <span>Bài viết chuyên môn</span>
            {" "}
            <span>Workshop – Event – Networking</span>
            {" "}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "0" }}>
        <div className="wrap center">
          {" "}
          <span className="tag">Nguyên tắc hoạt động</span>
          {" "}
          <h2>
            Kết nối Studio, Kiến trúc sư, Nhà thầu
            <br />
            và Nhà cung cấp trên một nền tảng dữ liệu
          </h2>
          <p className="lead">Nơi dự án được lưu trữ bài bản, năng lực được định vị và cơ hội kinh doanh được mở rộng.</p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </div>
              <h3>Được tìm thấy</h3>
              <p>
                Đưa Portfolio của bạn tiếp cận trực tiếp với mạng lưới Chủ đầu tư, Đối tác và Nhà cung cấp đang tìm kiếm năng lực thiết kế thực thụ.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="7" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
              </div>
              <h3>Được công nhận</h3>
              <p>
                Dự án của bạn xứng đáng được trình bày trong một môi trường chuyên nghiệp, nơi các tiêu chí đánh giá dựa trên giá trị thiết kế và thực thi.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3>Được hỗ trợ</h3>
              <p>
                Tiếp cận thư viện vật liệu và công cụ số hóa để quy trình từ concept đến thi công trở nên liền mạch và chính xác.
              </p>
            </div>
          </div>
          <p className="cta" style={{ marginTop: "36px", textAlign: "center" }}>
            <a className="btn btn--outline" href="/gioi-thieu/">Tìm hiểu thêm</a>
          </p>
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap center">
          {" "}
          <span className="tag">Các công cụ chiến lược</span>
          {" "}
          <h2>
            Không chỉ là hình ảnh, chúng tôi cấu trúc hóa
            <br />
            dự án của bạn thành dữ liệu
          </h2>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="panel">
              <h4>Số hóa năng lực chuyên môn</h4>
              <ul>
                {" "}
                <li>Chuẩn hóa thông số kỹ thuật, quy mô và cộng sự</li>
                {" "}
                <li>Tối ưu hóa công cụ tìm kiếm (SEO)</li>
                {" "}
                <li>Quản trị thương hiệu trên một hạ tầng duy nhất</li>
                {" "}
              </ul>
            </div>
            <div className="panel">
              <h4>Hệ sinh thái cung ứng thông minh</h4>
              <ul>
                {" "}
                <li>Tra cứu thông tin kỹ thuật minh bạch</li>
                {" "}
                <li>Hệ thống lọc thông minh theo nhu cầu</li>
                {" "}
                <li>Đề xuất dự án cho Khách hàng phù hợp</li>
                {" "}
              </ul>
            </div>
            <div className="panel">
              <h4>Đòn bẩy thương hiệu</h4>
              <ul>
                {" "}
                <li>Cơ hội xuất hiện tại danh mục "Dự án tiêu điểm"</li>
                {" "}
                <li>Tham gia mạng lưới chuyên gia thông qua các nội dung chuyên sâu</li>
                {" "}
              </ul>
            </div>
          </div>
          <p className="cta" style={{ marginTop: "36px", textAlign: "center" }}>
            <a className="btn" href="/">Khám phá hệ sinh thái</a>
          </p>
        </div>
      </section>
      <section>
        <div className="wrap center">
          {" "}
          <span className="tag">Giá trị</span>
          {" "}
          <h2>Sức mạnh cộng đồng</h2>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3>Tính xác thực</h3>
              <p>Đảm bảo mọi hồ sơ dự án và thông tin nhà cung cấp đều dựa trên năng lực và sản phẩm thực tế.</p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                </svg>
              </div>
              <h3>Tính bảo mật</h3>
              <p>Cam kết tôn trọng quyền sở hữu trí tuệ và bảo mật dữ liệu chiến lược của các đơn vị tham gia.</p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 3 21 3 21 8" />
                  <line x1="4" y1="20" x2="21" y2="3" />
                  <polyline points="21 16 21 21 16 21" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                  <line x1="4" y1="4" x2="9" y2="9" />
                </svg>
              </div>
              <h3>Tính trung lập</h3>
              <p>
                Vận hành như một hạ tầng hỗ trợ khách quan, tạo môi trường kết nối bình đẳng dựa trên nhu cầu thực tế của thị trường.
              </p>
            </div>
          </div>
          <div className="grid grid-3" style={{ marginTop: "36px" }}>
            {DS_GRID.map((item, i) => <Panel key={i} {...item} />)}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "22px" }}>
            Phù hợp với các Studio coi năng lực thiết kế, uy tín dự án và chất lượng thực thi là lợi thế cạnh tranh; mong muốn được tìm thấy đúng lúc chủ đầu tư và kiến trúc sư ra quyết định, gia tăng khách hàng tiềm năng.
          </p>
          {" "}
          <a className="btn" href="../register/">Đăng ký tham gia</a>
          {" "}
        </div>
      </section>
      <section>
        <div className="wrap center">
          {" "}
          <span className="tag">Lựa chọn</span>
          {" "}
          <h2>Vị thế Đối tác</h2>
          <p className="lead">
            Xác lập lộ trình đồng hành, phản ánh mức độ gắn kết và quy mô phát triển. Tối ưu hóa nguồn lực và mở rộng cơ hội hợp tác kinh doanh trong mạng lưới cung ứng.
          </p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="tiers">
            <div className="tier">
              <div className="name">Đối tác nền tảng</div>
              <div className="en">Standard Partner</div>
              <p className="desc">Bắt đầu số hóa hiện diện chuyên nghiệp. Khởi tạo Profile và tham gia cộng đồng.</p>
              {" "}
              <a className="btn btn--outline" href="../register/">Bắt đầu</a>
              {" "}
              {DS_TIER.map((item, i) => <Perk key={i} {...item} />)}
            </div>
            <div className="tier tier--hi">
              <div className="name">Đối tác đồng hành</div>
              <div className="en">Growth Partner</div>
              <p className="desc">
                Gia tăng độ phủ và tầm ảnh hưởng. Ưu tiên hiển thị, tiếp cận rộng hơn với các nguồn cung ứng và tham gia các chương trình sự kiện.
              </p>
              {" "}
              <a className="btn" href="../register/">Bắt đầu</a>
              {" "}
              <p className="inherit">Kế thừa các giá trị của Đối tác nền tảng và bổ sung các giá trị sau</p>
              {DS_TIER_2.map((item, i) => <Perk key={i} {...item} />)}
            </div>
            <div className="tier">
              <div className="name">Đối tác chiến lược</div>
              <div className="en">Strategic Partner</div>
              <p className="desc">
                Vị thế chiến lược, cùng phát triển và đóng góp nguồn lực, hoàn thiện và phát triển tầm nhìn chung.
              </p>
              {" "}
              <a className="btn btn--outline" href="../register/">Bắt đầu</a>
              {" "}
              <p className="inherit">Kế thừa các giá trị của Đối tác đồng hành và bổ sung các giá trị sau</p>
              {DS_TIER_3.map((item, i) => <Perk key={i} {...item} />)}
            </div>
          </div>
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap">
          <div className="grid grid-2">
            <h2>
              Câu hỏi
              <br />
              thường gặp
            </h2>
            <div className="faq">
              {DS_FAQ.map((item, i) => <MucDetails2 key={i} {...item} />)}
            </div>
          </div>
        </div>
      </section>
      <section className="mini">
        <div className="wrap">
          <div className="grid-4" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            {DS_MUC_DIV.map((item, i) => <MucDiv2 key={i} {...item} />)}
          </div>
        </div>
      </section>
      <BusinessFooter bizLinks={BIZ_LINKS} />
    </PageShell>
  )
}
