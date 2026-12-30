// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/supplier/ (bản gốc: html/business/supplier/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR, BIZ_LINKS, DS_MUC_LI, DS_GRID, DS_TIER, DS_TIER_2, DS_TIER_3, DS_FAQ, DS_MUC_DIV } from '../../data/forSuppliersData'
import MucLi2 from '../../components/ui/MucLi2'
import Panel from './components/Panel'
import Perk from './components/Perk'
import MucDetails from './components/MucDetails'
import MucDiv2 from './components/MucDiv2'

export default function ForSuppliers() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section className="hero">
        <div className="wrap">
          <h1>
            Ghi danh và kết nối đến
            <br />
            cộng đồng nhà thiết kế
            <br />
            và dự án tại Việt Nam
          </h1>
          <p className="cta">
            <a className="btn" href="../register/">Ghi danh vào Dezon</a>
          </p>
          <p className="lead" style={{ marginTop: "34px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
            {" Dezon là nền tảng dữ liệu kết nối Supplier với Kiến trúc sư, Studio và Khách hàng trong ngành kiến trúc, nội thất và xây dựng tại Việt Nam. Khi một dự án được hình thành, các quyết định về vật liệu, giải pháp và ngân sách bắt đầu ngay từ giai đoạn tư vấn đầu tiên. Dezon tích hợp dữ liệu sản phẩm của bạn vào quá trình đó, giúp thương hiệu xuất hiện khi khách hàng và kiến trúc sư đang phân tích và lựa chọn, ngay khi họ đang tìm kiếm hình ảnh tham khảo. "}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: "0" }}>
        <div className="wrap center">
          <h2>Tham gia vào quyết định sớm nhất của dự án</h2>
          <p className="lead">
            Phần lớn ngân sách được định hình ở bước concept và khái toán sơ bộ. Nếu thương hiệu không xuất hiện ở thời điểm này, khả năng được lựa chọn sẽ giảm đáng kể. Dezon cho phép dữ liệu sản phẩm của bạn tham gia trực tiếp vào hệ thống tư vấn AI, nơi ngân sách, phong cách và yêu cầu kỹ thuật được phân tích để đề xuất giải pháp phù hợp.
          </p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
              </div>
              <h3>Khi dữ liệu là lợi thế</h3>
              <p>
                Một cấu trúc dữ liệu hoàn chỉnh bao gồm danh sách dự án, sản phẩm, thông số kỹ thuật, phân khúc giá, hình ảnh, video và catalogue, giúp nhanh chóng tra cứu theo các mục đích khác nhau.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1" />
                </svg>
              </div>
              <h3>Đề xuất theo ngữ cảnh</h3>
              <p>
                Hệ thống phân tích theo ngữ cảnh mà khách hàng đang trải nghiệm, nhằm đề xuất phù hợp với hành trình đó, mà không mang tính quảng cáo hay hiển thị gián đoạn.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7" />
                  <path d="M9 22V12h6v10" />
                  <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
                </svg>
              </div>
              <h3>Tăng tính thực tế qua dự án</h3>
              <p>
                Liên kết sản phẩm của Supplier với dự án đã thi công kèm theo các tư vấn kỹ thuật. Khi sản phẩm được chứng minh qua dự án thực tế, sự đánh giá trở nên thuyết phục và triển vọng hơn.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap">
          <div className="grid grid-2">
            <div>
              {" "}
              <span className="tag">Mục tiêu</span>
              {" "}
              <h2>Mục tiêu</h2>
              <p className="lead">
                Mục tiêu của Dezon không chỉ là tăng lượt hiển thị mà là tăng xác suất được lựa chọn. Khi thương hiệu của bạn xuất hiện trong những ngữ cảnh tư vấn ngân sách, giải pháp và phương án thi công, bạn đang tham gia trực tiếp vào quá trình hình thành quyết định của khách hàng. Đây là tác động sâu hơn so với việc chỉ được xem như một nguồn tham khảo hình ảnh.
              </p>
            </div>
            <div className="panel">
              <h4>Dữ liệu của bạn tham gia vào đâu</h4>
              <ul>
                {" "}
                {DS_MUC_LI.map((item, i) => [i > 0 && ' ', <MucLi2 key={i} {...item} />])}
                {" "}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <p className="statement">
            Đưa thương hiệu của bạn vào trung tâm quá trình ra quyết định của các nhà thiết kế và khách hàng.
          </p>
        </div>
      </section>
      <section className="section--dark">
        <div className="wrap center">
          {" "}
          <span className="tag" style={{ color: "#fff", borderColor: "#fff", background: "none" }}>
            Thông minh hơn theo thời gian
          </span>
          {" "}
          <h2>
            Sẵn sàng cho gợi ý
            <br />
            và chỉ định dựa trên AI
          </h2>
          <p className="lead" style={{ maxWidth: "820px", margin: "0 auto" }}>
            Dezon phát triển hệ thống gợi ý dựa trên dữ liệu dự án và tiêu chí kỹ thuật, nhằm rút ngắn quá trình lựa chọn vật liệu và nâng cao độ chính xác của quyết định. Thương hiệu có dữ liệu đầy đủ, rõ ràng và được cấu trúc chuẩn sẽ có lợi thế hiển thị cao hơn trong các gợi ý tham khảo và đề xuất. Dữ liệu không chỉ phục vụ truyền thông, đó là nền tảng để trở thành lựa chọn khi các dự án tương tự được triển khai.
          </p>
          <p style={{ marginTop: "34px" }}>
            <a className="btn btn--onDark" href="/gioi-thieu/">Tìm hiểu thêm</a>
          </p>
        </div>
      </section>
      <section>
        <div className="wrap center">
          <h2>
            Từ nội dung marketing đến
            <br />
            tài sản dữ liệu thông minh dài hạn
          </h2>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3>Trang thương hiệu chuẩn ngành</h3>
              <p>
                Một cấu trúc dữ liệu bao gồm dự án, sản phẩm, thông số kỹ thuật, hình ảnh, video và catalogue, giúp nhanh chóng tra cứu theo các nhu cầu.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                  <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                  <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
                </svg>
              </div>
              <h3>Tài sản số tích luỹ theo thời gian</h3>
              <p>
                Hệ thống phân tích theo ngữ cảnh mà khách hàng đang trải nghiệm, nhằm đề xuất phù hợp với hành trình đó, mà không mang tính quảng cáo.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <h3>Tăng khả năng được cân nhắc</h3>
              <p>
                Dezon giúp tăng khả năng được cân nhắc và được chỉ định trong các quyết định đến từ khách hàng và nhà thiết kế.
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
            Phù hợp với các thương hiệu coi dữ liệu, dự án và năng lực kỹ thuật là lợi thế cạnh tranh; mong muốn được tìm thấy trong bối cảnh của dự án chuyên môn, hướng đến tăng trưởng bền vững trong hệ sinh thái ra quyết định của ngành kiến trúc – xây dựng Việt Nam.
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
          <h2>
            Chọn mô hình phù hợp với
            <br />
            thương hiệu
          </h2>
          <p className="lead">
            Xác lập lộ trình đồng hành, phản ánh mức độ gắn kết và quy mô phát triển. Tối ưu hóa nguồn lực và mở rộng cơ hội hợp tác kinh doanh trong hệ sinh thái.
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
              <div className="name">Đối tác phát triển</div>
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
              <p className="inherit">Kế thừa các giá trị của Đối tác phát triển và bổ sung các giá trị sau</p>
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
              <details>
                <summary>Dezon thực sự đang xây dựng điều gì?</summary>
                <div className="ans">
                  <p>Dezon đang phát triển:</p>
                  <ul>
                    {" "}
                    <li>Hệ sinh thái dữ liệu dự án thực tế</li>
                    {" "}
                    <li>Hệ thống đề xuất nhà cung cấp bằng AI</li>
                    {" "}
                    <li>Mạng lưới studio và nhà thầu chất lượng cao</li>
                    {" "}
                    <li>Cơ sở dữ liệu phục vụ việc ra quyết định</li>
                    {" "}
                  </ul>
                  <p>
                    Khi dữ liệu ngành được chuẩn hóa, những thương hiệu có mặt từ đầu sẽ được ghi nhận và ưu tiên trong hệ thống.
                  </p>
                </div>
              </details>
              <details>
                <summary>Dezon tạo ra khách hàng tiềm năng chất lượng bằng cách nào?</summary>
                <div className="ans">
                  <p>
                    Dezon không chỉ tăng lưu lượng truy cập đến trang thương hiệu. Chúng tôi thu thập và xử lý dữ liệu từ quá trình ra quyết định thực tế của chủ đầu tư, kiến trúc sư và studio thi công. Sản phẩm của Supplier được đề xuất dựa trên:
                  </p>
                  <ul>
                    {" "}
                    <li>Loại công trình</li>
                    {" "}
                    <li>Phong cách thiết kế</li>
                    {" "}
                    <li>Ngân sách</li>
                    {" "}
                    <li>Hành vi tìm kiếm và tư vấn</li>
                    {" "}
                  </ul>
                  <p>Lead được hình thành từ nhu cầu cụ thể, không phải từ quảng cáo ngẫu nhiên.</p>
                </div>
              </details>
              <details>
                <summary>Dezon khác gì so với quảng cáo truyền thống hoặc mạng xã hội?</summary>
                <div className="ans">
                  <p>
                    Quảng cáo và mạng xã hội tạo sự chú ý ngắn hạn. Dezon xây dựng tài sản dữ liệu dài hạn, thông minh dần theo thời gian. Supplier không chỉ "hiển thị sản phẩm" mà được tích hợp vào hệ thống dự án thật — nơi quyết định của khách hàng và nhà thầu hình thành.
                  </p>
                  <p>Chúng tôi tập trung vào: định vị thương hiệu, tăng độ tin cậy qua dự án thực tế, và tối ưu đề xuất.</p>
                </div>
              </details>
              {DS_FAQ.map((item, i) => <MucDetails key={i} {...item} />)}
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
