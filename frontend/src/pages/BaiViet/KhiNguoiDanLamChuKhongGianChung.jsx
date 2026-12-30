// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/ (bản gốc: html/khi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SECOND_HIGHLIGHT, DS_POST_ITEM } from '../../data/khiNguoiDanLamChuKhongGianChungData'
import SecondHighlight2 from '../../components/ui/SecondHighlight2'
import PostItem5 from '../../components/ui/PostItem5'

export default function KhiNguoiDanLamChuKhongGianChung() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div id="jbreadcrumb" className="fs-18">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="breadcrumb-container">
                <span>
                  <span>
                    <a href="/">Trang Chủ</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span>
                    <a href="/tin-tuc/">Tin tức</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span className="breadcrumb_last" aria-current="page">
                    <a href="https://dezon.vn/category/du-lieu/">Dữ liệu</a>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="single_post">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <h1 className="fs-64 fw-medium mb-4" style={{ fontSize: "clamp(28px,4.2vw,42px)", lineHeight: "1.2" }}>
                Khi người dân làm chủ không gian chung: Bài học từ 3 mô hình đô thị tại Châu Âu và New York
              </h1>
              <div className="project_meta">
                <div className="row align-items-end">
                  <div className="col-auto">
                    <div className="author">
                      <figure>
                        {" "}
                        <img src="/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1.png" alt="Dezon" width="40" height="40" className="img-fluid avatar skip-lazy" />
                      </figure>
                      <div>
                        <div className="cl-gray300 fw-medium">Tác giả</div>
                        <div className="name fw-medium fs-16">Nguyễn Thu Phương</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="line" />
                  </div>
                  <div className="col-auto">
                    <div>
                      <div className="cl-gray300 fw-medium">CẬP NHẬT</div>
                      <div className="post_date fw-medium fs-16">{" 25 tháng 3 2026"}</div>
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="cl-gray300 fw-medium">Lượt xem</div>
                    <div className="post_date fw-medium fs-16">
                      {" "}
                      <span id="project-view-count" data-project-id="17913">{" "}</span>
                    </div>
                  </div>
                  <div className="col-lg">
                    <ul className="social fs-18">
                      <li>
                        <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fkhi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york%2F" target="_blank">
                          <noscript />
                          <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/facebook2.svg" className="lazyload img-fluid" alt="Facebook Share" />
                        </a>
                      </li>
                      <li>
                        <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=Khi%20ng%C6%B0%E1%BB%9Di%20d%C3%A2n%20l%C3%A0m%20ch%E1%BB%A7%20kh%C3%B4ng%20gian%20chung%3A%20B%C3%A0i%20h%E1%BB%8Dc%20t%E1%BB%AB%203%20m%C3%B4%20h%C3%ACnh%20%C4%91%C3%B4%20th%E1%BB%8B%20t%E1%BA%A1i%20Ch%C3%A2u%20%C3%82u%20v%C3%A0%20New%20York&body=https%3A%2F%2Fdezon.vn%2Fkhi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york%2F"}>
                          <noscript />
                          <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/mail.svg" className="lazyload img-fluid" alt="Email Share" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="post_content fs-18">
                <div id="decox_toc" className="decox-toc-wrapper toc-open toc-closed">
                  <div className="toc-header">
                    <p className="toc-title">Mục lục</p>
                    {" "}
                    <span className="toc-toggle" id="toc-toggle-btn">
                      {" "}
                      <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L7 7L13 1" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {" "}
                    </span>
                  </div>
                  <ul className="toc-list">
                    <li className="toc-item toc-h2">
                      <a href="#h-1-nhận-nuoi-một-chiếc-ghế-mo-hinh-bảo-trợ-vật-dụng-cong-cộng-tại-paris">
                        1. "Nhận nuôi một chiếc ghế": Mô hình bảo trợ vật dụng công cộng tại Paris
                      </a>
                    </li>
                    <li className="toc-item toc-h2">
                      <a href="#h-2-vườn-cộng-dồng-tren-dất-do-thị-chia-sẻ-mo-hinh-tự-quản-ly-sản-xuất-thực-phẩm">
                        2. Vườn cộng đồng trên đất đô thị chia sẻ: Mô hình tự quản lý sản xuất thực phẩm
                      </a>
                    </li>
                    <li className="toc-item toc-h2">
                      <a href="#h-3-goc-cộng-dồng-dự-an-cải-tạo-khong-gian-cong-cộng-tại-new-york-thong-qua-hợp-tac-tổ-chức">
                        3. "Góc cộng đồng": Dự án cải tạo không gian công cộng tại New York thông qua hợp tác tổ chức
                      </a>
                      <ul className="sub-menu mt-3" style={{ listStyle: "none", paddingLeft: "0" }}>
                        <li className="toc-item toc-h4">
                          <a href="#h-lời-kết">Lời kết</a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
                <p className="wp-block-paragraph">
                  <em>
                    {"Không gian công cộng không nhất thiết phải là “việc riêng của nhà nước”. Một tư duy mới đang hình thành: "}
                  </em>
                  <strong>
                    <em>Quản lý chia sẻ</em>
                  </strong>
                  <em>
                    . Thay vì chỉ là người sử dụng thụ động, cư dân đang dần trở thành những người bảo trợ, người làm vườn và người đồng thiết kế cho chính khu phố của mình. Dưới đây là 3 bài học thực tiễn cho thấy khi trách nhiệm được phân chia, đô thị sẽ trở nên bền vững và giàu tính nhân văn hơn.
                  </em>
                </p>
                <h2 className="wp-block-heading" id="h-1-nhận-nuoi-một-chiếc-ghế-mo-hinh-bảo-trợ-vật-dụng-cong-cộng-tại-paris">
                  {"1. "}
                  <strong>“Nhận nuôi một chiếc ghế”: Mô hình bảo trợ vật dụng công cộng tại Paris</strong>
                </h2>
                <p className="wp-block-paragraph">
                  Tại Paris, sáng kiến “Nhận nuôi một chiếc ghế” trong Vườn Tuileries là một minh chứng thú vị cho mô hình quản lý dựa trên sự bảo trợ. Thay vì phụ thuộc hoàn toàn vào ngân sách công, chương trình mời gọi các cá nhân hoặc hội nhóm tài trợ kinh phí để phục hồi hoặc đúc mới những chiếc ghế gang lịch sử có từ thế kỷ 19.
                </p>
                <p className="wp-block-paragraph">
                  Mỗi khoản đóng góp sẽ được ghi nhận bằng một biển tên trang nhã gắn trên ghế trong thời hạn mười năm, thiết lập một “quyền tác giả” mang tính biểu tượng mà không làm thay đổi quyền tiếp cận hay sử dụng của công chúng. Dự án này không chỉ hỗ trợ phục hồi 166 chiếc ghế cổ vào năm 2026 mà còn tái định nghĩa ghế ngồi công cộng vừa là di sản kiến trúc, vừa là tài sản dân sự chung được nuôi dưỡng bởi sự tự nguyện của cư dân.
                </p>
                <div className="wp-block-image">
                  <figure className="aligncenter size-large">
                    <img loading="lazy" decoding="async" width="1024" height="768" src="/wp-content/uploads/2026/01/1-7-1024x768.jpg" alt="" className="wp-image-17914" srcSet="/wp-content/uploads/2026/01/1-7-1024x768.jpg 1024w, /wp-content/uploads/2026/01/1-7-720x540.jpg 720w, /wp-content/uploads/2026/01/1-7.jpg 1333w" sizes="(max-width: 1024px) 100vw, 1024px" />
                    <figcaption className="wp-element-caption">
                      <em>
                        Những chiếc ghế gang lịch sử tại vườn Tuileries được duy trì thông qua sự đóng góp và bảo trợ tự nguyện từ chính người dân và các tổ chức
                      </em>
                    </figcaption>
                  </figure>
                </div>
                <h2 className="wp-block-heading" id="h-2-vườn-cộng-dồng-tren-dất-do-thị-chia-sẻ-mo-hinh-tự-quản-ly-sản-xuất-thực-phẩm">
                  {"2. "}
                  <strong>Vườn cộng đồng trên đất đô thị chia sẻ: Mô hình tự quản lý sản xuất thực phẩm</strong>
                </h2>
                <p className="wp-block-paragraph">
                  Cũng tại thành phố Paris – một hình mẫu của đô thị nén với quỹ đất hạn hẹp – chương trình “Bàn tay Xanh” lại mở đường cho mô hình tự quản lý các khu vườn cộng đồng. Tại đây, các chủ đất nhà nước hoặc tư nhân vẫn giữ quyền sở hữu đất, nhưng quyền điều hành và chăm sóc hàng ngày được giao lại cho các hiệp hội cư dân. Để tham gia, các nhóm này phải tuân thủ một bản Hiến chương chung về các quy tắc bảo trì và luôn mở cửa cho công chúng. Mô hình này biến những lô đất trống thành không gian sản xuất thực phẩm và giao lưu xã hội, cho phép cư dân trực tiếp quản trị và tạo ra những “khoảng thở” xanh bền vững ngay giữa lòng phố thị sầm uất.
                </p>
                <div className="wp-block-image">
                  <figure className="aligncenter size-large">
                    <img loading="lazy" decoding="async" width="1024" height="768" src="/wp-content/uploads/2026/01/2-2-1024x768.jpg" alt="" className="wp-image-17915" srcSet="/wp-content/uploads/2026/01/2-2-1024x768.jpg 1024w, /wp-content/uploads/2026/01/2-2-720x540.jpg 720w, /wp-content/uploads/2026/01/2-2.jpg 1333w" sizes="(max-width: 1024px) 100vw, 1024px" />
                    <figcaption className="wp-element-caption">
                      <em>
                        Cư dân trực tiếp điều hành và chăm sóc các khu vườn cộng đồng, biến đất trống thành không gian xanh và nơi sản xuất thực phẩm chung
                      </em>
                    </figcaption>
                  </figure>
                </div>
                <h2 className="wp-block-heading" id="h-3-goc-cộng-dồng-dự-an-cải-tạo-khong-gian-cong-cộng-tại-new-york-thong-qua-hợp-tac-tổ-chức">
                  {"3. "}
                  <strong>“Góc cộng đồng”: Dự án cải tạo không gian công cộng tại New York thông qua hợp tác tổ chức</strong>
                </h2>
                <p className="wp-block-paragraph">
                  Trong khi đó, dự án “Góc cộng đồng” tại New York lại đại diện cho mô hình thiết kế có sự tham gia của cộng đồng trong bối cảnh nhà ở xã hội. Thay vì áp đặt một bản thiết kế từ trên xuống, dự án đã biến một khán đài bê tông cũ kỹ thành một không gian đa năng dựa trên chính khảo sát và nguyện vọng của cư dân khu Morris Houses.
                </p>
                <p className="wp-block-paragraph">
                  Thông qua sự hợp tác giữa các cơ quan công quyền, tổ chức phi lợi nhuận và kiến trúc sư, người dân đã cùng tham gia sáng tạo nên các yếu tố như tường leo núi, bảng thủ công và các thông điệp tích cực. Việc để người dân góp tiếng nói vào quá trình kiến tạo đã biến không gian này thành một tài sản chung đầy tự hào, chứng minh rằng khi trách nhiệm và quyền làm chủ được sẻ chia, môi trường đô thị sẽ trở nên kiên cường và gắn kết hơn bao giờ hết.
                </p>
                <div className="wp-block-image">
                  <figure className="aligncenter size-large">
                    <img loading="lazy" decoding="async" width="1024" height="703" src="/wp-content/uploads/2026/01/3-3-1024x703.jpg" alt="" className="wp-image-17916" srcSet="/wp-content/uploads/2026/01/3-3-1024x703.jpg 1024w, /wp-content/uploads/2026/01/3-3-720x495.jpg 720w, /wp-content/uploads/2026/01/3-3.jpg 1456w" sizes="(max-width: 1024px) 100vw, 1024px" />
                    <figcaption className="wp-element-caption">
                      <em>
                        Không gian sinh hoạt chung tại các khu nhà ở xã hội được cải tạo dựa trên chính nhu cầu và ý tưởng sáng tạo của cộng đồng cư dân địa phương
                      </em>
                    </figcaption>
                  </figure>
                </div>
                <h4 className="wp-block-heading" id="h-lời-kết">Lời kết</h4>
                <p className="wp-block-paragraph">
                  Tựu trung lại, những sáng kiến này đã mở ra một tư duy mới về quyền sở hữu và trách nhiệm trong lòng đô thị hiện đại. Thay vì xem không gian công cộng là một tài sản “vô chủ” chỉ chờ nhà nước chăm sóc, việc phân chia quyền quản trị cho cư dân đã biến mỗi góc phố, mỗi chiếc ghế hay mỗi khu vườn trở thành một phần gắn liền với đời sống và tâm huyết của cộng đồng. Chính sự giao thoa giữa nguồn lực tổ chức và sức sáng tạo cá nhân này là chìa khóa để kiến tạo nên những đô thị không chỉ bền vững về hạ tầng, mà còn giàu bản sắc địa phương và có khả năng gắn kết con người mạnh mẽ hơn bao giờ hết.
                </p>
                <p className="has-text-align-right wp-block-paragraph">
                  <strong>Biên dịch từ nguồn: ArchDaily</strong>
                </p>
              </div>
              <ul className="share_post fs-18 fw-medium">
                <li>
                  <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fkhi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york%2F" target="_blank">
                    <noscript />
                    <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/share.svg" className="lazyload img-fluid" alt="" />
                    {" Chia sẻ bài viết này"}
                  </a>
                </li>
                <li>
                  <a href="#" id="copy-link-button">
                    <noscript />
                    <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/copy.svg" className="lazyload img-fluid" alt="" />
                    <span className="copy-text">Sao chép liên kết bài viết</span>
                  </a>
                </li>
              </ul>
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
      <div className="decox_news">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="fs-48 fw-semibold title_group">Tiêu điểm</h3>
                </div>
                <div className="col-auto">
                  <div className="view_all">
                    {" "}
                    <a href="/tin-tuc/" className="cl-blue fs-18">
                      {"Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="post_featured">
                <figure>
                  {" "}
                  <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                    {" "}
                    <img width="1451" height="1084" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg" className="attachment-full size-full wp-post-image" alt="Chính diện khách sạn 3 tầng với hiên ngói đất nung, tường đá vàng và sảnh vòm giữa rừng thông" decoding="async" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg 1451w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-720x538.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-1024x765.jpg 1024w" sizes="(max-width: 1451px) 100vw, 1451px" loading="eager" />
                    {" "}
                  </a>
                </figure>
                <div className="meta_info">
                  <h4 className="fs-48 fw-medium">
                    <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                      Mẫu khách sạn Địa Trung Hải hiên ngói đất nung và tường đá vàng
                    </a>
                  </h4>
                </div>
              </div>
              <div className="highlight">
                <div className="row">
                  <div className="col-lg-5">
                    <div className="post_highlight">
                      <figure>
                        {" "}
                        <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/">
                          {" "}
                          <img width="1452" height="1083" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg" className="img-fluid wp-post-image" alt="Mặt tiền đối xứng của khách sạn 2 tầng với sảnh vòm gỗ ở giữa và dải ban công phủ xanh" decoding="async" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg 1452w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-720x537.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg 1024w" sizes="(max-width: 1452px) 100vw, 1452px" loading="eager" />
                          {" "}
                        </a>
                        <div className="post_view">
                          <noscript />
                          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                          {" 8"}
                        </div>
                      </figure>
                      <div className="meta_info">
                        <div className="row">
                          <div className="col-auto">
                            <div className="post_cate">
                              {" "}
                              <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
                            </div>
                          </div>
                          <div className="col">
                            <div className="time_reading">10 phút đọc</div>
                          </div>
                        </div>
                        <h4 className="fs-24 fw-medium post_title">
                          <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/">
                            Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh
                          </a>
                        </h4>
                        <div className="desc fs-16 cl-gray400">
                          <p>Phương án khách sạn 2 tầng lấy sảnh vòm làm trục đối xứng, nối hai cánh bằng dải ban công...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-7">
                    {DS_SECOND_HIGHLIGHT.map((item, i) => <SecondHighlight2 key={i} {...item} />)}
                  </div>
                </div>
              </div>
              <div className="space_post py-0">
                <div className="list_post mt-0">
                  <div className="row gy-lg-4">
                    {DS_POST_ITEM.map((item, i) => <PostItem5 key={i} {...item} />)}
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fkhi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fkhi-nguoi-dan-lam-chu-khong-gian-chung-bai-hoc-tu-3-mo-hinh-do-thi-tai-chau-au-va-new-york%2F"} rel="nofollow" data-dz-acctpop-go="">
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
