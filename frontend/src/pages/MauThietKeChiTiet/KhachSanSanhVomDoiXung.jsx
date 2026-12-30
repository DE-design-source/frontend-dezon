// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/ (bản gốc: html/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_TOC_LIST, DS_MUC_TR, DS_DZ_MTK_CTA_CARD, DS_SECOND_HIGHLIGHT, DS_POST_ITEM } from '../../data/khachSanSanhVomDoiXungData'
import TocItem from './components/TocItem'
import MucTr3 from './components/MucTr3'
import DzMtkCtaCard from './components/DzMtkCtaCard'
import SecondHighlight2 from '../../components/ui/SecondHighlight2'
import PostItem5 from '../../components/ui/PostItem5'

export default function KhachSanSanhVomDoiXung() {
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
                  <span>
                    <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span className="breadcrumb_last" aria-current="page">
                    <a href="https://dezon.vn/category/mau-thiet-ke/khach-san/">Khách sạn</a>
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
              <div className="dz-mtk-titlerow">
                <h1 className="fs-64 fw-medium mb-4" style={{ fontSize: "clamp(28px,4.2vw,42px)", lineHeight: "1.2" }}>
                  Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh
                </h1>
                <div className="dz-mtk-act">
                  <button type="button" className="dzq-pbtn" data-dzq-project="Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21.5 2.5 11 13" />
                      <path d="M21.5 2.5 15 21.5 11 13 2.5 9z" />
                    </svg>
                    <span>Nhận báo giá</span>
                  </button>
                  <button type="button" className="dzq-pheart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg" data-fav-title="Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh" data-fav-url="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh/" data-fav-thumb="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg" aria-label="Lưu mẫu thiết kế" title="Lưu mẫu thiết kế">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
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
                        <div className="name fw-medium fs-16">Dezon</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="line" />
                  </div>
                  <div className="col-auto">
                    <div>
                      <div className="cl-gray300 fw-medium">Cập nhật</div>
                      <div className="post_date fw-medium fs-16">{" 23 tháng 12 2026"}</div>
                    </div>
                  </div>
                  <div className="col-auto">
                    <div className="cl-gray300 fw-medium">Lượt xem</div>
                    <div className="post_date fw-medium fs-16">
                      {" "}
                      <span id="project-view-count" data-project-id="55604">{" "}</span>
                    </div>
                  </div>
                  <div className="col-lg">
                    <ul className="social fs-18">
                      <li>
                        <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2Fkhach-san%2Fkhach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh%2F" target="_blank">
                          <noscript />
                          <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/facebook2.svg" className="lazyload img-fluid" alt="Facebook Share" />
                        </a>
                      </li>
                      <li>
                        <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=M%E1%BA%ABu%20kh%C3%A1ch%20s%E1%BA%A1n%20%C4%90%E1%BB%8Ba%20Trung%20H%E1%BA%A3i%20s%E1%BA%A3nh%20v%C3%B2m%20%C4%91%E1%BB%91i%20x%E1%BB%A9ng%20v%C3%A0%20ban%20c%C3%B4ng%20ph%E1%BB%A7%20xanh&body=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2Fkhach-san%2Fkhach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh%2F"}>
                          <noscript />
                          <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/mail.svg" className="lazyload img-fluid" alt="Email Share" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="dz-mtk-spec">
                <div className="dz-mtk-spec-c">
                  <div className="dz-mtk-spec-k">Phong cách</div>
                  <div className="dz-mtk-spec-v">Địa Trung Hải</div>
                </div>
                <div className="dz-mtk-spec-c">
                  <div className="dz-mtk-spec-k">Số tầng</div>
                  <div className="dz-mtk-spec-v">2 tầng</div>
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
                    {DS_TOC_LIST.map((item, i) => <TocItem key={i} {...item} />)}
                  </ul>
                </div>
                <p className="wp-block-paragraph">
                  Với khách sạn quy mô nhỏ, ấn tượng ban đầu phụ thuộc nhiều vào việc khách có hiểu ngay cách bố trí của tòa nhà hay không. Một mặt tiền nhiều khối nhô thụt có thể gây chú ý trên ảnh, nhưng khi đến nơi, người kéo hành lý lại phải dừng lại để đoán xem đâu là sảnh, đâu là phòng riêng.
                </p>
                <p className="wp-block-paragraph">
                  Phương án hai tầng này chọn hướng ngược lại: đặt sảnh vào đúng trục giữa, xếp hai cánh cân bằng ở hai bên và để cây xanh làm mềm sự nghiêm trang vốn có của bố cục đối xứng. Mái dốc rộng ôm toàn bộ mặt đứng, vì thế công trình vẫn mang dáng dấp một ngôi nhà nghỉ trong rừng hơn là một trụ sở.
                </p>
                <figure className="wp-block-image size-large">
                  <img loading="lazy" decoding="async" width="1452" height="1083" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg" alt="Mặt tiền đối xứng của khách sạn 2 tầng với sảnh vòm gỗ ở giữa và dải ban công phủ xanh" className="wp-image-55603" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg 1452w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-720x537.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg 1024w" sizes="(max-width: 1452px) 100vw, 1452px" />
                  <figcaption className="wp-element-caption">
                    Mặt tiền đối xứng của khách sạn 2 tầng với sảnh vòm gỗ ở giữa và dải ban công phủ xanh
                  </figcaption>
                </figure>
                <h2 className="wp-block-heading" id="toc-truc-doi-xung-to-chuc-luong-khach-1">
                  Trục đối xứng tổ chức luồng khách
                </h2>
                <p className="wp-block-paragraph">
                  Ý tưởng chủ đạo dựa trên một đường trục chạy từ sân lát đá, qua bậc cấp, tới cửa vòm rồi xuyên hết chiều sâu của sảnh. Khối tường kem ở giữa hơi nhô ra và cao hơn cánh hai bên, nên ngay cả khi đứng lệch một góc, khách vẫn đọc được vị trí cửa chính.
                </p>
                <p className="wp-block-paragraph">
                  Hai cánh tầng trệt mở ra hiên ngồi riêng, mỗi bên có một bộ ghế và vách cửa kính lớn. Cách phân bố này cho phép một cánh dành cho phòng nghỉ sát vườn, cánh còn lại dành cho không gian phục vụ chung như quầy sách hoặc khu ăn nhẹ, mà luồng người ra vào không cắt chéo nhau. Đối xứng ở đây vì thế là công cụ điều phối, không đơn thuần là lựa chọn trang trí.
                </p>
                <h2 className="wp-block-heading" id="toc-bang-vat-lieu-cua-hai-canh-2">Bảng vật liệu của hai cánh</h2>
                <p className="wp-block-paragraph">
                  Phần vật liệu phân thành hai nhóm rõ rệt, nhóm nặng đặt ở tầng trệt và nhóm nhẹ đặt ở tầng trên, cụ thể như sau.
                </p>
                <figure className="wp-block-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Hạng mục</th>
                        <th>Vật liệu</th>
                        <th>Vai trò</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DS_MUC_TR.map((item, i) => <MucTr3 key={i} {...item} />)}
                    </tbody>
                  </table>
                </figure>
                <p className="wp-block-paragraph">
                  Sự tương phản giữa đá xám và tường kem đủ rõ để định vị sảnh, do đó phương án không cần thêm mảng ốp trang trí nào khác.
                </p>
                <h2 className="wp-block-heading" id="toc-dai-bon-cay-chay-suot-ban-cong-3">Dải bồn cây chạy suốt ban công</h2>
                <p className="wp-block-paragraph">
                  Một bồn cây liên tục chạy ngang mặt tiền ở cao độ sàn tầng hai, vòng qua cả phần nóc của khối sảnh. Dương xỉ và cây rủ che bớt chân lan can, khiến ranh giới giữa hai tầng trở thành một đường xanh thay cho cạnh bê tông trơ.
                </p>
                <figure className="wp-block-image size-large">
                  <img loading="lazy" decoding="async" width="1344" height="756" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-1.png" alt="Góc trái cho thấy bồn cây chạy suốt ban công, tường đá xám và hiên ngồi trước phòng" className="wp-image-55599" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-1.png 1344w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-1-720x405.png 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-1-1024x576.png 1024w" sizes="(max-width: 1344px) 100vw, 1344px" />
                  <figcaption className="wp-element-caption">
                    Góc trái cho thấy bồn cây chạy suốt ban công, tường đá xám và hiên ngồi trước phòng
                  </figcaption>
                </figure>
                <p className="wp-block-paragraph">
                  {"Nhìn từ bên trái, dải cây này còn gập theo góc nhà, giúp mặt bên có sự tiếp nối thay vì dừng đột ngột ở cạnh tường. Về vận hành, bồn trồng dài cần được chia khoang theo từng phòng để nhân viên chăm sóc từ hành lang kỹ thuật hoặc vào khung giờ trống khách. Khi giải quyết tốt việc tưới và "}
                  <a href="https://shop.dezon.vn/c/vat-lieu-hoan-thien/chong-tham/" className="dz-shop-link" title="Xem chống thấm tại Dezon Shop">
                    chống thấm
                  </a>
                  , đây sẽ là chi tiết nhận diện có chi phí duy trì hợp lý.
                </p>
                <h2 className="wp-block-heading" id="toc-mai-doc-rong-che-kin-mat-ben-4">Mái dốc rộng che kín mặt bên</h2>
                <p className="wp-block-paragraph">
                  Từ phía phải, mái đua vươn khỏi tường khá xa và để lộ lớp trần gỗ ở mặt dưới. Phần đua bảo vệ các ô cửa sổ nhỏ trên tường hông trước mưa tạt, đồng thời giảm lượng nắng xiên chiếu vào phòng cuối dãy trong buổi chiều.
                </p>
                <figure className="wp-block-image size-large">
                  <img loading="lazy" decoding="async" width="2400" height="1340" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-2.jpg" alt="Góc phải khách sạn với mái dốc đua rộng, tường hông sáng màu và khu vườn sát lối đi" className="wp-image-55600" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-2.jpg 2400w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-2-720x402.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-2-1024x572.jpg 1024w" sizes="(max-width: 2400px) 100vw, 2400px" />
                  <figcaption className="wp-element-caption">
                    Góc phải khách sạn với mái dốc đua rộng, tường hông sáng màu và khu vườn sát lối đi
                  </figcaption>
                </figure>
                <p className="wp-block-paragraph">
                  Tường hông được giữ đơn giản, chỉ có các ô cửa vừa đủ thông gió và không gắn ban công, nhờ vậy khách ở phòng bên cạnh không bị nhìn thẳng vào. Lối đi lát đá men theo vườn có thể dùng cho nhân viên phục vụ, tách khỏi trục đón khách phía trước. Sự tiết giảm ở mặt bên giúp ngân sách hoàn thiện tập trung cho những vị trí khách tiếp xúc nhiều.
                </p>
                <h2 className="wp-block-heading" id="toc-hai-lop-vom-o-cua-sanh-5">Hai lớp vòm ở cửa sảnh</h2>
                <p className="wp-block-paragraph">
                  Cửa chính gồm hai đường cong lồng vào nhau: vòm ngoài là khung kính cố định, vòm trong là đôi cánh gỗ mở được. Phần kính bao quanh đưa ánh sáng vào sảnh ngay cả khi cánh cửa khép, còn khung gỗ chia ô giúp giảm cảm giác trống trải của một mảng kính lớn.
                </p>
                <figure className="wp-block-image size-large">
                  <img loading="lazy" decoding="async" width="2400" height="1340" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-3.jpg" alt="Cận cảnh cửa vòm gỗ lồng trong khung kính cong, bậc đá rộng và chậu đất nung hai bên" className="wp-image-55601" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-3.jpg 2400w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-3-720x402.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-3-1024x572.jpg 1024w" sizes="(max-width: 2400px) 100vw, 2400px" />
                  <figcaption className="wp-element-caption">
                    Cận cảnh cửa vòm gỗ lồng trong khung kính cong, bậc đá rộng và chậu đất nung hai bên
                  </figcaption>
                </figure>
                <p className="wp-block-paragraph">
                  Bậc đá trải rộng hơn cửa, đủ chỗ cho nhiều người cùng đứng trong thời điểm đoàn khách trả phòng. Các chậu đất nung đặt so le hai bên vừa định hướng bước chân vừa có thể di chuyển khi tổ chức sự kiện nhỏ. Chỉ với hình học đơn giản và gỗ tự nhiên, khu vực cửa đã đủ sức giữ vai trò tâm điểm.
                </p>
                <h2 className="wp-block-heading" id="toc-hieu-qua-thi-giac-vao-buoi-toi-6">Hiệu quả thị giác vào buổi tối</h2>
                <p className="wp-block-paragraph">
                  {"Vào ban đêm, vòm sảnh sáng đều từ trong ra ngoài và hiện lên như một ô đèn đặt chính giữa mặt tiền. "}
                  <a href="https://shop.dezon.vn/c/chieu-sang/den-roi/" className="dz-shop-link" title="Xem Đèn rọi tại Dezon Shop">
                    Đèn rọi
                  </a>
                  {" dưới gầm ban công quét dọc bề mặt đá, làm rõ độ lồi lõm của từng viên, trong khi hai đèn tường nhấn thêm vào mép khối sảnh."}
                </p>
                <figure className="wp-block-image size-large">
                  <img loading="lazy" decoding="async" width="2400" height="1340" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-4.png" alt="Khách sạn buổi tối với vòm sảnh sáng đèn, trụ cổng đá gắn đèn và sân lát đá phiến" className="wp-image-55602" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-4.png 2400w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-4-720x402.png 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-4-1024x572.png 1024w" sizes="(max-width: 2400px) 100vw, 2400px" />
                  <figcaption className="wp-element-caption">
                    Khách sạn buổi tối với vòm sảnh sáng đèn, trụ cổng đá gắn đèn và sân lát đá phiến
                  </figcaption>
                </figure>
                <p className="wp-block-paragraph">
                  Phối cảnh buổi tối còn gợi ý thêm hai trụ cổng đá có đèn, đánh dấu điểm rẽ cho xe trước khi vào sân. Đây cũng là chỗ thuận tiện để gắn biển hiệu, bởi đèn trụ cung cấp sẵn nguồn sáng và chiều cao phù hợp với tầm mắt người lái. Hệ thống ánh sáng cân đối hai bên giúp bố cục ban ngày được giữ nguyên khi đêm xuống.
                </p>
                <h2 className="wp-block-heading" id="toc-doi-tuong-phu-hop-voi-phuong-an-7">Đối tượng phù hợp với phương án</h2>
                <p className="wp-block-paragraph">
                  Mẫu thiết kế hướng tới chủ đầu tư lưu trú muốn phát triển khách sạn nghỉ dưỡng thấp tầng, ưu tiên trải nghiệm sân vườn và số lượng khách vừa phải. Khu đất nên có bề ngang rộng để hai cánh trải đều, cùng một khoảng sân trước đủ cho xe dừng và quay đầu. Hình thức cân đối cũng thuận lợi cho đơn vị muốn đón tiệc cưới nhỏ hoặc chương trình nghỉ dưỡng của doanh nghiệp.
                </p>
                <p className="wp-block-paragraph">
                  Để nhận tư vấn về mặt bằng, công năng từng cánh và giải pháp cây xanh cho dự án, quý khách hãy liên hệ Dezon để trao đổi cùng đội ngũ thiết kế.
                </p>
                <div className="dz-mtk-cta">
                  <div className="dz-mtk-sum" style={{
                    background: "#fff",
                    border: "1px solid #e6e6e6",
                    borderRadius: "12px",
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    marginTop: "8px",
                  }}>
                    <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.3", fontWeight: "600", color: "#1a1a1a" }}>
                      Tóm tắt bài viết
                    </h3>
                    <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.7", color: "#444", textWrap: "pretty" }}>
                      Phương án khách sạn 2 tầng lấy sảnh vòm làm trục đối xứng, nối hai cánh bằng dải ban công phủ xanh suốt mặt tiền.
                    </p>
                  </div>
                  <section style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "24px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
                        <h2 className="dz-mtk-cta__h" style={{
                          margin: "0",
                          fontSize: "24px",
                          lineHeight: "1.3",
                          fontWeight: "600",
                          letterSpacing: "-0.015em",
                          textWrap: "balance",
                        }}>
                          Công trình công trình đã hoàn thiện trên Dezon
                        </h2>
                        {" "}
                        <a className="dz-mtk-cta__all" href="https://dezon.vn/tp/khach-san/" style={{
                          textDecoration: "none",
                          color: "#111",
                          fontSize: "13px",
                          fontWeight: "500",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          whiteSpace: "nowrap",
                        }}>
                          Xem tất cả
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m9 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                      <p style={{ margin: "0", fontSize: "14px", color: "#777" }}>
                        Tham khảo mẫu công trình thi công thực tế từ các đơn vị thiết kế và thi công
                      </p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: "24px 16px" }}>
                      {" "}
                      {DS_DZ_MTK_CTA_CARD.map((item, i) => [i > 0 && ' ', <DzMtkCtaCard key={i} {...item} />])}
                    </div>
                  </section>
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    marginTop: "40px",
                    paddingTop: "40px",
                    borderTop: "1px solid #eee",
                  }}>
                    <div style={{ fontSize: "20px", lineHeight: "1.3", fontWeight: "600", letterSpacing: "-0.01em", color: "#1a1a1a" }}>
                      Bạn đang ở bước nào trong hành trình xây dựng?
                    </div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                      {" "}
                      <a className="dz-mtk-pill" href="/planning/" target="_blank" rel="noopener noreferrer">Lập kế hoạch</a>
                      {" "}
                      <a className="dz-mtk-pill" href="/studio/">Tìm nhà thiết kế</a>
                      {" "}
                      <a className="dz-mtk-pill" href="/nha-thau/">Tìm nhà thầu</a>
                      {" "}
                      <button type="button" className="dz-mtk-pill" data-dztv-open="">Đăng ký tư vấn</button>
                      {" "}
                      <button type="button" className="dz-mtk-pill dz-mtk-pill--quote" data-dzq-project="Mẫu khách sạn Địa Trung Hải sảnh vòm đối xứng và ban công phủ xanh">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 2 11 13" />
                          <path d="M22 2 15 22l-4-9-9-4 20-7z" />
                        </svg>
                        Nhận báo giá
                      </button>
                    </div>
                  </div>
                </div>
                <style id="dz-mtk-cta-css">{".dz-mtk-cta{margin:32px 0 8px;font-family:'Be Vietnam Pro',sans-serif}\n/* Theme có luật cho `span`/`img` trong nội dung bài với độ ưu tiên cao hơn 1 class → viết 2 class. */\n.dz-mtk-cta .dz-mtk-cta__thumb img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0;margin:0;transition:transform .3s}\n.dz-mtk-cta .dz-mtk-cta__card:hover .dz-mtk-cta__thumb img{transform:scale(1.04)}\n.dz-mtk-cta .dz-mtk-cta__name{display:block}\n.dz-mtk-cta .dz-mtk-cta__all:hover{color:#555!important}\n.dz-mtk-cta .dz-mtk-pill{text-decoration:none;background:#fff;border:1px solid #D6D6D6;color:#111;font-family:inherit;font-size:14px;white-space:nowrap;font-weight:500;line-height:1.3;padding:11px 15px;border-radius:99px;cursor:pointer;transition:border-color .18s ease}\n.dz-mtk-cta .dz-mtk-pill:hover{border-color:#111;color:#111}\n.dz-mtk-cta .dz-mtk-pill--quote{background:linear-gradient(180deg,#4A90F0,#2F6FDB);border-color:transparent;color:#fff;font-weight:600;padding:11px 16px;display:flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(47,111,219,.3);transition:filter .18s ease}\n.dz-mtk-cta .dz-mtk-pill--quote:hover{filter:brightness(1.12);color:#fff;border-color:transparent}\n@media(max-width:767px){.dz-mtk-cta .dz-mtk-cta__h{font-size:20px!important}}"}</style>
                <div className="summary">
                  <h3>Tóm tắt bài viết</h3>
                  <p>
                    Phương án khách sạn 2 tầng lấy sảnh vòm làm trục đối xứng, nối hai cánh bằng dải ban công phủ xanh suốt mặt tiền.
                  </p>
                </div>
              </div>
              <ul className="share_post fs-18 fw-medium">
                <li>
                  <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2Fkhach-san%2Fkhach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh%2F" target="_blank">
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
      <div className="dztv-modal" hidden>
        <div className="dztv-modal__backdrop" data-dztv-close="" />
        <div className="dztv-modal__box" role="dialog" aria-modal="true" aria-labelledby="dztv-h">
          {" "}
          <button type="button" className="dztv-modal__x" data-dztv-close="" aria-label="Đóng">×</button>
          <h3 className="dztv-modal__h" id="dztv-h">Đăng ký tư vấn</h3>
          <p className="dztv-modal__p">Để lại thông tin, đội ngũ Dezon sẽ liên hệ tư vấn miễn phí.</p>
          <form className="dztv-form">
            {" "}
            <label>
              {"Họ và tên "}
              <span>*</span>
              {" "}
              <input type="text" name="name" required autoComplete="name" placeholder="Nguyễn Văn A" />
              {" "}
            </label>
            {" "}
            <label>
              {"Số điện thoại "}
              <span>*</span>
              {" "}
              <input type="tel" name="phone" required autoComplete="tel" placeholder="0xxxxxxxxx" />
              {" "}
            </label>
            {" "}
            <label>
              Nhu cầu tư vấn
              <textarea name="need" rows="3" placeholder="Ví dụ: xây nhà phố 5x20m, cần tư vấn phương án mặt tiền" />
            </label>
            {" "}
            <input type="text" name="website" className="dztv-hp" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <div className="dztv-msg" role="status" />
            {" "}
            <button type="submit" className="dztv-submit">Gửi đăng ký</button>
          </form>
        </div>
      </div>
      <style id="dz-tu-van-css">{".dztv-modal{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px}\n.dztv-modal[hidden]{display:none}\n.dztv-modal__backdrop{position:absolute;inset:0;background:rgba(10,10,10,.45)}\n.dztv-modal__box{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:26px 24px 22px;box-shadow:0 20px 60px -12px rgba(0,0,0,.3);max-height:90vh;overflow:auto}\n.dztv-modal__x{position:absolute;top:10px;right:12px;background:none;border:0;font-size:24px;line-height:1;color:#999;cursor:pointer}\n.dztv-modal__h{font-size:20px;font-weight:700;margin:0 0 6px}\n.dztv-modal__p{font-size:14px;color:#666;margin:0 0 16px}\n.dztv-form label{display:block;font-size:14px;font-weight:600;margin-bottom:12px}\n.dztv-form label span{color:#d33}\n.dztv-form input,.dztv-form textarea{display:block;width:100%;margin-top:6px;padding:10px 12px;border:1px solid #ddd;border-radius:8px;font-size:15px;font-weight:400;font-family:inherit}\n.dztv-form input:focus,.dztv-form textarea:focus{outline:none;border-color:#0A0A0A}\n.dztv-hp{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}\n.dztv-submit{width:100%;height:46px;border:0;border-radius:10px;background:#0A0A0A;color:#fff;font-size:15px;font-weight:600;cursor:pointer}\n.dztv-submit[disabled]{opacity:.6;cursor:default}\n.dztv-msg{font-size:14px;margin:4px 0 10px;display:none}\n.dztv-msg.is-on{display:block}\n.dztv-msg.is-err{color:#d33}\n.dztv-msg.is-ok{color:#137a3d}"}</style>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2Fkhach-san%2Fkhach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fmau-thiet-ke%2Fkien-truc%2Fkhach-san%2Fkhach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh%2F"} rel="nofollow" data-dz-acctpop-go="">
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
      <style>{".dz-acctpop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}\n.dz-acctpop[hidden]{display:none;}\n.dz-acctpop__overlay{position:absolute;inset:0;background:rgba(10,10,10,.55);opacity:0;transition:opacity .25s ease;}\n.dz-acctpop__card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease;font-family:inherit;}\n.dz-acctpop.is-open .dz-acctpop__overlay{opacity:1;}\n.dz-acctpop.is-open .dz-acctpop__card{transform:none;opacity:1;}\n.dz-acctpop__close{position:absolute;top:12px;right:16px;border:0;background:transparent;font-size:26px;line-height:1;color:#9a9a9a;cursor:pointer;padding:4px;}\n.dz-acctpop__close:hover{color:#0a0a0a;}\n/* Logo GỐC Dezon (SVG) thay vì chữ \"DEZON\" — deck UxUi S13 */\n.dz-acctpop__logo{margin-bottom:18px;line-height:0;}\n.dz-acctpop__logo img{height:26px;width:auto;display:inline-block;}\n.dz-acctpop__title{font-size:22px;font-weight:700;color:#0a0a0a;margin:0 0 10px;}\n.dz-acctpop__desc{font-size:15px;line-height:1.5;color:#555;margin:0 0 22px;}\n.dz-acctpop__cta{display:block;width:100%;background:#0a0a0a;color:#fff;font-weight:600;font-size:16px;padding:13px 16px;border-radius:999px;text-decoration:none;transition:background .2s ease;}\n.dz-acctpop__cta:hover{background:#000;color:#fff;}\n.dz-acctpop__login{margin-top:16px;font-size:14px;color:#555;}\n.dz-acctpop__login a{color:#0a0a0a;font-weight:600;text-decoration:underline;}\n@media (max-width:420px){.dz-acctpop__card{padding:30px 22px 24px;}}\n/* 28/10: trên điện thoại hộp giữa màn che gần hết nội dung (màn 375px, hộp rộng tới 420px).\n   Đổi thành DẢI DƯỚI ĐÁY: nội dung phía trên vẫn đọc được, lớp mờ nhạt hơn và không chặn\n   thao tác. Giữ nguyên kiểu hộp giữa màn trên máy tính. */\n@media (max-width:640px){\n  .dz-acctpop{align-items:flex-end;padding:0;}\n  .dz-acctpop__overlay{background:rgba(10,10,10,.22);pointer-events:none;}\n  .dz-acctpop__card{max-width:none;border-radius:18px 18px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));\n    text-align:left;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(100%);}\n  .dz-acctpop.is-open .dz-acctpop__card{transform:none;}\n  .dz-acctpop__logo{margin-bottom:10px;}\n  .dz-acctpop__logo img{height:22px;}\n  .dz-acctpop__title{font-size:18px;margin:0 0 6px;}\n  .dz-acctpop__desc{font-size:14px;margin:0 0 14px;}\n  .dz-acctpop__cta{padding:12px 16px;font-size:15px;}\n  .dz-acctpop__login{margin-top:10px;font-size:13px;}\n  .dz-acctpop__close{top:10px;right:12px;font-size:24px;}\n}"}</style>
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-ppb-css">{".dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}"}</style>
      <div className="dzp-overlay" id="dzp-overlay" role="dialog" aria-modal="true" aria-labelledby="dzp-title" hidden>
        <div className="dzp-modal">
          {" "}
          <button type="button" className="dzp-close" id="dzp-close" aria-label="Đóng">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
          <div className="dzp-head">
            {" "}
            <svg className="dzp-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.3 234.4" role="img" aria-label="DEZON">
              <path fill="#171A1F" d="M556.1,205.3" />
              <path fill="#171A1F" d="M478.9,162.6" />
              <g>
                <g>
                  <path fill="#171A1F" d="M91.3,51.8H36.5c0,0-0.9,0-1.1,0.2c-0.2,0.4,0,0.7,0.4,1.3c2.2,3.1,3.3,6.8,3.3,10.7v96.2c0,1.7,1.3,3.1,3.1,3.1h48.5 c14,0,53.4-8.1,53.4-57.5C144.3,56.3,105.1,51.8,91.3,51.8 M81.5,148H68.6V67.3h12.9c22.7,0,30.8,11.6,30.8,38.5 S102.7,148,81.5,148" />
                </g>
                <path fill="#171A1F" d="M471.6,53.9" />
                <path fill="#171A1F" d="M234.2,75.4c1.3,0,2.4-1.1,2.4-2.4V58.3c0-2.8-2.3-5-5-5h-74.1c-2.8,0-5,2.3-5,5v9.8V73v26v17.3V143v4.6v10.1 c0,2.8,2.3,5,5,5h74.1c2.8,0,5-2.3,5-5V143c0-1.3-1.1-2.4-2.4-2.4h-59.7v-21.9h59.7c1.3,0,2.4-1.1,2.4-2.4V99 c0-1.3-1.1-2.4-2.4-2.4h-59.7V75.4H234.2z" />
                <path fill="#171A1F" d="M36.2,51.8" />
                <path fill="#171A1F" d="M247.9,143.2L305,76.7c0.7-0.9,0.2-2.2-1.1-2.2h-48c-4,0-7.3-3.3-7.3-7.3v-7.1c0-3.8,3.1-6.8,6.8-6.8h79 c1.7,0,3.1,1.4,3.1,3.1V71c0,0.2-0.2,0.7-0.2,0.9l-58,67.4c-0.7,0.9-0.2,2.2,1.1,2.2h52c2.8,0,5,2.4,5,5v8.9c0,3.9-3.2,7.1-7.1,7.1 h-77.1c-3.9,0-7.1-3.2-7.1-7.1v-9c0-0.4,0.1-0.7,0.3-1C247.2,144.4,247.3,144.1,247.9,143.2z" />
                <path fill="#171A1F" d="M452.8,107.7c0,7.7-1.5,14.9-4.4,21.7c-2.8,6.8-7,12.5-12,17.5s-10.9,9-17.7,11.8c-6.8,2.8-14,4.4-21.7,4.4 s-14.9-1.5-21.7-4.4c-6.8-2.8-12.5-6.8-17.5-11.8s-9-10.9-11.8-17.5c-2.8-6.8-4.4-14-4.4-21.7s1.5-14.9,4.4-21.7 c2.8-6.8,6.8-12.7,11.8-17.7s10.9-9,17.5-11.8c6.8-2.8,14-4.4,21.7-4.4s14.9,1.5,21.7,4.4c6.8,2.8,12.7,6.8,17.7,11.8 s9,10.9,12,17.7C451.3,92.7,452.8,99.9,452.8,107.7z M397.3,74.7c-4.6,0-8.7,0.9-12.7,2.6c-3.9,1.7-7.4,4.2-10.3,7.2 c-3.1,3.1-5.2,6.6-7,10.5c-1.7,3.9-2.6,8.1-2.6,12.7s0.9,8.7,2.6,12.7s4.2,7.4,7,10.3c2.8,3.1,6.3,5.2,10.3,7 c3.9,1.7,8.1,2.6,12.7,2.6s8.7-0.9,12.7-2.6c3.9-1.7,7.4-4.2,10.3-7c3.1-2.8,5.2-6.3,7-10.3c1.7-3.9,2.6-8.1,2.6-12.7 S429,99,427.3,95c-1.7-3.9-3.9-7.4-7-10.5c-2.8-3.1-6.3-5.5-10.3-7.2C406,75.6,401.9,74.7,397.3,74.7z" />
                <path fill="#171A1F" d="M547.5,53.3h-6.1c-2.8,0-5,2.2-5,5l0,0v9.3l0,0v53l-51.2-67.4h-22.1h-2.8c0,0-0.9,0-1.1,0.2c-0.2,0.4,0,0.7,0.4,1.3 c2.2,3.1,3.3,6.8,3.3,10.7V148v0.1v9.3c0,0.1,0,0.2,0,0.2c0.1,2.7,2.3,4.8,5,4.8h6.1h12.5V93.1l52.9,69.5H560V53.3H547.5z" />
              </g>
            </svg>
            <h2 className="dzp-title" id="dzp-title">Tôi muốn nhận báo giá của dự án này</h2>
          </div>
          <form id="dzp-form" noValidate>
            <div className="dzp-box">
              <div className="dzp-project" id="dzp-project" />
            </div>
            <div className="dzp-box">
              <div className="dzp-box__title">Thông tin liên hệ</div>
              <div className="dzp-grid">
                {" "}
                <label className="dzp-label" htmlFor="dzp-name">
                  {"Tên "}
                  <span className="req">*</span>
                </label>
                {" "}
                <input className="dzp-input" id="dzp-name" name="name" type="text" placeholder="Nhập tên" maxLength="150" required />
                {" "}
                <label className="dzp-label" htmlFor="dzp-phone">
                  {"Số điện thoại "}
                  <span className="req">*</span>
                </label>
                {" "}
                <input className="dzp-input" id="dzp-phone" name="phone" type="tel" placeholder="0xxxxxxxxx" maxLength="20" required />
                {" "}
                <label className="dzp-label" htmlFor="dzp-email">Email</label>
                {" "}
                <input className="dzp-input" id="dzp-email" name="email" type="email" placeholder="example@email.com" maxLength="150" />
                {" "}
                <label className="dzp-label" htmlFor="dzp-note">Nội dung</label>
                <textarea className="dzp-input dzp-textarea" id="dzp-note" name="note" rows="1" maxLength="3000" placeholder="Nhập yêu cầu tại đây" />
              </div>
            </div>
            {" "}
            <input type="text" className="dzq-hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            {" "}
            <button type="submit" className="dzp-submit">Gửi yêu cầu</button>
            <p className="dzp-msg" id="dzp-msg" role="status" />
          </form>
        </div>
      </div>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
    </PageShell>
  )
}
