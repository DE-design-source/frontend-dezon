// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /tin-tuc/ (bản gốc: html/tin-tuc/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_SECOND_HIGHLIGHT, DS_POST_ITEM, DS_SECOND_HIGHLIGHT_2, DS_SECOND_HIGHLIGHT_3, DS_SLIDER_EVENTS } from '../../data/tinTucData'
import SecondHighlight3 from './components/SecondHighlight3'
import PostItem7 from './components/PostItem7'
import SecondHighlight4 from './components/SecondHighlight4'
import SecondHighlight5 from './components/SecondHighlight5'
import MucDiv9 from './components/MucDiv9'

export default function TinTuc() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <style>{"/* Tieu diem: giam chieu cao hero (~1/3 so voi cu), mobile van on */\n.decox_news .post_featured figure { padding-bottom: 0 !important; height: clamp(190px, 22vw, 300px) !important; }\n.decox_news .post_featured .meta_info { margin-top: -56px !important; }\n@media (max-width: 575.98px){ .decox_news .post_featured figure { height: 180px !important; } }"}</style>
      <div className="decox_news">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div className="row align-items-center">
                <div className="col">
                  <h1 className="fs-48 fw-semibold title_group">{" Tiêu điểm"}</h1>
                </div>
                <div className="col-auto">
                  <div className="view_all">
                    {" "}
                    <a href="/tin-tuc/" className="cl-blue fs-18">
                      {" Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                      {" "}
                    </a>
                  </div>
                </div>
              </div>
              <div className="post_featured">
                <figure>
                  {" "}
                  <a href="/mau-thiet-ke/kien-truc/khach-san/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang/">
                    {" "}
                    <img loading="lazy" width="1451" height="1084" src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg" className="attachment-full size-full wp-post-image" alt="Chính diện khách sạn 3 tầng với hiên ngói đất nung, tường đá vàng và sảnh vòm giữa rừng thông" decoding="async" fetchPriority="high" srcSet="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc.jpg 1451w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-720x538.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-hien-ngoi-dat-nung-da-vang-goc-1024x765.jpg 1024w" sizes="(max-width: 1451px) 100vw, 1451px" />
                    {" "}
                  </a>
                </figure>
                <div className="meta_info">
                  <h4 className="fs-48 fw-medium">
                    {" "}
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
                          <noscript />
                          <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201452%201083%22%3E%3C/svg%3E" width="1452" height="1083" data-src="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Mặt tiền đối xứng của khách sạn 2 tầng với sảnh vòm gỗ ở giữa và dải ban công phủ xanh" decoding="async" data-srcset="/wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc.jpg 1452w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-720x537.jpg 720w, /wp-content/uploads/2026/12/khach-san-dia-trung-hai-sanh-vom-doi-xung-ban-cong-xanh-goc-1024x764.jpg 1024w" data-sizes="(max-width: 1452px) 100vw, 1452px" />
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
                          {" "}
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
                    {DS_SECOND_HIGHLIGHT.map((item, i) => <SecondHighlight3 key={i} {...item} />)}
                  </div>
                </div>
              </div>
              <div className="space_post py-0">
                <div className="list_post mt-0">
                  <div className="row gy-lg-4">
                    {DS_POST_ITEM.map((item, i) => <PostItem7 key={i} {...item} />)}
                  </div>
                </div>
              </div>
              <div className="j_paging mt-4">
                <div className="wp-pagenavi" role="navigation">
                  {" "}
                  <span aria-current="page" className="page-numbers current">1</span>
                  {" "}
                  <a className="page-numbers" href="https://dezon.vn/tin-tuc/page/2/">2</a>
                  {" "}
                  <a className="page-numbers" href="https://dezon.vn/tin-tuc/page/3/">3</a>
                  {" "}
                  <span className="page-numbers dots">…</span>
                  {" "}
                  <a className="page-numbers" href="https://dezon.vn/tin-tuc/page/59/">59</a>
                  {" "}
                  <a className="page-numbers" href="https://dezon.vn/tin-tuc/page/60/">60</a>
                  {" "}
                  <a className="next page-numbers" href="https://dezon.vn/tin-tuc/page/2/">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="" />
                  </a>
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
              <div className="decox_news_category_block mt-5">
                <div className="row align-items-center mb-3">
                  <div className="col">
                    <h3 className="fs-48 fw-semibold title_group">{" Dữ liệu"}</h3>
                  </div>
                  <div className="col-auto">
                    {" "}
                    <a className="cl-blue fs-18" href="https://dezon.vn/category/du-lieu/">
                      {" Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                      {" "}
                    </a>
                  </div>
                </div>
                <div className="highlight mb-5">
                  <div className="row">
                    <div className="col-lg-5">
                      <div className="post_highlight">
                        <figure>
                          {" "}
                          <a href="https://dezon.vn/cam-nang-vat-lieu-cho-nha-toi-gian-laminate-li-gach-kho-lon-da-nguyen-khoi/">
                            {" "}
                            <noscript />
                            <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%202560%201708%22%3E%3C/svg%3E" width="2560" height="1708" data-src="/wp-content/uploads/2026/07/12_Monologue_House_Minimalist-Sanctuary-scaled.jpg" className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset="/wp-content/uploads/2026/07/12_Monologue_House_Minimalist-Sanctuary-scaled.jpg 2560w, /wp-content/uploads/2026/07/12_Monologue_House_Minimalist-Sanctuary-720x480.jpg 720w" data-sizes="(max-width: 2560px) 100vw, 2560px" />
                            {" "}
                          </a>
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                            {" 19"}
                          </div>
                        </figure>
                        <div className="meta_info">
                          <div className="row">
                            <div className="col-auto">
                              <div className="post_cate">
                                {" "}
                                <a href="https://dezon.vn/category/du-lieu/">Dữ liệu</a>
                              </div>
                            </div>
                            <div className="col">
                              <div className="time_reading">13 phút đọc</div>
                            </div>
                          </div>
                          <h4 className="fs-24 fw-medium post_title">
                            {" "}
                            <a href="https://dezon.vn/cam-nang-vat-lieu-cho-nha-toi-gian-laminate-li-gach-kho-lon-da-nguyen-khoi/">
                              Cẩm nang vật liệu cho nhà tối giản: laminate lì, gạch khổ lớn, đá nguyên khối
                            </a>
                          </h4>
                          <div className="desc fs-16 cl-gray400">
                            <p>Khi thiết kế nội thất tối giản, lựa chọn vật liệu nhà tối giản đúng đắn quyết định đến 70%...</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="second_highlight">
                        <div className="row">
                          <div className="col-lg-4">
                            <figure>
                              {" "}
                              <a href="https://dezon.vn/ke-tivi-phan-loai-chat-lieu-kich-thuoc-chuan-cach-chon-cho-phong-khach/">
                                {" "}
                                <noscript />
                                <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201200%20800%22%3E%3C/svg%3E" width="1200" height="800" data-src="/wp-content/uploads/2026/01/vach-tivi-phong-khach-6.jpg" className="lazyload img-fluid wp-post-image" alt="" decoding="async" data-srcset="/wp-content/uploads/2026/01/vach-tivi-phong-khach-6.jpg 1200w, /wp-content/uploads/2026/01/vach-tivi-phong-khach-6-720x480.jpg 720w, /wp-content/uploads/2026/01/vach-tivi-phong-khach-6-1024x683.jpg 1024w" data-sizes="(max-width: 1200px) 100vw, 1200px" />
                                {" "}
                              </a>
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                                {" 14"}
                              </div>
                            </figure>
                          </div>
                          <div className="col-lg-8">
                            <div className="meta_info">
                              <div className="row">
                                <div className="col-auto">
                                  <div className="post_cate">
                                    {" "}
                                    <a href="https://dezon.vn/category/du-lieu/">Dữ liệu</a>
                                  </div>
                                </div>
                                <div className="col">
                                  <div className="time_reading">18 phút đọc</div>
                                </div>
                              </div>
                              <h4 className="fs-18 fw-semibold post_title">
                                {" "}
                                <a href="https://dezon.vn/ke-tivi-phan-loai-chat-lieu-kich-thuoc-chuan-cach-chon-cho-phong-khach/">
                                  {"Kệ tivi: phân loại, chất liệu, kích thước chuẩn & cách chọn cho phòng khách"}
                                </a>
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="second_highlight">
                        <div className="row">
                          <div className="col-lg-4">
                            <figure>
                              {" "}
                              <a href="https://dezon.vn/goi-y-combo-den-cho-nha-hang-hieu-qua-du-an-rokusho-saigon/">
                                {" "}
                                <noscript />
                                <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20467%20700%22%3E%3C/svg%3E" width="467" height="700" data-src="/wp-content/uploads/2026/04/8bcf48_153687c7793e4e2cbf83db78e78d5314mv2.avif" className="lazyload img-fluid wp-post-image" alt="" decoding="async" />
                                {" "}
                              </a>
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                                {" 11"}
                              </div>
                            </figure>
                          </div>
                          <div className="col-lg-8">
                            <div className="meta_info">
                              <div className="row">
                                <div className="col-auto">
                                  <div className="post_cate">
                                    {" "}
                                    <a href="https://dezon.vn/category/du-lieu/">Dữ liệu</a>
                                  </div>
                                </div>
                                <div className="col">
                                  <div className="time_reading">2 phút đọc</div>
                                </div>
                              </div>
                              <h4 className="fs-18 fw-semibold post_title">
                                {" "}
                                <a href="https://dezon.vn/goi-y-combo-den-cho-nha-hang-hieu-qua-du-an-rokusho-saigon/">
                                  Gợi ý combo đèn cho nhà hàng hiệu quả — dự án Rokusho Saigon
                                </a>
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="second_highlight">
                        <div className="row">
                          <div className="col-lg-4">
                            <figure>
                              {" "}
                              <a href="https://dezon.vn/mau-thiet-ke/kien-truc/biet-thu/biet-thu-goc-op-da-tu-nhien-mat-tien-ben/">
                                {" "}
                                <noscript />
                                <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201200%20896%22%3E%3C/svg%3E" width="1200" height="896" data-src="/wp-content/uploads/2026/07/nha-pho-goc-op-da-tu-nhien-mat-tien-ben-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Phương án gốc — mặt tiền ốp đá tự nhiên diện lớn" decoding="async" data-srcset="/wp-content/uploads/2026/07/nha-pho-goc-op-da-tu-nhien-mat-tien-ben-goc.jpg 1200w, /wp-content/uploads/2026/07/nha-pho-goc-op-da-tu-nhien-mat-tien-ben-goc-720x538.jpg 720w, /wp-content/uploads/2026/07/nha-pho-goc-op-da-tu-nhien-mat-tien-ben-goc-1024x765.jpg 1024w" data-sizes="(max-width: 1200px) 100vw, 1200px" />
                                {" "}
                              </a>
                              <div className="post_view">
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                                {" 17"}
                              </div>
                            </figure>
                          </div>
                          <div className="col-lg-8">
                            <div className="meta_info">
                              <div className="row">
                                <div className="col-auto">
                                  <div className="post_cate">
                                    {" "}
                                    <a href="/category/mau-thiet-ke/">Mẫu thiết kế</a>
                                  </div>
                                </div>
                                <div className="col">
                                  <div className="time_reading">9 phút đọc</div>
                                </div>
                              </div>
                              <h4 className="fs-18 fw-semibold post_title">
                                {" "}
                                <a href="https://dezon.vn/mau-thiet-ke/kien-truc/biet-thu/biet-thu-goc-op-da-tu-nhien-mat-tien-ben/">
                                  Biệt thự góc ốp đá tự nhiên — mẫu mặt tiền bền, ít bảo trì
                                </a>
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row align-items-center mb-3">
                  <div className="col">
                    <h3 className="fs-48 fw-semibold title_group">{" Mẫu thiết kế"}</h3>
                  </div>
                  <div className="col-auto">
                    {" "}
                    <a className="cl-blue fs-18" href="/category/mau-thiet-ke/">
                      {" Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                      {" "}
                    </a>
                  </div>
                </div>
                <div className="highlight mb-5">
                  <div className="row">
                    <div className="col-lg-5">
                      <div className="post_highlight">
                        <figure>
                          {" "}
                          <a href="https://dezon.vn/mau-thiet-ke/kien-truc/nha-pho/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot/">
                            {" "}
                            <noscript />
                            <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%202400%201792%22%3E%3C/svg%3E" width="2400" height="1792" data-src="/wp-content/uploads/2026/12/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Mặt tiền nhà phố 3 tầng với khoang cây thông tầng bên trái và cửa chớp gỗ trượt trong khung xám đậm" decoding="async" data-srcset="/wp-content/uploads/2026/12/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot-goc.jpg 2400w, /wp-content/uploads/2026/12/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot-goc-720x538.jpg 720w, /wp-content/uploads/2026/12/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot-goc-1024x765.jpg 1024w" data-sizes="(max-width: 2400px) 100vw, 2400px" />
                            {" "}
                          </a>
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                            {" 4"}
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
                            {" "}
                            <a href="https://dezon.vn/mau-thiet-ke/kien-truc/nha-pho/nha-pho-hien-dai-khoang-cay-thong-tang-cua-chop-truot/">
                              Mẫu nhà phố hiện đại khoang cây thông tầng và cửa chớp gỗ trượt
                            </a>
                          </h4>
                          <div className="desc fs-16 cl-gray400">
                            <p>
                              Phương án nhà phố 3 tầng mở khoang cây thông tầng bên trái, đặt cửa chớp gỗ trượt trong khung...
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      {DS_SECOND_HIGHLIGHT_2.map((item, i) => <SecondHighlight4 key={i} {...item} />)}
                    </div>
                  </div>
                </div>
                <div className="row align-items-center mb-3">
                  <div className="col">
                    <h3 className="fs-48 fw-semibold title_group">{" Tư vấn"}</h3>
                  </div>
                  <div className="col-auto">
                    {" "}
                    <a className="cl-blue fs-18" href="https://dezon.vn/category/tu-van/">
                      {" Xem tất cả "}
                      <noscript />
                      <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/arrowb.svg" alt="" />
                      {" "}
                    </a>
                  </div>
                </div>
                <div className="highlight mb-5">
                  <div className="row">
                    <div className="col-lg-5">
                      <div className="post_highlight">
                        <figure>
                          {" "}
                          <a href="https://dezon.vn/mau-thiet-ke/kien-truc/biet-thu/biet-thu-goc-ket-hop-kinh-doanh-tang-tret-mo/">
                            {" "}
                            <noscript />
                            <img loading="lazy" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201200%20896%22%3E%3C/svg%3E" width="1200" height="896" data-src="/wp-content/uploads/2026/07/nha-pho-goc-ket-hop-kinh-doanh-tang-tret-mo-goc.jpg" className="lazyload img-fluid wp-post-image" alt="Phương án gốc — khối ngang rộng với tầng trệt mở" decoding="async" data-srcset="/wp-content/uploads/2026/07/nha-pho-goc-ket-hop-kinh-doanh-tang-tret-mo-goc.jpg 1200w, /wp-content/uploads/2026/07/nha-pho-goc-ket-hop-kinh-doanh-tang-tret-mo-goc-720x538.jpg 720w, /wp-content/uploads/2026/07/nha-pho-goc-ket-hop-kinh-doanh-tang-tret-mo-goc-1024x765.jpg 1024w" data-sizes="(max-width: 1200px) 100vw, 1200px" />
                            {" "}
                          </a>
                          <div className="post_view">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/eye.svg" className="lazyload img-fluid" alt="" />
                            {" 15"}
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
                              <div className="time_reading">8 phút đọc</div>
                            </div>
                          </div>
                          <h4 className="fs-24 fw-medium post_title">
                            {" "}
                            <a href="https://dezon.vn/mau-thiet-ke/kien-truc/biet-thu/biet-thu-goc-ket-hop-kinh-doanh-tang-tret-mo/">
                              Biệt thự góc kết hợp kinh doanh — mẫu thiết kế tầng trệt mở ra hai mặt đường
                            </a>
                          </h4>
                          <div className="desc fs-16 cl-gray400">
                            <p>
                              Mẫu biệt thự góc khối ngang rộng, tầng trệt thiết kế mở phù hợp kinh doanh cà phê hoặc showroom,...
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      {DS_SECOND_HIGHLIGHT_3.map((item, i) => <SecondHighlight5 key={i} {...item} />)}
                    </div>
                  </div>
                </div>
              </div>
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
      <div className="decox_events">
        <div className="container">
          <h3 className="fs-48 fw-semibold text-center title_group">Events</h3>
          <div className="slider_events">
            {DS_SLIDER_EVENTS.map((item, i) => <MucDiv9 key={i} {...item} />)}
          </div>
          <div className="event__arrows">
            <div className="prev_arrow">
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="" />
            </div>
            <div className="next_arrow">
              <noscript />
              <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/dropdown.svg" alt="" />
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftin-tuc%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftin-tuc%2F"} rel="nofollow" data-dz-acctpop-go="">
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
