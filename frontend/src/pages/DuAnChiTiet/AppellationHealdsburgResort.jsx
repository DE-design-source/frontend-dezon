// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /du-an/appellation-healdsburg-resort/ (bản gốc: html/du-an/appellation-healdsburg-resort/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_PROJECT_SLIDER, DS_DZ_PROJ_SCROLL, DS_PROJECT_ROOMS_LIST, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2 } from '../../data/appellationHealdsburgResortData'
import SliderLinkWrapper from './components/SliderLinkWrapper'
import MucLi7 from '../../components/ui/MucLi7'
import ProjectRoomSection from './components/ProjectRoomSection'
import SlideItem from '../../components/ui/SlideItem'

export default function AppellationHealdsburgResort() {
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
                    <a href="/du-an/">Dự án</a>
                  </span>
                  {" "}
                  <i className="fa fa-angle-right" />
                  {" "}
                  <span className="breadcrumb_last" aria-current="page">
                    <a href="https://dezon.vn/tp/khach-san/">Khách Sạn</a>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="single_project pt-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-3" />
            <div className="col-lg-9">
              <div className="row mb-4">
                <div className="col-12">
                  <h1 className="fs-64 fw-medium mb-4">Appellation Healdsburg Resort</h1>
                </div>
              </div>
              <div className="slider_wrapper">
                <div className="project_slider">
                  <div className="item">
                    <figure style={{ position: "relative" }}>
                      {" "}
                      <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-1024x683.jpg" data-fav-title="Appellation Healdsburg Resort" data-fav-url="/du-an/appellation-healdsburg-resort/" data-fav-thumb="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-1024x683.jpg" aria-label="Yêu thích">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>
                      {" "}
                      <a href="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-1024x683.jpg" data-fancybox="project-gallery-54782" className="slider-link-wrapper">
                        {" "}
                        <img src="/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-scaled.jpg" alt="" className="img-fluid skip-lazy w-100" />
                        {" "}
                      </a>
                    </figure>
                  </div>
                  {DS_PROJECT_SLIDER.map((item, i) => <SliderLinkWrapper key={i} {...item} />)}
                </div>
                <div className="project__arrows">
                  <div className="prev_arrow">
                    <noscript />
                    <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" className="lazyload img-fluid" alt="Prev" />
                  </div>
                  <div className="next_arrow">
                    <noscript />
                    <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" className="lazyload img-fluid" alt="Next" />
                  </div>
                </div>
              </div>
              <div className="project_info mb-5 pb-5">
                <div className="row">
                  <div className="col-lg-6">
                    <table className="table table-borderless fs-14 jtable mb-0" id="dz-sec-info">
                      <tbody>
                        <tr>
                          <td width="35%" className="fw-bold">DỰ ÁN:</td>
                          <td className="fw-medium">Appellation Healdsburg Resort</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">DIỆN TÍCH:</td>
                          <td className="fw-medium">34400m2</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">ĐỊA ĐIỂM:</td>
                          <td className="cl-blue">
                            <a href="https://dezon.vn/khu-vuc/california/">California</a>
                            {", "}
                            <a href="https://dezon.vn/quoc-gia/my/">Mỹ</a>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-bold">KIẾN TRÚC SƯ:</td>
                          <td className="fw-medium">John Hill</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">NHÀ THẦU THI CÔNG:</td>
                          <td className="fw-medium">
                            <a href="https://dezon.vn/nha-thau/r-d-olson-construction/">R.D. Olson Construction</a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="col-lg-6">
                    <table className="table table-borderless fs-14 jtable mb-0">
                      <tbody>
                        <tr>
                          <td width="35%" className="fw-bold">CÔNG TY:</td>
                          <td className="cl-blue">
                            <a href="/studio/edg-design/">EDG Design</a>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-bold">NHÓM THIẾT KẾ:</td>
                          <td className="fw-medium">Vũ Duy Anh, EDG Design</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">NĂM HOÀN THIỆN:</td>
                          <td className="cl-blue">
                            <a href="/du-an/?nam_hoan_thien=2025">2025</a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="dz-proj-menu">
            <div className="container">
              <ul className="dz-proj-scroll">
                <li className="is-active">
                  <a href="#dz-sec-info">Thông tin</a>
                </li>
                {DS_DZ_PROJ_SCROLL.map((item, i) => <MucLi7 key={i} {...item} />)}
              </ul>
            </div>
          </div>
          <style>{".dz-proj-menu{width:100%;border-bottom:1px solid #ececec;margin-bottom:28px;}\n        .dz-proj-scroll{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:28px;padding-left:0;margin-bottom:0;list-style:none;scrollbar-width:none;-ms-overflow-style:none;}\n        .dz-proj-scroll::-webkit-scrollbar{display:none;}\n        .dz-proj-scroll li{flex:0 0 auto;white-space:nowrap;}\n        .dz-proj-scroll li a{display:block;padding:14px 0;font-size:16px;color:#737373;text-decoration:none;border-bottom:2px solid transparent;transition:color .15s;}\n        .dz-proj-scroll li a:hover{color:#0a0a0a;}\n        .dz-proj-scroll li.is-active a{color:#0a0a0a;font-weight:600;border-bottom-color:#0a0a0a;}\n        @media(max-width:767px){.dz-proj-scroll{gap:20px}.dz-proj-scroll li a{font-size:14px;padding:12px 0}}"}</style>
          <div className="project-rooms-wrapper position-relative" id="dz-sec-rooms">
            <div id="project-rooms-list">
              {DS_PROJECT_ROOMS_LIST.map((item, i) => <ProjectRoomSection key={i} {...item} />)}
            </div>
            <div className="rooms_overlay" />
            <div className="row mb-5" id="load-more-rooms-container">
              <div className="col-lg-3" />
              <div className="col-lg-9">
                <div className="text-center mt-4">
                  {" "}
                  <a data-dz-raw-href="javascript:void(0);" id="btn-ajax-load-more" className="btn btn-black rounded-pill fs-14 px-4" style={{ background: "#F5F5F5", border: "1px solid #F5F5F5", color: "#0A0A0A", transition: "all 0.3s ease" }} data-post-id="54782" data-offset="4" data-loading-text="Đang tải...">
                    {" Xem thêm "}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-5 pb-4 dz-proj-block" id="dz-sec-contractor">
            <div className="row">
              <div className="col-lg-3" />
              <div className="col-lg-9">
                <h2 className="fs-34 fw-bold mb-2">Nhà thầu</h2>
                <p className="dz-proj-sub">Đơn vị thi công công trình này trên thư viện dữ liệu Dezon.</p>
                <div className="dz-proj-ctr">
                  {" "}
                  <a className="dz-proj-ctr-logo" href="https://dezon.vn/nha-thau/r-d-olson-construction/" style={{
                    backgroundImage: "url(/wp-content/uploads/2026/12/appellation_healdsburg_small_folia_bar_day-2-scaled.jpg)",
                  }} />
                  <div className="dz-proj-ctr-idt">
                    {" "}
                    <a className="dz-proj-ctr-name" href="https://dezon.vn/nha-thau/r-d-olson-construction/">
                      R.D. Olson Construction
                    </a>
                    <div className="dz-proj-ctr-meta">
                      <b>1</b>
                      {" dự án trên Dezon"}
                    </div>
                  </div>
                  <div className="dz-proj-ctr-cta">
                    {" "}
                    <a className="dz-proj-btn" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20nh%E1%BA%ADn%20b%C3%A1o%20gi%C3%A1%20thi%20c%C3%B4ng%20t%E1%BB%AB%20nh%C3%A0%20th%E1%BA%A7u%20R.D.%20Olson%20Construction" rel="nofollow">
                      Nhận báo giá
                    </a>
                    {" "}
                    <a className="dz-proj-btn dz-proj-btn-ghost" href="https://dezon.vn/nha-thau/r-d-olson-construction/">
                      Xem hồ sơ
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <style>{".dz-proj-sub{color:#737373;font-size:15px;margin-bottom:22px;}\n    .dz-proj-prodgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}\n    .dz-proj-prod{display:block;text-decoration:none;color:#0a0a0a;}\n    .dz-proj-prod-img{display:block;width:100%;padding-bottom:100%;background:#f5f5f5 center/cover no-repeat;border-radius:10px;}\n    .dz-proj-prod-name{display:block;margin-top:10px;font-size:14px;line-height:1.4;}\n    .dz-proj-prod-meta{display:block;margin-top:3px;font-size:12.5px;color:#8a8a8a;line-height:1.35;}\n    .dz-proj-prod-link{display:block;text-decoration:none;color:inherit;}\n    /* link thương hiệu / hạng mục: giữ đúng màu xám của dòng meta, chỉ gạch chân khi rê vào */\n    .dz-proj-prod-meta a{color:inherit;text-decoration:none;}\n    .dz-proj-prod-meta a:hover{color:#0a0a0a;text-decoration:underline;}\n    .dz-proj-prod-link:hover .dz-proj-prod-name{text-decoration:underline;}\n    .dz-proj-supscroll{display:flex;gap:14px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none;-ms-overflow-style:none;margin-bottom:8px;cursor:grab;}\n    .dz-proj-supscroll::-webkit-scrollbar{display:none;}\n    /* đang kéo: đổi con trỏ + khoá hover/chọn chữ để cảm giác giống kéo thật */\n    .dz-proj-supscroll.is-dragging{cursor:grabbing;user-select:none;}\n    /* 🐛 BẢN CŨ TẮT pointer-events NGAY KHI BẤM CHUỘT (class is-dragging gắn ở mousedown)\n       => cú click không bao giờ tới thẻ <a>, người dùng tưởng thẻ NCC \"chưa gắn link\"\n       (Cao Hưng báo 11/08 23:03). Nay chỉ tắt khi ĐÃ kéo thật (is-dragmoved). */\n    .dz-proj-supscroll.is-dragmoved .dz-proj-supcard{pointer-events:none;}\n    .dz-supnav-wrap{position:relative;}\n    /* Cao Hưng 14/08: cụm nút nằm góc phải ngang tiêu đề, KHÔNG đè lên thẻ NCC nữa. */\n    .dz-supnav-bar{position:absolute;top:4px;right:0;display:flex;gap:8px;z-index:3;}\n    .dz-supnav{width:40px;height:40px;border-radius:50%;border:1px solid #e0e0e0;background:#fff;\n        color:#0A0A0A;display:flex;align-items:center;justify-content:center;cursor:pointer;\n        box-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;padding:0;}\n    /* ép ĐEN tuyệt đối: bản cũ dùng currentColor nên có máy render ra xanh lá */\n    .dz-supnav svg{stroke:#0A0A0A;color:#0A0A0A;}\n    .dz-supnav:hover{box-shadow:0 4px 16px rgba(0,0,0,.16);}\n    .dz-supnav.is-off{opacity:.28;pointer-events:none;}\n    @media(max-width:991px){.dz-supnav-bar{display:none;}}\n    .dz-proj-supcard{flex:0 0 260px;border:1px solid #ececec;border-radius:12px;padding:14px 16px;text-decoration:none;color:#0a0a0a;transition:border-color .15s;}\n    .dz-proj-supcard:hover{border-color:#0a0a0a;color:#0a0a0a;}\n    .dz-proj-supname{display:block;font-size:15px;font-weight:600;line-height:1.3;}\n    .dz-proj-supdesc{display:block;margin-top:6px;font-size:12.5px;color:#8a8a8a;line-height:1.45;}\n    /* rep Cao Hưng 06/08: ẩn slider NCC dài, chỉ giữ thẻ gọn */\n    #project_suppliers_container, .project-suppliers-wrapper .supplier-nomedia-list{display:none !important;}\n    .dz-proj-chips{display:flex;flex-wrap:wrap;gap:10px;}\n    .dz-proj-chip{display:inline-block;padding:8px 16px;border:1px solid #e5e5e5;border-radius:999px;font-size:14px;color:#0a0a0a;text-decoration:none;transition:border-color .15s;}\n    .dz-proj-chip:hover{border-color:#0a0a0a;color:#0a0a0a;}\n    .dz-proj-ctr{display:flex;align-items:center;gap:16px;flex-wrap:wrap;border:1px solid #ececec;border-radius:14px;padding:16px 18px;}\n    .dz-proj-ctr-logo{width:72px;height:72px;border-radius:10px;background:#f0f0f0 center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:600;color:#b3b3b3;text-decoration:none;flex:0 0 auto;}\n    .dz-proj-ctr-idt{flex:1 1 200px;}\n    .dz-proj-ctr-name{font-size:19px;font-weight:600;color:#0a0a0a;text-decoration:none;}\n    .dz-proj-ctr-meta{font-size:14px;color:#737373;margin-top:4px;}\n    .dz-proj-ctr-cta{display:flex;gap:10px;flex-wrap:wrap;}\n    .dz-proj-btn{display:inline-block;background:#1a1a1a;color:#fff;font-size:14px;font-weight:600;padding:10px 18px;border-radius:999px;text-decoration:none;border:1px solid #1a1a1a;}\n    .dz-proj-btn:hover{color:#fff;opacity:.85;}\n    .dz-proj-btn-ghost{background:#fff;color:#1a1a1a;border-color:#d4d4d4;}\n    .dz-proj-btn-ghost:hover{color:#1a1a1a;border-color:#1a1a1a;opacity:1;}\n    @media(max-width:991px){.dz-proj-prodgrid{grid-template-columns:repeat(3,1fr);}}\n    @media(max-width:600px){.dz-proj-prodgrid{grid-template-columns:repeat(2,1fr);gap:14px;}}"}</style>
          <div className="row">
            <div className="col-lg-3" />
            <div className="col-lg-9">
              <div className="project-content mb-5 border-bottom-0 pb-0 position-relative" id="dz-sec-intro">
                <h2 className="fs-34 fw-bold mb-5">Giới thiệu dự án</h2>
                <div className="project_desc_wrapper collapsed">
                  <div className="project_editor_content">
                    <style>{".dz-il{text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px;color:inherit;font-weight:600}.dz-il:hover{opacity:.7}"}</style>
                    <p data-pm-slice="1 1 []">
                      Appellation Healdsburg là dự án khách sạn được phát triển tại vùng Sonoma, California – khu vực nổi tiếng với văn hóa sản xuất rượu vang, những vườn nho trải dài và nhịp sống đặc trưng của các thị trấn nhỏ nước Mỹ. Khác với mô hình khách sạn truyền thống lấy trải nghiệm lưu trú làm trọng tâm, dự án được xây dựng từ câu chuyện của một gia đình gắn bó lâu đời với lĩnh vực ẩm thực, cùng tinh thần của người đầu bếp – nơi căn bếp, bàn ăn và những cuộc gặp gỡ trở thành trung tâm của trải nghiệm.
                    </p>
                    <p>
                      Đồng hành cùng thương hiệu từ những ngày đầu, GĐ Vũ Duy Anh và đội ngũ thiết kế đã tham gia phát triển nhận diện thương hiệu, concept không gian và các tiêu chuẩn thiết kế cho dự án. Thay vì tạo nên một khách sạn xa hoa với những khu vực chức năng tách biệt, Appellation Healdsburg hướng đến cảm giác như bước vào ngôi nhà của một người đầu bếp: gần gũi, cởi mở và luôn có những trải nghiệm ẩm thực hiện diện trong đời sống thường ngày. Tư duy này được thể hiện xuyên suốt từ cách tổ chức sảnh đón, khu vực nhà hàng, không gian ngoài trời đến các phòng lưu trú và hoạt động kết nối cộng đồng địa phương.
                    </p>
                    <h2>Từ câu chuyện gia đình đến định hướng thương hiệu</h2>
                    <p>
                      {"Điểm khởi đầu của Appellation Healdsburg không nằm ở một phong cách kiến trúc hay ngôn ngữ nội thất cụ thể, mà đến từ câu chuyện của những người sáng lập. Trong đó, Charlie Palmer là đầu bếp có nhiều năm hoạt động trong ngành F&B, sở hữu hệ thống nhà hàng tại Mỹ và quốc tế. Cùng với đối tác Chris, ông phát triển một thương hiệu hospitality mới, lấy văn hóa ẩm thực và trải nghiệm của người đầu bếp làm nền tảng."}
                    </p>
                    <p>
                      Với định hướng đó, căn bếp không đơn thuần là nơi chuẩn bị món ăn mà trở thành hình ảnh trung tâm, chi phối cách thương hiệu được nhận diện và cách không gian được tổ chức. Những quyết định thiết kế đều xoay quanh câu chuyện của một gia đình có truyền thống làm ẩm thực, từ nguồn nguyên liệu, cách chế biến cho đến tinh thần hiếu khách và sự kết nối giữa con người.
                    </p>
                    <p>
                      Đây cũng là lý do dự án không đi theo mô típ của một khách sạn thông thường. Thay vì tạo ra một sảnh đón lớn với quầy lễ tân mang tính giao dịch, Appellation Healdsburg hướng đến cảm giác thân thuộc như khi bước vào nhà của một người đầu bếp. Khách đến không chỉ để nhận phòng mà còn được chào đón bằng đồ ăn, thức uống và những trải nghiệm gắn với câu chuyện của thương hiệu.
                    </p>
                    <p>
                      Appellation Healdsburg đồng thời là dự án đầu tiên được triển khai trong hệ thống thương hiệu này. Vì vậy, quá trình thiết kế không chỉ giải quyết yêu cầu của một công trình đơn lẻ mà còn đặt nền móng cho bộ tiêu chuẩn nhận diện và thiết kế, làm cơ sở phát triển những khách sạn tiếp theo.
                    </p>
                    <h2>Sonoma – Khi bản sắc địa phương trở thành nền tảng thiết kế</h2>
                    <p>
                      Sonoma là một trong những vùng sản xuất rượu vang nổi tiếng tại Mỹ, với hệ thống vườn nho, nhà máy rượu và những trang trại được duy trì qua nhiều thế hệ. Hoạt động trồng nho, thu hoạch và thưởng thức rượu vang đã trở thành một phần trong đời sống kinh tế, văn hóa cũng như trải nghiệm du lịch của khu vực.
                    </p>
                    <p>
                      {"Đặc điểm tự nhiên của vùng đất này góp phần hình thành nên bản sắc riêng. Những thung lũng nằm giữa các dãy núi, địa hình sườn dốc thuận lợi cho việc trồng nho cùng khí hậu có bốn mùa rõ rệt tạo nên "}
                      <a className="dz-il" href="https://dezon.vn/tp/canh-quan/">cảnh quan</a>
                      {" đặc trưng. Bên cạnh đó, các thị trấn nhỏ vẫn lưu giữ nhiều công trình có tuổi đời hàng trăm năm, những ngôi nhà mái ngói, vườn cây và nhịp sống chậm rãi – điều mà người dân địa phương vẫn gọi là "}
                      <em>small town charm</em>
                      .
                    </p>
                    <p>
                      Thay vì chỉ sử dụng những hình ảnh vườn nho hay rượu vang như yếu tố trang trí, thiết kế Appellation Healdsburg khai thác bản sắc Sonoma ở nhiều lớp khác nhau. Từ bảng màu, vật liệu, cảnh quan đến cách tổ chức các hoạt động trong khách sạn, tất cả đều hướng đến việc tái hiện mối liên hệ giữa con người và vùng đất.
                    </p>
                    <p>
                      Điều này thể hiện rõ trong lựa chọn vật liệu tự nhiên, các sắc độ lấy cảm hứng từ cảnh quan địa phương và những chi tiết gợi nhắc đến hoạt động canh tác. Không gian không hướng đến sự xa hoa hay phô diễn vật liệu đắt tiền, mà tạo cảm giác gần gũi, như thể công trình vốn đã thuộc về vùng đất này.
                    </p>
                    <h2>Tổ chức không gian như một ngôi nhà của người đầu bếp</h2>
                    <p>
                      Một trong những thay đổi đáng chú ý nhất của dự án nằm ở cách tổ chức khu vực công cộng. Thay vì tạo ra một sảnh lobby rộng lớn, thoáng đãng với các chức năng được phân định rõ ràng như mô hình khách sạn quen thuộc, Appellation Healdsburg bố trí nhiều khu vực trải nghiệm đan xen, tạo nên cảm giác thân mật của một ngôi nhà.
                    </p>
                    <p>
                      Ngay khi bước vào, khách không bắt gặp quầy lễ tân mà được dẫn đến khu vực lò sưởi ở vị trí trung tâm. Đây không chỉ là điểm nhấn thị giác mà còn được xác định như một nơi gặp gỡ, kết nối xuyên suốt thời gian lưu trú. Khách có thể hẹn nhau tại đây trước khi ra ngoài dùng bữa, tham gia các hoạt động hoặc quay trở lại sau một ngày trải nghiệm.
                    </p>
                    <p>
                      Khu vực reception được đặt bên cạnh và thiết kế như một đảo bếp thay vì quầy tiếp tân thông thường. Phía sau là hệ kệ trưng bày thớt, ly và các vật dụng liên quan đến ẩm thực; tủ rượu cũng được tích hợp vào không gian. Đáng chú ý, khu vực này không phô bày những thiết bị thường thấy tại quầy lễ tân như máy tính hay máy in. Thay vào đó, trải nghiệm đầu tiên dành cho khách là một ly rượu và món ăn chào đón.
                    </p>
                    <p>
                      Cách tổ chức này không chỉ tạo ra dấu ấn riêng cho thương hiệu mà còn xuất phát từ bài toán vận hành. Với mô hình khách sạn thông thường, quầy lễ tân thường tập trung hoạt động vào khoảng thời gian khách check-in và check-out. Trong khi đó, đảo bếp tại Appellation Healdsburg được định hướng hoạt động liên tục từ sáng đến tối, kết hợp nhiều chức năng khác nhau. Khách có thể quay lại đây để được hỗ trợ, thưởng thức đồ uống hoặc tiếp tục trải nghiệm ẩm thực, tương tự cách một người chủ nhà đón tiếp khách trong chính ngôi nhà của mình.
                    </p>
                    <h2>Ẩm thực là trung tâm của toàn bộ trải nghiệm</h2>
                    <p>
                      {"Tại Appellation Healdsburg, F&B không được xem là một tiện ích bổ sung cho hoạt động lưu trú mà là yếu tố định hình toàn bộ trải nghiệm hospitality. Điều này được thể hiện qua cách các khu vực ăn uống, quầy bar, cảnh quan và hoạt động trải nghiệm được kết nối với nhau."}
                    </p>
                    <p>
                      Thay vì chỉ bố trí nhà hàng phục vụ theo những khung giờ cố định, khách sạn duy trì khả năng phục vụ đồ ăn xuyên suốt ngày. Ngay cả khi nhà hàng không hoạt động theo thực đơn thông thường, khách vẫn có thể được chuẩn bị món ăn khi có nhu cầu. Cách tiếp cận này phản ánh tinh thần hiếu khách của một người đầu bếp: trải nghiệm ẩm thực không bị giới hạn trong một khung giờ hay một không gian nhất định.
                    </p>
                    <p>
                      {"Bên cạnh những khu vực thưởng thức món ăn và đồ uống, khách còn có thể tham gia các hoạt động như thu hoạch tại vườn, cắm hoa, tìm hiểu quy trình làm rượu từ nho và những trải nghiệm liên quan đến đời sống địa phương. Khu vườn của người đầu bếp – "}
                      <em>chef garden</em>
                      {" – được bố trí trong khuôn viên để trồng rau củ và các loại nguyên liệu phục vụ thực đơn. Qua đó, mối liên hệ giữa nguyên liệu, người chế biến và món ăn được đưa đến gần hơn với khách lưu trú."}
                    </p>
                    <p>
                      Lò sưởi, quầy bar và những khu vực ngồi ngoài trời cũng góp phần kéo dài trải nghiệm sau bữa ăn. Khách có thể tiếp tục thưởng thức một ly rượu, dùng món tráng miệng hoặc trò chuyện cùng bạn bè trong không khí thư thái của vùng Sonoma.
                    </p>
                    <p>
                      Không gian ăn uống ngoài trời được đầu tư với số lượng chỗ ngồi tương đương khu vực bên trong. Nhiều lò sưởi được bố trí xung quanh để khách có thể sử dụng không gian này vào buổi tối hoặc trong những thời điểm thời tiết se lạnh. Đây là cách thiết kế phản hồi trực tiếp với tập quán sinh hoạt của người dân địa phương, vốn yêu thích việc dùng bữa và dành thời gian ngoài trời.
                    </p>
                    <h2>Vật liệu, ánh sáng và những dấu ấn của vùng đất</h2>
                    <p>
                      Ngôn ngữ nội thất tại Appellation Healdsburg được phát triển từ bảng màu tự nhiên của cảnh quan Sonoma. Những sắc xanh gợi nhắc đến vườn nho, kết hợp cùng màu gỗ, màu đất và các vật liệu có bề mặt mộc mạc, tạo nên cảm giác gần gũi thay vì xa cách.
                    </p>
                    <p>
                      Gỗ thông là một trong những vật liệu được sử dụng xuyên suốt. Bên cạnh đó, gạch brick, da và vải được lựa chọn linh hoạt cho các hạng mục nội thất, tạo nên sự đa dạng về chất cảm giữa những khu vực chức năng. Dù có sự thay đổi trong cách kết hợp vật liệu, tổng thể vẫn giữ được mối liên hệ với bảng màu và cảnh quan bản địa.
                    </p>
                    <p>
                      Ánh sáng cũng được xem là một thành phần quan trọng trong việc định hình cảm xúc không gian. Theo chia sẻ của anh Duy Anh, thiết kế chiếu sáng cần được nghiên cứu ngay từ giai đoạn phát triển concept, với nhiều lớp ánh sáng khác nhau: từ trên xuống, theo phương ngang và từ dưới lên. Các kịch bản chiếu sáng được thiết lập để phù hợp với từng thời điểm, mùa trong năm và hoạt động của khách sạn.
                    </p>
                    <p>
                      Việc xây dựng kịch bản giúp duy trì sự nhất quán trong trải nghiệm. Thay vì để mỗi nhân viên tự điều chỉnh ánh sáng theo cảm nhận cá nhân, hệ thống được thiết lập với những chế độ vận hành cụ thể, đảm bảo không gian giữ đúng tinh thần thiết kế trong suốt quá trình sử dụng.
                    </p>
                    <p>
                      Các chi tiết trang trí và sản phẩm thủ công cũng được lựa chọn từ những đơn vị, xưởng sản xuất nhỏ trong khu vực. Những tác phẩm này không chỉ làm phong phú thêm không gian mà còn tạo cơ hội để khách tiếp cận với sản phẩm của nghệ nhân địa phương. Một số sản phẩm được trưng bày trong khách sạn còn có thể được khách tìm hiểu và mua trực tiếp thông qua các đơn vị thực hiện.
                    </p>
                    <h2>Không gian sự kiện – Nơi khách sạn kết nối với cộng đồng</h2>
                    <p>
                      Một điểm đáng chú ý khác của Appellation Healdsburg là cách dự án mở rộng vai trò của khách sạn ra ngoài hoạt động lưu trú và phục vụ ăn uống. Công trình được định hướng trở thành nơi tổ chức các hoạt động văn hóa, sự kiện và gặp gỡ cộng đồng, gắn liền với đời sống của vùng Sonoma.
                    </p>
                    <p>
                      {"Khu vực tổ chức sự kiện "}
                      <em>The Range</em>
                      {" được phát triển từ hình ảnh những nhà kho, khu chuồng trại trong các trang trại trước đây. Không gian gợi nhắc đến cấu trúc của một công trình nông trại với hệ khung gỗ, vật liệu hoàn thiện mộc mạc và khu bếp mở. Trong các buổi tiệc cưới hoặc sự kiện, hoạt động chế biến món ăn được đưa ra trước thực khách, tiếp tục duy trì tinh thần ẩm thực làm trung tâm của thương hiệu."}
                    </p>
                    <p>
                      Đáng chú ý, thiết kế của khu vực này được tính toán để có thể sử dụng ngay mà không cần phụ thuộc quá nhiều vào việc trang trí bổ sung. Kiến trúc, vật liệu và nội thất đã mang sẵn bản sắc của địa phương, vì vậy người tổ chức chỉ cần bổ sung một số chi tiết như hoa để phù hợp với chủ đề sự kiện. Cách làm này vừa giữ được tinh thần nguyên bản của không gian, vừa giảm bớt chi phí và công đoạn chuẩn bị cho người sử dụng.
                    </p>
                    <p>
                      {"Bên cạnh đó, khách sạn còn tổ chức những hoạt động định kỳ dành cho cộng đồng. Chẳng hạn, "}
                      <em>Local Night</em>
                      {" vào tối thứ Tư tạo điều kiện để người dân địa phương đến sử dụng dịch vụ với mức ưu đãi riêng, thưởng thức âm nhạc trực tiếp và gặp gỡ nhau. Các phiên chợ nông sản, sự kiện giới thiệu rượu vang hay những hoạt động liên quan đến thu hoạch cũng góp phần đưa đời sống địa phương vào trong khuôn viên khách sạn."}
                    </p>
                    <p>
                      Với cách tiếp cận này, Appellation Healdsburg không chỉ khai thác cảnh quan và văn hóa Sonoma để tạo nên trải nghiệm cho du khách, mà còn chủ động tạo ra những điểm kết nối với cộng đồng. Khách sạn trở thành một phần trong nhịp sống của khu vực, thay vì chỉ là một điểm đến tách biệt.
                    </p>
                    <h2>Từ không gian lưu trú đến trải nghiệm nhất quán</h2>
                    <p>
                      Trong khu vực phòng ngủ, tinh thần thiết kế tiếp tục được duy trì thông qua bảng màu và những chi tiết gợi nhắc đến cảnh quan xung quanh. Hình ảnh các luống nho được chuyển hóa thành họa tiết trên đầu giường, đồng thời xuất hiện trong cách xử lý màu sắc và các chi tiết trang trí. Sắc xanh từ vườn nho cũng được đưa vào những điểm nhấn như gối và vật liệu nội thất.
                    </p>
                    <p>
                      Thay vì tạo ra sự khác biệt quá lớn giữa khu vực công cộng và không gian riêng tư, thiết kế giữ được tính liên tục về vật liệu, màu sắc và cảm xúc. Nhờ đó, trải nghiệm của khách không bị chia cắt thành những khu vực riêng lẻ mà hình thành một hành trình thống nhất từ sảnh đón, nhà hàng đến phòng lưu trú.
                    </p>
                    <p>
                      Một chi tiết đáng chú ý trong quá trình triển khai là phần lớn các sản phẩm nội thất trong phòng ngủ được sản xuất tại Việt Nam. Đội ngũ đã phối hợp với các đơn vị sản xuất trong nước, thực hiện phòng mẫu tại Bình Dương để chủ đầu tư và các bên liên quan trực tiếp kiểm tra, duyệt mẫu trước khi đóng container vận chuyển sang Mỹ để lắp đặt.
                    </p>
                    <p>
                      Do Appellation là thương hiệu mới và chưa có bộ tiêu chuẩn sản phẩm hoàn chỉnh, các hạng mục nội thất phải được nghiên cứu và phát triển từ đầu. Đội ngũ thiết kế không chỉ triển khai bản vẽ mà còn phải xây dựng tiêu chuẩn sản phẩm, kiểm tra mẫu và kiểm soát độ chính xác trong quá trình gia công. Phòng mẫu đầu tiên vì thế có vai trò quan trọng, vừa hoàn thiện trải nghiệm của dự án hiện tại, vừa trở thành cơ sở tham chiếu cho những khách sạn tiếp theo trong cùng hệ thống.
                    </p>
                    <h2>Khi thiết kế phải bắt đầu từ tư duy vận hành</h2>
                    <p>
                      Qua câu chuyện Appellation Healdsburg, có thể thấy thiết kế hospitality không chỉ là quá trình tổ chức hình khối, lựa chọn vật liệu hay tạo nên một không gian đẹp về mặt thị giác. Mỗi quyết định đều cần được đặt trong mối quan hệ với trải nghiệm thực tế và cách công trình vận hành.
                    </p>
                    <p>
                      {"Đặc biệt với những dự án lấy F&B làm trọng tâm, người thiết kế cần hiểu rõ hoạt động phía sau mỗi không gian: đầu bếp cần gì, nhân viên phục vụ di chuyển ra sao, khu vực rửa chén được tổ chức thế nào và các thiết bị trong bếp cần được bố trí ở đâu. Một nhà hàng có thể sở hữu thiết kế ấn tượng nhưng vẫn gặp nhiều bất cập nếu luồng di chuyển, khoảng cách giữa các khu vực hay quy trình phục vụ không được tính toán phù hợp."}
                    </p>
                    <p>
                      {"Từ kinh nghiệm làm việc trong lĩnh vực F&B và hospitality, anh Duy Anh cho rằng người làm thiết kế cần trực tiếp trải nghiệm công việc vận hành để hiểu rõ đặc thù ngành nghề. Với những kiến trúc sư muốn theo đuổi thiết kế nhà hàng hoặc "}
                      <a className="dz-il" href="https://dezon.vn/tp/quan-ca-phe/">quán cà phê</a>
                      {", việc dành thời gian làm việc thực tế trong môi trường F&B sẽ giúp họ nhìn nhận không gian từ góc độ của người sử dụng và người vận hành, thay vì chỉ đứng ở vị trí của người thiết kế."}
                    </p>
                    <p>
                      Đây cũng là một trong những điểm khác biệt trong cách tiếp cận của Appellation Healdsburg. Thiết kế không tách rời hoạt động kinh doanh, mà được xây dựng cùng với chiến lược thương hiệu, trải nghiệm khách hàng và sự tham gia của cộng đồng địa phương.
                    </p>
                    <h2>Kết luận</h2>
                    <p>
                      Appellation Healdsburg cho thấy một hướng tiếp cận hospitality nơi ẩm thực trở thành nền tảng để kết nối kiến trúc, nội thất, thương hiệu và văn hóa bản địa. Từ hình ảnh ngôi nhà của người đầu bếp, câu chuyện của gia đình sáng lập đến cảnh quan vườn nho và nhịp sống tại Sonoma, mỗi yếu tố đều được chuyển hóa thành một phần của trải nghiệm không gian.
                    </p>
                    <p>
                      Giá trị của dự án không chỉ nằm ở cách tạo nên một khách sạn có bản sắc riêng, mà còn ở tư duy tổ chức trải nghiệm xuyên suốt: nơi khách được chào đón bằng món ăn và thức uống, có thể khám phá văn hóa địa phương, gặp gỡ cộng đồng và lưu giữ những ký ức về vùng đất mình đã đi qua.
                    </p>
                    <p>
                      Như tinh thần được nhắc đến trong cuộc trò chuyện, bàn ăn là trung tâm của câu chuyện, vị giác mở đầu hành trình khám phá, còn ly rượu vang trở thành điểm kết nối con người. Từ đó, Appellation Healdsburg đặt ra một góc nhìn rộng hơn về thiết kế hospitality: một công trình thành công không chỉ tạo nên không gian đẹp để lưu trú, mà còn góp phần hình thành trải nghiệm, nuôi dưỡng kết nối và tạo ra giá trị cho nơi chốn mà nó hiện diện.
                    </p>
                  </div>
                </div>
                <div className="desc_overlay" />
                <div className="text-center mt-4 position-relative btn_view_more_wrapper" style={{ zIndex: "5" }}>
                  {" "}
                  <a data-dz-raw-href="javascript:void(0);" className="btn btn-black rounded-pill fs-14 px-4 btn_view_more" style={{ background: "#F5F5F5", border: "1px solid #F5F5F5", color: "#0A0A0A" }}>
                    Xem thêm
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-3" />
            <div className="col-lg-9">
              <ul className="share_post fs-18 fw-medium">
                <li>
                  <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fappellation-healdsburg-resort%2F" target="_blank">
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
      <style id="dz-vp-play-css">{".decox_videos .item figure{position:relative;}\n    .dz-vp-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;\n        width:64px;height:64px;border-radius:50%;background:rgba(10,10,10,.62);\n        display:flex;align-items:center;justify-content:center;pointer-events:none;\n        transition:background .15s,transform .15s;}\n    .decox_videos .item figure a:hover .dz-vp-play{background:rgba(10,10,10,.82);transform:translate(-50%,-50%) scale(1.06);}\n    .dz-vp-play svg{margin-left:3px;}"}</style>
      <div className="decox_videos" id="dz-sec-video">
        <div className="container">
          <div className="row">
            <div className="col-lg-3" />
            <div className="col-lg-9">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="fs-34 fw-semibold title_group">Video</h3>
                </div>
                <div className="col-auto">
                  <div className="videos__arrows">
                    <div className="prev_arrow">
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Prev" />
                    </div>
                    <div className="next_arrow">
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="Next" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="slider_videos">
                <div className="item ratio-16-9">
                  <figure>
                    {" "}
                    <a href="https://www.youtube.com/watch?v=XRz12TUXn4c" data-fancybox="project">
                      {" "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/uploads/2026/12/Thumb-no-text.png" alt="Dezon Podcast 08 | Appellation Healdsburg Resort: Thiết kế không gian khách sạn từ câu chuyện ẩm thực" />
                      {" "}
                      <span className="dz-vp-play" aria-hidden="true">
                        {" "}
                        <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff">
                          <path d="M8 5.5v13l11-6.5-11-6.5z" />
                        </svg>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </figure>
                  <div className="meta_info">
                    <h4>
                      <a href="https://www.youtube.com/watch?v=XRz12TUXn4c">
                        Dezon Podcast 08 | Appellation Healdsburg Resort: Thiết kế không gian khách sạn từ câu chuyện ẩm thực
                      </a>
                    </h4>
                  </div>
                </div>
                <div className="item ratio-16-9">
                  <figure>
                    {" "}
                    <a href="https://www.youtube.com/shorts/XRz12TUXn4c" data-fancybox="project">
                      {" "}
                      <span className="dz-vp-play" aria-hidden="true">
                        {" "}
                        <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff">
                          <path d="M8 5.5v13l11-6.5-11-6.5z" />
                        </svg>
                        {" "}
                      </span>
                      {" "}
                    </a>
                  </figure>
                  <div className="meta_info">
                    <h4>
                      <a href="https://www.youtube.com/shorts/XRz12TUXn4c">
                        Appellation Healdsburg Resort: Thiết kế không gian khách sạn từ câu chuyện ẩm thực |Dezon Podcast 08
                      </a>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="related_projects_wrapper related_project_category section-padding" style={{ paddingTop: "40px", paddingBottom: "60px" }}>
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <h3 className="fs-32 fw-medium mb-0">Dự án liên quan</h3>
            </div>
          </div>
          <div className="row gy-lg-5 gy-4 gx-lg-4 gx-2">
            <div className="col-lg-4 col-6">
              <div className="item_post">
                <figure className="project-slide-wrapper">
                  {" "}
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/06/Panorama-Nha-Trang-2.jpg" data-fav-title="Panorama Nha Trang" data-fav-url="https://dezon.vn/du-an/panorama-nha-trang/" data-fav-thumb="/wp-content/uploads/2026/06/Panorama-Nha-Trang-2.jpg" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/studio/finko-ida/" className="post_studio">By Finko IDA</a>
                  {" "}
                  <a href="https://dezon.vn/du-an/panorama-nha-trang/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2026/06/Panorama-Nha-Trang-2-720x480.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="Panorama Nha Trang" />
                      </div>
                      {DS_SLIDER_TRACK.map((item, i) => <SlideItem key={i} {...item} />)}
                    </div>
                    {" "}
                  </a>
                  <div className="slider-nav">
                    {" "}
                    <span className="nav-arrow prev-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span className="nav-arrow next-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      {" "}
                    </span>
                  </div>
                  <div className="meta-bottom-left" />
                  <div className="post_cate d-none d-lg-flex">
                    {" "}
                    <a href="https://dezon.vn/tp/khach-san/">Khách Sạn</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/khach-san/">{" Khách Sạn "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/panorama-nha-trang/">Panorama Nha Trang</a>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-6">
              <div className="item_post">
                <figure className="project-slide-wrapper">
                  {" "}
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/11/saha-casa-boutique-ho-khue-architects_banner1-1024x768.jpg" data-fav-title="Saha Casa Boutique" data-fav-url="https://dezon.vn/du-an/saha-casa-boutique/" data-fav-thumb="/wp-content/uploads/2025/11/saha-casa-boutique-ho-khue-architects_banner1-1024x768.jpg" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/studio/ho-khue-architects-alpes/" className="post_studio">
                    By Ho Khue Architects (ALPES)
                  </a>
                  {" "}
                  <a href="https://dezon.vn/du-an/saha-casa-boutique/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2025/11/saha-casa-boutique-ho-khue-architects_banner1-720x540.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Saha Casa Boutique" />
                      </div>
                      {DS_SLIDER_TRACK_2.map((item, i) => <SlideItem key={i} {...item} />)}
                    </div>
                    {" "}
                  </a>
                  <div className="slider-nav">
                    {" "}
                    <span className="nav-arrow prev-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span className="nav-arrow next-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      {" "}
                    </span>
                  </div>
                  <div className="meta-bottom-left" />
                  <div className="post_cate d-none d-lg-flex">
                    {" "}
                    <a href="https://dezon.vn/tp/khach-san/">Khách Sạn</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/khach-san/">{" Khách Sạn "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/saha-casa-boutique/">Saha Casa Boutique</a>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-6">
              <div className="item_post">
                <figure className="project-slide-wrapper">
                  {" "}
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/05/Shilla-Monogram-4-1024x589.jpg" data-fav-title="Resort 5* Shilla Monogram Quảng Nam" data-fav-url="https://dezon.vn/du-an/resort-5-shilla-monogram-quang-nam/" data-fav-thumb="/wp-content/uploads/2026/05/Shilla-Monogram-4-1024x589.jpg" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/studio/within-light-studio/" className="post_studio">By Within Light Studio</a>
                  {" "}
                  <a href="https://dezon.vn/du-an/resort-5-shilla-monogram-quang-nam/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2026/05/Shilla-Monogram-4-720x414.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Resort 5* Shilla Monogram Quảng Nam" />
                      </div>
                      <div className="slide-item ">
                        <noscript />
                        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/05/Shilla-Monogram-5-720x479.jpg" className="lazyload img-fluid" alt="" />
                      </div>
                      <div className="slide-item ">
                        <noscript />
                        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2026/05/Shilla-Monogram-3-720x509.jpg" className="lazyload img-fluid" alt="" />
                      </div>
                    </div>
                    {" "}
                  </a>
                  <div className="slider-nav">
                    {" "}
                    <span className="nav-arrow prev-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span className="nav-arrow next-slide">
                      {" "}
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      {" "}
                    </span>
                  </div>
                  <div className="meta-bottom-left" />
                  <div className="post_cate d-none d-lg-flex">
                    {" "}
                    <a href="https://dezon.vn/tp/khach-san/">Khách Sạn</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/khach-san/">{" Khách Sạn "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/resort-5-shilla-monogram-quang-nam/">
                          Resort 5* Shilla Monogram Quảng Nam
                        </a>
                      </h4>
                    </div>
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
        <button id="decox-chat-toggle" className="mode-dark">
          {" "}
          <span className="toggle-text">Ask Dezon</span>
          {" "}
        </button>
        <div id="decox-chat-window" className="hidden">
          <div className="chat-header">
            {" "}
            <span>Ask Dezon</span>
            {" "}
            <a href="#" id="decox-chat-clear" style={{ fontSize: "12px", whiteSpace: "nowrap" }}>Clear chat</a>
            <div className="chat-actions">
              {" "}
              <button id="decox-chat-close" type="button">×</button>
            </div>
          </div>
          <div id="decox-chat-messages" />
          <div id="decox-suggestions-container" className="hidden">
            {" "}
            <button className="suggestion-btn">Phong cách này là gì?</button>
            {" "}
            <button className="suggestion-btn">Giá thiết kế dự án này?</button>
            {" "}
            <button className="suggestion-btn">Giá thi công dự án này?</button>
            {" "}
            <button className="suggestion-btn">Thời gian thiết kế bao lâu?</button>
            {" "}
            <button className="suggestion-btn">Thời gian thi công bao lâu?</button>
            {" "}
            <button className="suggestion-btn">Vật liệu này là gì?</button>
          </div>
          <div className="chat-input-area">
            {" "}
            <input type="text" id="decox-chat-input" placeholder="Nhập tin nhắn..." />
            {" "}
            <button id="decox-chat-send">
              {" "}
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
              {" "}
            </button>
          </div>
        </div>
      </div>
      <div id="decox-lightbox" className="hidden">
        {" "}
        <span id="decox-lightbox-close">×</span>
        {" "}
        <noscript />
        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" id="decox-lightbox-img" data-src="" />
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fappellation-healdsburg-resort%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fappellation-healdsburg-resort%2F"} rel="nofollow" data-dz-acctpop-go="">
              Đăng nhập
            </a>
          </div>
        </div>
      </div>
      <style>{".dz-acctpop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;}\n.dz-acctpop[hidden]{display:none;}\n.dz-acctpop__overlay{position:absolute;inset:0;background:rgba(10,10,10,.55);opacity:0;transition:opacity .25s ease;}\n.dz-acctpop__card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:16px;padding:36px 32px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease;font-family:inherit;}\n.dz-acctpop.is-open .dz-acctpop__overlay{opacity:1;}\n.dz-acctpop.is-open .dz-acctpop__card{transform:none;opacity:1;}\n.dz-acctpop__close{position:absolute;top:12px;right:16px;border:0;background:transparent;font-size:26px;line-height:1;color:#9a9a9a;cursor:pointer;padding:4px;}\n.dz-acctpop__close:hover{color:#0a0a0a;}\n/* Logo GỐC Dezon (SVG) thay vì chữ \"DEZON\" — deck UxUi S13 */\n.dz-acctpop__logo{margin-bottom:18px;line-height:0;}\n.dz-acctpop__logo img{height:26px;width:auto;display:inline-block;}\n.dz-acctpop__title{font-size:22px;font-weight:700;color:#0a0a0a;margin:0 0 10px;}\n.dz-acctpop__desc{font-size:15px;line-height:1.5;color:#555;margin:0 0 22px;}\n.dz-acctpop__cta{display:block;width:100%;background:#0a0a0a;color:#fff;font-weight:600;font-size:16px;padding:13px 16px;border-radius:999px;text-decoration:none;transition:background .2s ease;}\n.dz-acctpop__cta:hover{background:#000;color:#fff;}\n.dz-acctpop__login{margin-top:16px;font-size:14px;color:#555;}\n.dz-acctpop__login a{color:#0a0a0a;font-weight:600;text-decoration:underline;}\n@media (max-width:420px){.dz-acctpop__card{padding:30px 22px 24px;}}\n/* 28/10: trên điện thoại hộp giữa màn che gần hết nội dung (màn 375px, hộp rộng tới 420px).\n   Đổi thành DẢI DƯỚI ĐÁY: nội dung phía trên vẫn đọc được, lớp mờ nhạt hơn và không chặn\n   thao tác. Giữ nguyên kiểu hộp giữa màn trên máy tính. */\n@media (max-width:640px){\n  .dz-acctpop{align-items:flex-end;padding:0;}\n  .dz-acctpop__overlay{background:rgba(10,10,10,.22);pointer-events:none;}\n  .dz-acctpop__card{max-width:none;border-radius:18px 18px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));\n    text-align:left;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(100%);}\n  .dz-acctpop.is-open .dz-acctpop__card{transform:none;}\n  .dz-acctpop__logo{margin-bottom:10px;}\n  .dz-acctpop__logo img{height:22px;}\n  .dz-acctpop__title{font-size:18px;margin:0 0 6px;}\n  .dz-acctpop__desc{font-size:14px;margin:0 0 14px;}\n  .dz-acctpop__cta{padding:12px 16px;font-size:15px;}\n  .dz-acctpop__login{margin-top:10px;font-size:13px;}\n  .dz-acctpop__close{top:10px;right:12px;font-size:24px;}\n}"}</style>
      <style id="dz-pft-scroll">{".pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}"}</style>
      <style id="dz-podcast-player-size">{"/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */"}</style>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
    </PageShell>
  )
}
