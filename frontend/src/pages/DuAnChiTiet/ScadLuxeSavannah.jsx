// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /du-an/scad-luxe-savannah/ (bản gốc: html/du-an/scad-luxe-savannah/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_PROJECT_SLIDER, DS_DZ_PROJ_SCROLL, DS_RAW_GALLERY_SOURCE, DS_RAW_GALLERY_SOURCE_2, DS_SLIDER_TRACK, DS_SLIDER_TRACK_2, DS_SLIDER_TRACK_3 } from '../../data/scadLuxeSavannahData'
import SliderLinkWrapper2 from './components/SliderLinkWrapper2'
import MucLi7 from '../../components/ui/MucLi7'
import GallerySourceItem from './components/GallerySourceItem'
import SlideItem from '../../components/ui/SlideItem'

export default function ScadLuxeSavannah() {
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
                    <a href="https://dezon.vn/tp/truong-dai-hoc/">Trường Đại Học</a>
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
                  <h1 className="fs-64 fw-medium mb-4">SCAD LUXE Savannah</h1>
                </div>
              </div>
              <div className="slider_wrapper">
                <div className="project_slider">
                  <div className="item">
                    <figure style={{ position: "relative" }}>
                      {" "}
                      <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-1024x683.jpg" data-fav-title="SCAD LUXE Savannah" data-fav-url="/du-an/scad-luxe-savannah/" data-fav-thumb="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-1024x683.jpg" aria-label="Yêu thích">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>
                      {" "}
                      <a href="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-1024x683.jpg" data-fancybox="project-gallery-55676" className="slider-link-wrapper">
                        {" "}
                        <img src="/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-scaled.jpg" alt="" className="img-fluid skip-lazy w-100" />
                        {" "}
                      </a>
                    </figure>
                  </div>
                  {DS_PROJECT_SLIDER.map((item, i) => <SliderLinkWrapper2 key={i} {...item} />)}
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
                          <td className="fw-medium">SCAD LUXE Savannah</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">DIỆN TÍCH:</td>
                          <td className="fw-medium">232m2</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">ĐỊA ĐIỂM:</td>
                          <td className="cl-blue">
                            <a href="https://dezon.vn/quoc-gia/hoa-ky/">Hoa Kỳ</a>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-bold">KIẾN TRÚC SƯ:</td>
                          <td className="fw-medium">Nguyễn Lâm Chí Thiện</td>
                        </tr>
                        <tr>
                          <td className="fw-bold">NHÀ THẦU THI CÔNG:</td>
                          <td className="fw-medium">
                            <a href="https://dezon.vn/nha-thau/jtvs-builders-inc/">JTVS Builders, Inc.</a>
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
                            <a href="/studio/studio-tho/">STUDIO THO</a>
                          </td>
                        </tr>
                        <tr>
                          <td className="fw-bold">NHÓM THIẾT KẾ:</td>
                          <td className="fw-medium">Nguyễn Lâm Chí Thiện, STUDIO THO</td>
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
              <div className="project-room-section" id="room-phong-hoc">
                <div className="container-fluid ps-0 pe-0">
                  <div className="row align-items-center">
                    <div className="col-lg-3 mb-3 mb-lg-0">
                      <h3 className="section-label mb-0">
                        {" "}
                        <a href="https://dezon.vn/phong/phong-hoc/" className="text-reset text-decoration-none" title="Xem thêm mẫu thiết kế phòng học">
                          {" Phòng học "}
                        </a>
                      </h3>
                    </div>
                    <div className="col-lg-9">
                      <div className="raw-gallery-source" style={{
                        position: "absolute",
                        top: "-9999px",
                        left: "-9999px",
                        opacity: "0",
                        visibility: "hidden",
                        width: "1px",
                        height: "1px",
                        overflow: "hidden",
                      }}>
                        {DS_RAW_GALLERY_SOURCE.map((item, i) => <GallerySourceItem key={i} {...item} />)}
                      </div>
                      <div className="room-slider continuous-3-col-slider" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-room-section" id="room-phong-ve-sinh">
                <div className="container-fluid ps-0 pe-0">
                  <div className="row align-items-center">
                    <div className="col-lg-3 mb-3 mb-lg-0">
                      <h3 className="section-label mb-0">
                        {" "}
                        <a href="https://dezon.vn/phong/phong-ve-sinh/" className="text-reset text-decoration-none" title="Xem thêm mẫu thiết kế phòng vệ sinh">
                          {" Phòng vệ sinh "}
                        </a>
                      </h3>
                    </div>
                    <div className="col-lg-9">
                      <div className="raw-gallery-source" style={{
                        position: "absolute",
                        top: "-9999px",
                        left: "-9999px",
                        opacity: "0",
                        visibility: "hidden",
                        width: "1px",
                        height: "1px",
                        overflow: "hidden",
                      }}>
                        {DS_RAW_GALLERY_SOURCE_2.map((item, i) => <GallerySourceItem key={i} {...item} />)}
                      </div>
                      <div className="room-slider continuous-3-col-slider" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-room-section" id="room-ngoai-that">
                <div className="container-fluid ps-0 pe-0">
                  <div className="row align-items-center">
                    <div className="col-lg-3 mb-3 mb-lg-0">
                      <h3 className="section-label mb-0">
                        {" "}
                        <a href="https://dezon.vn/phong/ngoai-that/" className="text-reset text-decoration-none" title="Xem thêm mẫu thiết kế ngoại thất">
                          {" Ngoại thất "}
                        </a>
                      </h3>
                    </div>
                    <div className="col-lg-9">
                      <div className="raw-gallery-source" style={{
                        position: "absolute",
                        top: "-9999px",
                        left: "-9999px",
                        opacity: "0",
                        visibility: "hidden",
                        width: "1px",
                        height: "1px",
                        overflow: "hidden",
                      }}>
                        <div className="gallery-source-item">
                          {" "}
                          <a href="/wp-content/uploads/2026/12/Kiah-Hall-Exterior-Fall-2015-JC_02.jpg" data-temp-fancybox="project-gallery-55676">
                            {" "}
                            <img className="skip-lazy" src="/wp-content/uploads/2026/12/Kiah-Hall-Exterior-Fall-2015-JC_02-1024x576.jpg" alt="" />
                            {" "}
                          </a>
                        </div>
                      </div>
                      <div className="room-slider continuous-3-col-slider" />
                    </div>
                  </div>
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
                  <a className="dz-proj-ctr-logo" href="https://dezon.vn/nha-thau/jtvs-builders-inc/" style={{
                    backgroundImage: "url(/wp-content/uploads/2026/12/SAV_2026Fall_KiahHall_SCADLUXE_Interior_AS_001_SN_v1-scaled.jpg)",
                  }} />
                  <div className="dz-proj-ctr-idt">
                    {" "}
                    <a className="dz-proj-ctr-name" href="https://dezon.vn/nha-thau/jtvs-builders-inc/">JTVS Builders, Inc.</a>
                    <div className="dz-proj-ctr-meta">
                      <b>1</b>
                      {" dự án trên Dezon"}
                    </div>
                  </div>
                  <div className="dz-proj-ctr-cta">
                    {" "}
                    <a className="dz-proj-btn" href="/planning/?auto_msg=T%C3%B4i%20mu%E1%BB%91n%20nh%E1%BA%ADn%20b%C3%A1o%20gi%C3%A1%20thi%20c%C3%B4ng%20t%E1%BB%AB%20nh%C3%A0%20th%E1%BA%A7u%20JTVS%20Builders%2C%20Inc." rel="nofollow">
                      Nhận báo giá
                    </a>
                    {" "}
                    <a className="dz-proj-btn dz-proj-btn-ghost" href="https://dezon.vn/nha-thau/jtvs-builders-inc/">Xem hồ sơ</a>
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
                    <div data-page-id="YuQgdOkeko6PPMxWxHkjhcxSpxc" data-lark-html-role="root" data-docx-has-block-data="false">
                      <div className="ace-line ace-line old-record-id-Vu87dalkZortQNxp2oCjEcEIpSh">
                        {"SCAD LUXE Savannah là không gian giảng dạy, lưu trữ và nghiên cứu về ngành "}
                        <a className="dz-il" href="https://dezon.vn/tp/cong-nghiep/">công nghiệp</a>
                        {" luxury của trường Savannah College of Art and Design (SCAD). Dự án nằm ở tầng trệt Gray Building, một tòa nhà thuộc quần thể công trình của hệ thống đường sắt Central of Georgia tại Savannah, bang Georgia. Dự án do STUDIO THO thực hiện, dưới sự dẫn dắt của ThS. KTS Nguyễn Lâm Chí Thiện, nhà sáng lập studio."}
                      </div>
                      <div className="ace-line ace-line old-record-id-KJ2VdopjBo8Ik8x7M1UjZqTWpuc">
                        {"Đề bài trường đặt ra là tạo nên một không gian để dạy về luxury. Thay vì một lớp học có bàn, bảng trắng và tivi, công trình được tổ chức như một "}
                        <a className="dz-il" href="https://dezon.vn/tp/dinh-thu/">dinh thự</a>
                        {" Georgian Revival đang mở cửa đón khách: qua sảnh đón, một bên là phòng khách, một bên là phòng tiệc. Mỗi món nội thất, mỗi chiếc đèn hay chi tiết trên trần đều trở thành một bài học. Sinh viên được nhìn, được chạm vào và được đặt câu hỏi về chúng."}
                      </div>
                      <div className="ace-line ace-line old-record-id-KyC5dAHA9owWrxx3UlHjwsd3pkc">
                        <strong>Từ tòa nhà tiếp khách đến lớp học luxury</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-EXf8dvYJCokRJPxcO3Uj6pg5pNd">
                        Gray Building mang phong cách Georgian Revival, chuẩn mực về sự đối xứng, với hệ molding cổ điển. Giữa một quần thể công trình mang đậm tính công nghiệp, đây từng là tòa nhà tiếp khách và hành chính, nên có nhiều yếu tố sang trọng. Trong giai đoạn nghiên cứu, nhóm thiết kế tìm được nhiều tư liệu lịch sử. Không ít chi tiết trong đó về sau trở thành chất liệu cho proposal và thiết kế.
                      </div>
                      <div className="ace-line ace-line old-record-id-WsqndsyjSo2FKpx2lNmjYzs1p2g">
                        Khi STUDIO THO tiếp nhận, tòa nhà vốn đã được dùng làm lớp học. Phạm vi cải tạo gồm khu tiền sảnh và ba phòng ở tầng trệt. Cái khó nằm ở chỗ đây không đơn thuần là lớp học, mà là lớp học về luxury, nơi mọi đồ dùng đều là đồ luxury. Không gian phải kiểm soát ánh sáng để nắng không chiếu trực tiếp làm hư những vật liệu quý được trưng bày. Đồng thời nó vẫn phải đủ sức truyền cảm hứng cho sinh viên. Sinh viên SCAD vốn đã quen với những không gian nội thất được chăm chút. Vì vậy theo anh Thiện, công trình phải tạo được sự bất ngờ và niềm vui, đúng tinh thần surprise and delight, vượt trên mức các bạn đã quen.
                      </div>
                      <div className="ace-line ace-line old-record-id-XfsLdZf18oztFEx2KvrjDNhapve">
                        <strong>Hostess City và sự xa xỉ của lòng hiếu khách</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-YiQEde6Hso6UMWxYVumjOOqPpLg">
                        Trước Savannah, STUDIO THO đã bàn giao SCAD LUXE tại Atlanta với phong cách hiện đại. Ở Savannah, bài toán là một tòa nhà di sản. Bài toán còn có thêm một lớp nữa: Savannah được mệnh danh là Hostess City, thành phố của sự hiếu khách.
                      </div>
                      <div className="ace-line ace-line old-record-id-EyxrdrtwUoOEUHxP2LYjW8nEpae">
                        Cảm hứng ban đầu đến từ một kỷ niệm rất riêng của anh Thiện: bộ ván gỗ ở nhà bà ngoại. Mỗi dịp Tết, đám giỗ hay sinh nhật, cô dì chú bác đều quây quần ở đó. Với anh, những nơi để con người tụ họp và kết nối như vậy chính là biểu tượng của sự hiếu khách.
                      </div>
                      <div className="ace-line ace-line old-record-id-Q5Budl7H5o5x42xcfzajxeoWpJg">
                        Khi xây dựng concept, anh nhớ lại quyển sách Meta Luxury mà anh từng dùng khi dạy về luxury. Sách định nghĩa luxury qua bốn trụ cột: craftsmanship (kỹ nghệ thủ công), history (bề dày lịch sử), focus (chuyên môn) và rarity (sự khan hiếm). Khi được hỏi điều gì đang khan hiếm, sinh viên không nhắc tới vàng, bạc hay lụa, mà trả lời rằng chính yếu tố con người đang trở nên hiếm hoi. Từ đó, concept được đề xuất với trường là luxury of hospitality, mà cụ thể là luxury of graciousness: sự xa xỉ của lòng tử tế. Hình ảnh trung tâm là một bàn tiệc dài 8 m, lấy cảm hứng từ tranh tĩnh vật của các họa sĩ Hà Lan thế kỷ 17, thay cho những bục bệ trưng bày thông thường.
                      </div>
                      <div className="ace-line ace-line old-record-id-GbV3dhlxboWfcyxAgrSjvfv9pFe">
                        <strong>Sảnh đón – khoảnh khắc “I’ve arrived”</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-NI7rdOI6fomHhGxquGXjtSuzpdc">
                        Sảnh đón là điểm chạm đầu tiên của mọi người khi bước vào. Ban đầu không gian này mở thẳng vào cầu thang. Nhóm thiết kế quyết định hạ trần ngay tại điểm giao, tạo nên một khoảng nhỏ hơn, thân mật hơn, nhưng vẫn có độ trang nghiêm nhất định. Mọi thứ đều đối xứng. Những ngôn ngữ sẵn có của tòa nhà, như lò sưởi, phào chỉ ốp trần và hệ ốp gỗ từng xuất hiện trong tư liệu lịch sử, được nói lại theo cách vừa di sản vừa hiện đại.
                      </div>
                      <div className="ace-line ace-line old-record-id-EuENd1KyAoEv4pxhWjojiwcNpRg">
                        Can thiệp kiến trúc lớn nhất nằm ở hai bức tường gạch chịu lực rất dày. Để làm những ô cửa kính vitrine giúp người đi ngang có thể nhìn vào phòng triển lãm, nhóm thiết kế phá dỡ toàn bộ mảng tường và thay bằng hệ dầm thép chịu lực. Bước vào từ một con đường đông xe cộ, người đến có được một khoảng lặng để thở trước khi vào không gian học thuật. Các hệ molding trần được phục dựng cùng các chuyên gia để khớp với những yếu tố sẵn có của công trình.
                      </div>
                      <div className="ace-line ace-line old-record-id-UKLfdG7c4oNkHYxR8ppjUAZepwe">
                        <strong>Double Parlor – lớp học trong phòng khách</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-Ify1d2EhdoUmtFxpmr8jVf11pn7">
                        Phòng khách đôi vẫn phải đáp ứng yêu cầu của một lớp học truyền thống: đủ chỗ cho 20 sinh viên và một giảng viên đứng giảng. Thay cho bàn dài hay nhiều bàn nhỏ, toàn bộ không gian dùng soft furniture. Đó không phải một chiếc sofa lớn, mà là nhiều tổ hợp ghế ngồi. Nhóm 2–4 người không thấy lạc lõng, còn nhóm 8, 10 người hay cả lớp 20 người đều có chỗ.
                      </div>
                      <div className="ace-line ace-line old-record-id-NTzvdFtZfodCg3xJaLUjhujMpWf">
                        Anh Thiện kể về ngày đầu tiên lớp học bước vào: sinh viên tưởng mình đi nhầm phòng vì không có bàn, không có bảng. Với anh, dù là phòng khách, phòng salon hay lớp học, bản chất vẫn là nơi con người trò chuyện và trao đổi kiến thức.
                      </div>
                      <div className="ace-line ace-line old-record-id-QJvgdbGEgo87l6xGtSojXD8DpCf">
                        Mọi thứ trong phòng đều mang tính giảng dạy theo cách trải nghiệm. Nội thất là những thiết kế iconic thời mid-century, như bàn và ghế Tulip của Knoll hay sofa Cassina. Tấm thảm do Pierre Frey sản xuất, gắn với kỹ nghệ dệt thảm nổi tiếng ở miền Nam nước Pháp. Ba hệ đèn chùm cùng chung một silhouette cổ điển nhưng được diễn giải theo ba phong cách khác nhau. Trong đó đèn Flos của Marcel Wanders là chiếc hiện đại nhất. Các hệ đèn được căn theo một trục khi hai cánh cửa mở ra, và cuối mỗi mảng tường đặt một tấm gương. Cách bố trí này tạo nên nhịp chuyển giao từ hiện đại về cổ điển khi nhìn sang phòng ăn.
                      </div>
                      <div className="ace-line ace-line old-record-id-EB31dJsXfoWLWbxZUuoj0JaPpma">
                        Những món đồ sinh viên thường chỉ thấy trên slide bài giảng, trong showroom hay bảo tàng thì ở đây các bạn được ngồi lên, được chạm vào. Anh Thiện từng thấy sinh viên lật ghế lên để xem bù lon và các mối nối được gắn ra sao. Với anh, đó chính là sự tò mò mà không gian này muốn khơi gợi.
                      </div>
                      <div className="ace-line ace-line old-record-id-QW5sdJX8loW8hWxSqWnjAlMDpif">
                        <strong>Ánh sáng ngang tầm mắt</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-FMpYdXYt9oXbVhxwdA9jppxmp0f">
                        Lớp học cần đủ sáng, nên chiến lược chiếu sáng được trao đổi kỹ với nhà trường, dựa trên những lớp nào sẽ học tại đây và hoạt động chính là gì, như seminar hay thảo luận. Sinh viên ngày nay chủ yếu làm việc trên laptop có sẵn đèn nền. Vì vậy không gian không dùng ánh sáng trực tiếp từ trên xuống, mà dùng đèn rời đặt ngang tầm mắt, gồm hai đèn chùm Flos và hệ đèn sàn dọc cửa sổ. Cách làm này giữ được sự dịu dàng và tỷ lệ con người cho căn phòng. Theo anh Thiện, ánh sáng quá mức là “sát nhân vô hình” của không gian, vì nó làm mất hết mood mà thiết kế muốn tạo ra.
                      </div>
                      <div className="ace-line ace-line old-record-id-PEvKd44yUoy6uBxFnKgjrpIdp2S">
                        <strong>Phòng ăn – bàn tiệc của những cuộc đối thoại</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-CTpxdejmmompsbxKSYajMcXYpYb">
                        Phòng ăn là không gian triển lãm chính, được tổ chức như một bữa yến tiệc tinh hoa của chữ luxury. Bàn tiệc dài hơn 8 m được đặt làm riêng. Cửa sổ phải luôn đóng để kiểm soát ánh sáng, mà một phòng tiệc đóng kín thì khó tạo cảm giác hiếu khách. Vì vậy, hệ rèm được dùng để phủ toàn bộ tường và kéo lên đầy kịch tính.
                      </div>
                      <div className="ace-line ace-line old-record-id-Xm9WdBP32o4i1HxQZ6pjkFW1pFb">
                        Bàn tiệc có 20 chiếc ghế, không chiếc nào giống chiếc nào. Nhóm thiết kế nhận ra mỗi chiếc ghế iconic đều có nguồn cảm hứng từ một thiết kế trong lịch sử, nên chọn ra 10 cặp ghế đặt đối diện nhau. Chẳng hạn, chiếc Wishbone Chair ngồi đối diện chiếc ghế ăn thời nhà Minh đã truyền cảm hứng cho nó. Thay cho bộ dao nĩa, trước mỗi chỗ ngồi là một đôi giày cao gót, biểu tượng của một nhà mốt. Anh Thiện hình dung một bữa tiệc mà ở một bên là những nhà sáng lập như Coco Chanel hay Christian Dior, bên kia là các giám đốc sáng tạo đương thời, cùng diễn giải DNA của mỗi nhà mốt từ quá khứ đến hiện tại. Trải nghiệm còn được hoàn thiện bằng mùi hương riêng tích hợp trong hệ điều hòa và nhạc cổ điển phát trên hệ thống loa.
                      </div>
                      <div className="ace-line ace-line old-record-id-JTTXdj4D3or5nExvPZhjtyMcpVd">
                        <strong>Craftsmanship trên từng bề mặt</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-AlOidnJU0o3q5GxrG7BjI08Cpvf">
                        Phòng ăn là nơi trụ cột craftsmanship được nhấn mạnh rõ nhất. Phía sau hệ rèm là giấy dán tường lụa thêu và đính cườm hoàn toàn bằng tay, cần đội ngũ chuyên gia riêng để lắp đặt. Trên trần, ngoài hệ phào chỉ và molding được phục dựng theo di sản, mọi thứ đều được các nghệ nhân thiếp vàng thủ công. Căn phòng vốn là hai phòng gộp lại, nên trần thạch cao được hạ xuống ở mức cao nhất có thể để tạo một mặt trần liền, giống một phòng ăn lớn.
                      </div>
                      <div className="ace-line ace-line old-record-id-K0pzd1RgpojNkNxYxFLjqfxepid">
                        Hai mâm trần được thực hiện cùng một cựu sinh viên ngành điêu khắc. Bạn dùng chính những món nữ trang vintage như chuỗi ngọc trai, dây chuyền, broche cài áo để làm khuôn đổ thạch cao, sau đó nghệ nhân tiếp tục thiếp vàng. Nhìn từ xa, đó chỉ là một mâm trần quen thuộc. Nhìn kỹ mới thấy cả một câu chuyện về thời trang và phụ kiện, đúng khoảnh khắc surprise and delight mà dự án theo đuổi.
                      </div>
                      <div className="ace-line ace-line old-record-id-ZjJBd2whsoy1KxxtEhVjYOwepuc">
                        <strong>Kết luận</strong>
                      </div>
                      <div className="ace-line ace-line old-record-id-RcIcdw2YIosNGbxxFScjixMCp0g">
                        SCAD LUXE Savannah cho thấy cách một tòa nhà di sản có thể tiếp tục sống bằng một công năng mới, mà không phải đánh đổi tinh thần nguyên bản của nó. Từ bộ ván gỗ của bà ngoại, quyển sách Meta Luxury đến những bữa tiệc trong tranh tĩnh vật Hà Lan, mỗi nguồn cảm hứng đều được chuyển hóa thành trải nghiệm không gian.
                      </div>
                      <div className="ace-line ace-line old-record-id-UFCRdLiNQo6QPwxqLS1j78rApPc">
                        Với anh Thiện, giá trị của dự án nằm ở chỗ mọi chi tiết đều kể một câu chuyện và đều có thể dạy được. Đó cũng là cách anh định nghĩa sự xa xỉ hôm nay: không nằm ở vật liệu đắt tiền, mà ở lòng hiếu khách, sự tử tế và sự tò mò được khơi dậy ở mỗi người bước vào.
                      </div>
                    </div>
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
                  <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fscad-luxe-savannah%2F" target="_blank">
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
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/07/buv-10-1024x738.jpg" data-fav-title="Trường Đại học Anh Quốc Việt Nam (BUV)" data-fav-url="https://dezon.vn/du-an/truong-dai-hoc-anh-quoc-viet-nam-buv/" data-fav-thumb="/wp-content/uploads/2026/07/buv-10-1024x738.jpg" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/studio/france-vietnam-architecture/" className="post_studio">
                    By France Vietnam Architecture
                  </a>
                  {" "}
                  <a href="https://dezon.vn/du-an/truong-dai-hoc-anh-quoc-viet-nam-buv/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2026/07/buv-9-720x386.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" fetchPriority="high" alt="Trường Đại học Anh Quốc Việt Nam (BUV)" />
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
                    <a href="https://dezon.vn/tp/truong-dai-hoc/">Trường Đại Học</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/truong-dai-hoc/">{" Trường Đại Học "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/truong-dai-hoc-anh-quoc-viet-nam-buv/">
                          Trường Đại học Anh Quốc Việt Nam (BUV)
                        </a>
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
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2026/10/10_31_09-29-thg-4-2026-1024x768.png" data-fav-title="Trường Đại Học Phenikaa" data-fav-url="https://dezon.vn/du-an/truong-dai-hoc-phenikaa/" data-fav-thumb="/wp-content/uploads/2026/10/10_31_09-29-thg-4-2026-1024x768.png" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/du-an/truong-dai-hoc-phenikaa/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2026/07/645033199_1344782537694679_1560475086168538855_n-720x540.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Trường Đại Học Phenikaa" />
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
                    <a href="https://dezon.vn/tp/truong-dai-hoc/">Trường Đại Học</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/truong-dai-hoc/">{" Trường Đại Học "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/truong-dai-hoc-phenikaa/">Trường Đại Học Phenikaa</a>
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
                  <button type="button" className="dz-ent-heart" data-dz-fav="" data-fav-type="project" data-fav-img="/wp-content/uploads/2025/11/van-hien-university-vietnam-de-so_banner-1-1024x784.jpg" data-fav-title="Đại học Văn Hiến Việt Nam" data-fav-url="https://dezon.vn/du-an/dai-hoc-van-hien-viet-nam/" data-fav-thumb="/wp-content/uploads/2025/11/van-hien-university-vietnam-de-so_banner-1-1024x784.jpg" aria-label="Yêu thích">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 .81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  {" "}
                  <a href="https://dezon.vn/studio/de-so/" className="post_studio">By DE-SO</a>
                  {" "}
                  <a href="https://dezon.vn/du-an/dai-hoc-van-hien-viet-nam/" className="slider-link">
                    <div className="slider-track">
                      <div className="slide-item active">
                        {" "}
                        <img src="/wp-content/uploads/2025/11/van-hien-university-vietnam-de-so_banner-1-720x551.jpg" className="img-fluid skip-lazy" loading="eager" decoding="sync" alt="Đại học Văn Hiến Việt Nam" />
                      </div>
                      {DS_SLIDER_TRACK_3.map((item, i) => <SlideItem key={i} {...item} />)}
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
                    <a href="https://dezon.vn/tp/truong-dai-hoc/">Trường Đại Học</a>
                  </div>
                </figure>
                <div className="meta_info">
                  <div className="row single-line-force">
                    <div className="col">
                      <div className="project-cat-mobile d-block d-lg-none">
                        {" "}
                        <a href="https://dezon.vn/tp/truong-dai-hoc/">{" Trường Đại Học "}</a>
                      </div>
                      <h4 className="fs-14 fw-semibold post_title single-line-title">
                        {" "}
                        <a href="https://dezon.vn/du-an/dai-hoc-van-hien-viet-nam/">Đại học Văn Hiến Việt Nam</a>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fscad-luxe-savannah%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fdu-an%2Fscad-luxe-savannah%2F"} rel="nofollow" data-dz-acctpop-go="">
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
