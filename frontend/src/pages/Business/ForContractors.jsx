// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/contractor/ (bản gốc: html/business/contractor/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR, BIZ_LINKS, DS_MUC_LI, DS_GRID, DS_STATS, DS_BLIST, DS_TIER, DS_TIER_2, DS_TIER_3, DS_FAQ, DS_MUC_DIV } from '../../data/forContractorsData'
import MucLi2 from '../../components/ui/MucLi2'
import Panel from './components/Panel'
import Stat from './components/Stat'
import MucLi3 from './components/MucLi3'
import Perk from './components/Perk'
import MucDetails from './components/MucDetails'
import MucDiv2 from './components/MucDiv2'

export default function ForContractors() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section className="hero">
        <div className="wrap">
          <h1>
            Ghi danh và kết nối đến
            <br />
            cộng đồng chủ đầu tư, kiến trúc sư
            <br />
            và dự án tại Việt Nam
          </h1>
          <p className="cta">
            <a className="btn" href="/business/register/">Ghi danh vào Dezon</a>
          </p>
          <p className="lead" style={{ marginTop: "34px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
            {" Dezon là nền tảng dữ liệu kết nối Nhà thầu thi công với Chủ đầu tư, Kiến trúc sư và Studio thiết kế trong ngành kiến trúc, nội thất và xây dựng tại Việt Nam. Quyết định chọn đơn vị thi công thường được hình thành rất sớm — ngay từ giai đoạn khái toán và lập kế hoạch. Dezon đưa năng lực thi công của bạn vào đúng thời điểm đó, giúp thương hiệu xuất hiện khi chủ đầu tư và kiến trúc sư đang tìm kiếm, so sánh và lựa chọn nhà thầu. "}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: "0" }}>
        <div className="wrap center">
          <h2>Tham gia vào quyết định sớm nhất của dự án</h2>
          <p className="lead">
            Phần lớn quyết định chọn nhà thầu được định hình ngay ở bước khái toán và lập kế hoạch thi công. Nếu năng lực của bạn không xuất hiện ở thời điểm này, cơ hội trúng thầu sẽ giảm đáng kể. Dezon đưa hồ sơ năng lực thi công của bạn tham gia trực tiếp vào hệ thống tư vấn AI, nơi ngân sách, quy mô và yêu cầu kỹ thuật được phân tích để đề xuất nhà thầu phù hợp.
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
              <h3>Khi hồ sơ năng lực là lợi thế</h3>
              <p>
                Một hồ sơ đầy đủ gồm dự án đã thi công, quy mô, chuyên môn, đội ngũ, tiến độ và mức giá tham khảo giúp chủ đầu tư nhanh chóng đánh giá và ra quyết định.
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
                Hệ thống phân tích loại công trình, quy mô, ngân sách và khu vực triển khai để đề xuất nhà thầu phù hợp, không mang tính quảng cáo tràn lan.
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
                Liên kết năng lực thi công với các công trình đã hoàn thiện kèm hình ảnh và đánh giá khách hàng. Uy tín được chứng minh bằng dự án thật, không phải lời quảng cáo.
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
                Mục tiêu của Dezon không chỉ là tăng lượt hiển thị mà là tăng xác suất trúng thầu. Khi năng lực thi công của bạn xuất hiện trong những ngữ cảnh tư vấn ngân sách, thiết kế và triển khai, bạn đang tham gia trực tiếp vào quá trình chọn nhà thầu của chủ đầu tư. Đây là tác động sâu hơn nhiều so với việc chỉ được liệt kê trong một danh bạ nhà thầu.
              </p>
            </div>
            <div className="panel">
              <h4>Năng lực của bạn tham gia vào đâu</h4>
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
            Đưa năng lực thi công của bạn vào trung tâm quá trình ra quyết định của chủ đầu tư và kiến trúc sư.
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
            Dezon phát triển hệ thống gợi ý dựa trên dữ liệu dự án, ngân sách và tiêu chí kỹ thuật, nhằm rút ngắn quá trình tìm kiếm nhà thầu và nâng cao độ chính xác của quyết định. Nhà thầu có hồ sơ đầy đủ, minh bạch và được cấu trúc chuẩn sẽ có lợi thế hiển thị cao hơn trong các đề xuất và chỉ định. Dữ liệu công trình không chỉ phục vụ truyền thông, đó là nền tảng để được chọn khi các dự án tương tự được triển khai.
          </p>
          <p style={{ marginTop: "34px" }}>
            <a className="btn btn--onDark" href="/gioi-thieu/">Tìm hiểu thêm</a>
          </p>
        </div>
      </section>
      <section>
        <div className="wrap center">
          <h2>
            Từ hồ sơ năng lực đến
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
                Hồ sơ đầy đủ về dự án, năng lực thi công, đội ngũ, chứng chỉ và đánh giá khách hàng, giúp chủ đầu tư nhanh chóng tra cứu và tin tưởng.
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
                Mỗi công trình hoàn thiện được ghi nhận vào hồ sơ, làm dày thêm dữ liệu năng lực và uy tín của bạn theo thời gian.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <h3>Tăng khả năng được chỉ định</h3>
              <p>
                Dezon giúp tăng khả năng được cân nhắc và chỉ định trong các quyết định chọn thầu của chủ đầu tư và kiến trúc sư.
              </p>
            </div>
          </div>
          <div className="grid grid-3" style={{ marginTop: "36px" }}>
            {DS_GRID.map((item, i) => <Panel key={i} {...item} />)}
          </div>
        </div>
      </section>
      <section className="section--soft">
        <div className="wrap center">
          {" "}
          <span className="tag">Trang thương hiệu</span>
          {" "}
          <h2>Một trang website thương hiệu</h2>
          <p className="lead">
            Chỉ với vài bước ghi danh, bạn sở hữu ngay một trang thương hiệu riêng, chuẩn ngành, tối ưu hiển thị trên mọi thiết bị — nơi chủ đầu tư nhìn thấy toàn bộ năng lực thi công của bạn chỉ trong một trang.
          </p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-2" style={{ alignItems: "center" }}>
            <div className="bshot">
              <div className="chrome">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
                <span className="barline" />
              </div>
              <div className="cover" />
              <div className="card-body">
                <div className="id-row">
                  <div>
                    <div className="avatar">VC</div>
                    <h3>Viet Constructions</h3>
                    <p className="role">Nhà thầu thi công trọn gói · TP. Hồ Chí Minh</p>
                    {" "}
                    <span className="badge">✓ Growth Partner</span>
                    {" "}
                  </div>
                </div>
                <div className="stats">
                  {DS_STATS.map((item, i) => <Stat key={i} {...item} />)}
                </div>
                <div className="gallery">
                  <div className="ph" />
                  <div className="ph" />
                  <div className="ph" />
                  <div className="ph" />
                </div>
                <div className="foot-row">
                  <p className="rating">
                    {"Chuyên môn: "}
                    <b>Nhà phố · Biệt thự · Cải tạo</b>
                  </p>
                  {" "}
                  <a className="btn btn--outline" href="#">Xem hồ sơ đầy đủ</a>
                  {" "}
                </div>
              </div>
            </div>
            <div>
              <ul className="blist">
                {" "}
                {DS_BLIST.map((item, i) => [i > 0 && ' ', <MucLi3 key={i} {...item} />])}
                {" "}
              </ul>
              <p className="cta" style={{ marginTop: "18px" }}>
                <a className="btn" href="/business/register/">{"Ghi danh & khởi tạo trang thương hiệu"}</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "22px" }}>
            Phù hợp với các nhà thầu coi năng lực thi công, và chất lượng bàn giao là lợi thế cạnh tranh; mong muốn được tìm thấy đúng lúc chủ đầu tư ra quyết định, gia tăng khách hàng tiềm năng.
          </p>
          {" "}
          <a className="btn" href="/business/register/">Đăng ký tham gia</a>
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
            nhà thầu của bạn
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
              <p className="desc">
                Bắt đầu số hóa hồ sơ năng lực chuyên nghiệp. Khởi tạo trang thương hiệu và tham gia cộng đồng nhà thầu.
              </p>
              {" "}
              <a className="btn btn--outline" href="/business/register/">Bắt đầu</a>
              {" "}
              {DS_TIER.map((item, i) => <Perk key={i} {...item} />)}
            </div>
            <div className="tier tier--hi">
              <div className="name">Đối tác phát triển</div>
              <div className="en">Growth Partner</div>
              <p className="desc">
                Gia tăng độ phủ và cơ hội trúng thầu. Ưu tiên hiển thị, tiếp cận rộng hơn với các dự án và tham gia các chương trình sự kiện.
              </p>
              {" "}
              <a className="btn" href="/business/register/">Bắt đầu</a>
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
              <a className="btn btn--outline" href="/business/register/">Bắt đầu</a>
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
                    <li>Hệ thống đề xuất nhà thầu bằng AI</li>
                    {" "}
                    <li>Mạng lưới chủ đầu tư, kiến trúc sư và nhà thầu chất lượng cao</li>
                    {" "}
                    <li>Cơ sở dữ liệu phục vụ việc ra quyết định chọn thầu</li>
                    {" "}
                  </ul>
                  <p>
                    Khi dữ liệu ngành được chuẩn hóa, những nhà thầu có mặt từ đầu sẽ được ghi nhận và ưu tiên trong hệ thống.
                  </p>
                </div>
              </details>
              <details>
                <summary>Dezon tạo ra khách hàng tiềm năng chất lượng bằng cách nào?</summary>
                <div className="ans">
                  <p>
                    Dezon không chỉ tăng lưu lượng truy cập đến trang thương hiệu. Chúng tôi thu thập và xử lý dữ liệu từ quá trình ra quyết định thực tế của chủ đầu tư và kiến trúc sư. Nhà thầu được đề xuất dựa trên:
                  </p>
                  <ul>
                    {" "}
                    <li>Loại công trình</li>
                    {" "}
                    <li>{"Quy mô & ngân sách thi công"}</li>
                    {" "}
                    <li>Khu vực triển khai</li>
                    {" "}
                    <li>Hành vi tìm kiếm và tư vấn</li>
                    {" "}
                  </ul>
                  <p>Lead được hình thành từ nhu cầu cụ thể, không phải từ quảng cáo ngẫu nhiên.</p>
                </div>
              </details>
              <details>
                <summary>Dezon khác gì so với danh bạ nhà thầu hoặc mạng xã hội?</summary>
                <div className="ans">
                  <p>
                    Danh bạ và mạng xã hội chỉ liệt kê thông tin liên hệ hoặc tạo sự chú ý ngắn hạn. Dezon xây dựng tài sản dữ liệu dài hạn, thông minh dần theo thời gian. Nhà thầu không chỉ "được liệt kê" mà được tích hợp vào hệ thống dự án thật — nơi quyết định của chủ đầu tư hình thành.
                  </p>
                  <p>
                    Chúng tôi tập trung vào: định vị năng lực thi công, tăng độ tin cậy qua dự án thực tế, và tối ưu đề xuất đúng đối tượng.
                  </p>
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
