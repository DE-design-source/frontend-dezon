// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/creator/ (bản gốc: html/business/creator/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR } from '../../data/forCreatorsData'

export default function ForCreators() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section className="hero">
        <div className="wrap">
          <h1>
            Phát triển thương hiệu cá nhân, đưa chuyên môn và kinh nghiệm trở thành cầu nối giữa các thương hiệu và khách hàng
          </h1>
          <p className="cta">
            <a className="btn" href="../register/">Ghi danh tại đây</a>
          </p>
          <p className="lead" style={{ marginTop: "34px", maxWidth: "900px", marginLeft: "auto", marginRight: "auto" }}>
            {" Dezon mời gọi các nhà sáng tạo nội dung cùng tham gia hệ sinh thái của Dezon, Trở thành cầu nối giữa Nhà thầu, Nhà cung cấp, Studio thiết kế và khách hàng, đồng thời được Dezon đồng phát triển thương hiệu cá nhân, kết nối các chương trình hợp tác tiềm năng và mở rộng mối quan hệ trong ngành. "}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: "0" }}>
        <div className="wrap center">
          <h2>Vì sao tham gia cùng Dezon</h2>
          <p className="lead">
            Nội dung chân thực cùng năng lực chuyên môn là thứ thuyết phục khách hàng nhanh nhất. Dezon đặt Creator vào đúng vị trí trung tâm của quá trình đó, không chỉ xuất hiện, mà là cầu nối uy tín về mặt chuyên môn giữa các bên trong hệ sinh thái.
          </p>
        </div>
        <div className="wrap" style={{ marginTop: "44px" }}>
          <div className="grid grid-3">
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </div>
              <h3>Cầu nối giữa các bên</h3>
              <p>
                Nội dung của bạn kết nối Nhà thầu, Nhà cung cấp, Studio và khách hàng, biến mỗi dự án thực tế thành một câu chuyện đáng tin cậy.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <h3>Phát triển thương hiệu cá nhân</h3>
              <p>
                Dezon hỗ trợ xây dựng trang hồ sơ Creator chuyên nghiệp, giúp phong cách và năng lực sáng tạo của bạn được nhận diện rõ ràng trong ngành.
              </p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <h3>Tiếp cận cơ hội hợp tác</h3>
              <p>
                Được giới thiệu vào các dự án, chương trình sự kiện và cơ hội hợp tác tiềm năng cùng Nhà thầu, Nhà cung cấp và Studio trong hệ sinh thái Dezon.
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
              <span className="tag">Vai trò của Creator</span>
              {" "}
              <h2>
                Chuyên môn của bạn,
                <br />
                uy tín của ngành
              </h2>
              <p className="lead">
                Dezon xây dựng một mạng lưới Creator đáng tin cậy, nơi mỗi thước phim, mỗi bức ảnh trở thành một phần của dữ liệu dự án — không chỉ đẹp mà còn có giá trị xác thực lâu dài trong mắt chủ đầu tư và đối tác.
              </p>
            </div>
            <div className="panel">
              <h4>Bạn tham gia vào đâu</h4>
              <ul>
                {" "}
                <li>
                  <a href="/du-an/">Thư viện dự án thực tế</a>
                  {" — ghi hình các công trình đã hoàn thiện cùng Nhà thầu và Studio"}
                </li>
                {" "}
                <li>Ấn phẩm truyền thông thương hiệu — sản xuất nội dung cho hồ sơ năng lực của đối tác</li>
                {" "}
                <li>{"Chương trình sự kiện & Workshop — đồng hành ghi hình, đưa tin các sự kiện của hệ sinh thái"}</li>
                {" "}
                <li>Trang hồ sơ Creator — portfolio cá nhân chuẩn ngành trên nền tảng Dezon</li>
                {" "}
                <li>Trình bày các giải pháp kĩ thuật trong các dự án cụ thể</li>
                {" "}
                <li>Xây dựng các tuyến nội dung chuyên sâu riêng biệt, phù hợp với chuyên môn của bạn</li>
                {" "}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <p className="statement">
            Trở thành người kể chuyện đáng tin cậy
            <br />
            cho các dự án kiến trúc, nội thất và xây dựng.
          </p>
        </div>
      </section>
      <section className="section--dark">
        <div className="wrap center">
          <h2>
            Từ sản xuất video đến
            <br />
            một thương hiệu cá nhân bền vững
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
              <h3>Hồ sơ Creator chuẩn ngành</h3>
              <p>
                Portfolio, phong cách và chuyên môn sản xuất nội dung được trình bày chuyên nghiệp, dễ dàng để đối tác tìm thấy và đánh giá.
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
              <h3>Tài sản nội dung tích luỹ</h3>
              <p>Mỗi dự án hợp tác được ghi nhận vào hồ sơ, làm dày thêm danh mục tác phẩm và uy tín của bạn theo thời gian.</p>
            </div>
            <div className="icard">
              <div className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <h3>Tăng cơ hội được chọn</h3>
              <p>Dezon giúp tăng khả năng được giới thiệu và chỉ định trong các dự án cần sản xuất nội dung hình ảnh, video.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "22px" }}>
            Phù hợp với các nhà sáng tạo nội dung có tính chuyên môn cao, đã hoạt động trong lĩnh vực thiết kế kiến trúc và nội thất. Mong muốn phát triển thương hiệu cá nhân, mở rộng mối quan hệ, phát triển thương mại trong hệ sinh thái.
          </p>
          {" "}
          <a className="btn" href="../register/">Đăng ký tham gia</a>
          {" "}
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
                <summary>Dezon thực sự đang xây dựng điều gì cho Creator?</summary>
                <div className="ans">
                  <p>Dezon đang phát triển:</p>
                  <ul>
                    {" "}
                    <li>Hệ sinh thái dữ liệu dự án thực tế cần nội dung hình ảnh, video</li>
                    {" "}
                    <li>Hệ thống kết nối Creator với Nhà thầu, Nhà cung cấp và Studio theo nhu cầu thực tế</li>
                    {" "}
                    <li>Mạng lưới Creator chất lượng cao trong ngành kiến trúc – xây dựng</li>
                    {" "}
                    <li>Cơ sở dữ liệu portfolio phục vụ việc lựa chọn Creator phù hợp</li>
                    {" "}
                  </ul>
                  <p>Khi hệ sinh thái được chuẩn hóa, những Creator có mặt từ đầu sẽ được ghi nhận và ưu tiên giới thiệu.</p>
                </div>
              </details>
              <details>
                <summary>Creator được kết nối với dự án bằng cách nào?</summary>
                <div className="ans">
                  <p>
                    Dezon không chỉ đăng tin tìm Creator ngẫu nhiên. Chúng tôi phân tích nhu cầu thực tế của Nhà thầu, Nhà cung cấp và Studio — loại dự án, phong cách hình ảnh mong muốn, khu vực và ngân sách — để giới thiệu Creator phù hợp nhất.
                  </p>
                  <p>Cơ hội hợp tác hình thành từ nhu cầu cụ thể, không phải từ việc chào giá tràn lan.</p>
                </div>
              </details>
              <details>
                <summary>Dezon khác gì so với việc tự nhận job hoặc đăng portfolio trên mạng xã hội?</summary>
                <div className="ans">
                  <p>
                    Mạng xã hội giúp bạn được nhìn thấy trong chốc lát. Dezon xây dựng một hồ sơ năng lực tích lũy lâu dài — nơi mỗi dự án đã thực hiện được ghi nhận, liên kết với công trình thật và đối tác thật.
                  </p>
                  <p>Creator không chỉ "đăng bài" mà được tích hợp vào hệ thống dự án đang diễn ra trong ngành.</p>
                </div>
              </details>
              <details>
                <summary>Creator có thể kỳ vọng những lợi ích gì khi tham gia?</summary>
                <div className="ans">
                  <p>Giá trị không chỉ đến từ số lượng job. Đó còn là:</p>
                  <ul>
                    {" "}
                    <li>Cơ hội tiếp cận các dự án và thương hiệu uy tín trong ngành</li>
                    {" "}
                    <li>Được giới thiệu bởi hệ thống dựa trên phong cách và chuyên môn</li>
                    {" "}
                    <li>Tích lũy danh mục tác phẩm gắn với dự án thật</li>
                    {" "}
                    <li>Mở rộng mối quan hệ với Nhà thầu, Nhà cung cấp, Studio và khách hàng</li>
                    {" "}
                    <li>Có thể phát triển thương mại qua việc quảng bá dịch vụ và sản phẩm của bản thân</li>
                    {" "}
                  </ul>
                </div>
              </details>
              <details>
                <summary>Cần chuẩn bị gì để tận dụng tốt hệ sinh thái Dezon?</summary>
                <div className="ans">
                  <p>Để tận dụng sức mạnh nền tảng, Creator cần:</p>
                  <ul>
                    {" "}
                    <li>Cung cấp portfolio và tác phẩm thực tế đã thực hiện</li>
                    {" "}
                    <li>Chuẩn hóa thông tin chuyên môn, phong cách và mức giá tham khảo</li>
                    {" "}
                    <li>Cập nhật hồ sơ định kỳ</li>
                    {" "}
                    <li>Chủ động phản hồi khi được giới thiệu dự án phù hợp</li>
                    {" "}
                  </ul>
                </div>
              </details>
              <details>
                <summary>Tôi có thể gia tăng cơ hội bán hàng nếu trở thành Creator?</summary>
                <div className="ans">
                  <p>
                    Creator hoàn toàn có thể gia tăng cơ hội tiếp cận, quảng bá, và bán hàng thông qua việc sáng tạo và đồng sản xuất nội dung cùng Dezon. Điều này mang lại cơ hội lớn cho việc quảng bá thương hiệu doanh nghiệp của bạn, song song với thương hiệu cá nhân.
                  </p>
                </div>
              </details>
              <details>
                <summary>Lợi thế dài hạn của Creator trên Dezon là gì?</summary>
                <div className="ans">
                  <p>Khác với việc chạy quảng cáo cá nhân ngắn hạn, Dezon tạo ra:</p>
                  <ul>
                    {" "}
                    <li>Tài sản danh mục tác phẩm tích lũy theo thời gian</li>
                    {" "}
                    <li>Uy tín được xây dựng từ các dự án thật, không phải lượt thích ảo</li>
                    {" "}
                    <li>Mối quan hệ bền vững với Nhà thầu, Nhà cung cấp và Studio trong ngành</li>
                    {" "}
                    <li>Cơ hội được ưu tiên giới thiệu khi hệ sinh thái ngày càng mở rộng</li>
                    {" "}
                  </ul>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <BusinessFooter />
    </PageShell>
  )
}
