// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /expert/ (bản gốc: html/expert/index.html)
import PageShell from '../../components/layout/PageShell'
import MobileMenu from '../../components/layout/MobileMenu'
import Header from '../../components/layout/Header'
import Footer from '../../components/layout/Footer'
import { META, DS_EXPERT_ITEM, DS_ADVISE_FILTER, DS_MUC_DIV, DS_MUC_DIV_2, DS_MUC_DIV_3, DS_MUC_DIV_4, DS_ADVISE_CATE, DS_MUC_DIV_5, DS_MUC_DIV_6, DS_MUC_DIV_7, DS_MUC_DIV_8, DS_MUC_DIV_9 } from '../../data/chuyenGiaData'
import ExpertItem from './components/ExpertItem'
import FormSelect2 from './components/FormSelect2'
import MucDiv5 from './components/MucDiv5'
import MucLi9 from './components/MucLi9'

export default function ChuyenGia() {
  return (
    <PageShell meta={META}>
      <MobileMenu />
      <Header />
      <div className="explore_form">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <h4 className="fs-20 text-center fw-medium mb-3">{" Design and build data zone"}</h4>
              <form role="search" method="get" id="decox-search-form" action="/">
                {" "}
                <button type="submit" className="btn-search-overlay" aria-label="Tìm kiếm" />
                {" "}
                <input type="hidden" name="search_origin" className="search-origin-url" value="/expert" />
                <div className="input-group">
                  {" "}
                  <input type="search" className="form-control" placeholder="Khám phá..." defaultValue="" name="s" autoComplete="off" />
                  {" "}
                  <select name="project_cat_filter" data-taxonomy="project_category" className="form-select search-select2" data-placeholder="Dự án">
                    <option value="">Dự án</option>
                  </select>
                  <select name="project_designer_filter" data-post-type="partner" className="form-select search-select2" data-placeholder="Thực hiện">
                    <option value="">Thực hiện</option>
                  </select>
                  <select name="project_style_filter" data-taxonomy="project_style" className="form-select search-select2" data-placeholder="Phong cách">
                    <option value="">Phong cách</option>
                  </select>
                  {" "}
                  <input type="hidden" name="post_type" value="project" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="expert_page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <h1 className="fs-48 fw-medium text-center mb-3">Thành viên hội đồng tư vấn.</h1>
              <div className="text-center fs-18 cl-gray600">
                {" Gặp gỡ chuyên gia đa dạng của chúng tôi, những chuyên gia tài năng, đoàn kết bởi sự cống hiến cho sự xuất sắc và khát vọng không ngừng vươn tới thành công"}
              </div>
            </div>
          </div>
          <div className="list_expert">
            <div className="row justify-content-center">
              <div className="col-lg-11">
                <div className="row g-lg-5 g-3">
                  {DS_EXPERT_ITEM.map((item, i) => <ExpertItem key={i} {...item} />)}
                </div>
              </div>
            </div>
          </div>
          <div className="j_paging mt-4">
            <div className="wp-pagenavi" role="navigation">
              <span aria-current="page" className="current">1</span>
              {" "}
              <a className="page-numbers" href="https://dezon.vn/expert/page/2">2</a>
              {" "}
              <a className="nextpostslink" href="https://dezon.vn/expert/page/2">
                <noscript />
                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="advise_partner mt-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <h3 className="fs-48 fw-semibold text-center">{" Các đối tác tư vấn"}</h3>
                <div className="advise_filter">
                  {DS_ADVISE_FILTER.map((item, i) => <FormSelect2 key={i} {...item} />)}
                </div>
                <div className="advise_list" id="partner-list-container">
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/20260121-121640.jpg" className="lazyload img-fluid" alt="Decox" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/decox/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Decox</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hà Nội"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=support@decox.vn"} target="_blank" rel="noopener noreferrer">
                                  {" support@decox.vn "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV.map((item, i) => <MucDiv5 key={i} {...item} />)}
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/sadora-sala/">
                            <figure />
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/12/Story-Architecture-logo-500x500.jpg" className="lazyload img-fluid" alt="Story Architecture" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/story-architecture/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Story Architecture</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=returnarchitecture@gmail.com"} target="_blank" rel="noopener noreferrer">
                                  {" returnarchitecture@gmail.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_2.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/vtn-artchitectslogo-500x500.png" className="lazyload img-fluid" alt="Vo Trong Nghia Artchitects" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/vtn-artchitects/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Vo Trong Nghia Artchitects</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=hcmc@vtnaa.com"} target="_blank" rel="noopener noreferrer">
                                  {" hcmc@vtnaa.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/casamia-hoi-an/">
                            <figure />
                            {" "}
                          </a>
                        </div>
                        {DS_MUC_DIV_3.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/MIALOGO-500x500.webp" className="lazyload img-fluid" alt="MIA Design Studio" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/mia-design-studio/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">MIA Design Studio</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=info@miadesignstudio.com"} target="_blank" rel="noopener noreferrer">
                                  {" info@miadesignstudio.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_4.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      {DS_ADVISE_CATE.map((item, i) => <MucLi9 key={i} {...item} />)}
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/APS-concept-logo-500x500.jpg" className="lazyload img-fluid" alt="APS concept" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/aps-concept/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">APS concept</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=anphucson@gmail.com"} target="_blank" rel="noopener noreferrer">
                                  {" anphucson@gmail.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_5.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="advise_action">
                    <noscript />
                    <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/cta.jpg" className="lazyload img-fluid" alt="" />
                    <div className="inner">
                      <h3 className="fs-32 fw-medium text-center">
                        Bạn có nằm trong danh sách Kỹ sư, Nhà tư vấn và Nhà thầu hàng đầu của DEZON không?
                      </h3>
                      <div className="text-center">
                        {" "}
                        <a href="" className="btn btn-white">Tham gia ngay</a>
                      </div>
                    </div>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/lehouse-150x150.jpg" className="lazyload img-fluid" alt="Le house" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/le-house/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">Le house</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_6.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/ad-plus-studio-logo-500x500.jpg" className="lazyload img-fluid" alt="AD+ studio" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/adstudio/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">AD+ studio</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=adplus.studio@gmail.com"} target="_blank" rel="noopener noreferrer">
                                  {" adplus.studio@gmail.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_7.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/12/annamlogo-500x500.jpg" className="lazyload img-fluid" alt="AN NAM Design and Build" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/an-nam-design-and-build/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">AN NAM Design and Build</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Đà Nẵng"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=annam.thietkethiucong@gmail.com"} target="_blank" rel="noopener noreferrer">
                                  {" annam.thietkethiucong@gmail.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_8.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thi công xây dựng</span>
                      </li>
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/11/t3-artchitects-150x150.jpg" className="lazyload img-fluid" alt="T3 ARCHITECTS" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/t3-architects/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">T3 ARCHITECTS</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=contact@t3architects.com"} target="_blank" rel="noopener noreferrer">
                                  {" contact@t3architects.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/the-cocoa-project-cafe/">
                            <figure>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/uploads/2026/09/image-573.png" className="lazyload img-fluid" alt="The Cocoa Project Café" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/villa-renovation-in-saigon/">
                            <figure />
                            {" "}
                          </a>
                        </div>
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/restaurant-spice-viet-hue/">
                            <figure />
                            {" "}
                          </a>
                        </div>
                        <div className="col-md-3 col-6">
                          {" "}
                          <a href="https://dezon.vn/du-an/bioclimatic-flexi-office/">
                            <figure>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/uploads/2026/07/16-Bioclimatic-Flexi-Office-T3-Architects-Open-GroundFloor.jpg" className="lazyload img-fluid" alt="Bioclimatic Flexi-Office" />
                            </figure>
                            {" "}
                          </a>
                        </div>
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                      <li>
                        <span>Thiết kế nội thất</span>
                      </li>
                    </ul>
                  </div>
                  <div className="item_advise">
                    <div className="row align-items-end">
                      <div className="col-lg order-lg-0">
                        <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                          <figure className="avatar">
                            <noscript />
                            <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/uploads/2025/12/sesan-logo-150x150.png" className="lazyload img-fluid" alt="SESAN ARCHITECTS" />
                            {" "}
                            <span>
                              <noscript />
                              <img loading="lazy" decoding="async" data-src="/wp-content/themes/decox/assets/images/verified.svg" className="lazyload img-fluid" alt="Verified" />
                            </span>
                          </figure>
                          <div>
                            <div className="d-flex jtitle gap-2 align-items-center mb-1">
                              {" "}
                              <a href="https://dezon.vn/studio/sesan-architects/" className="text-decoration-none text-reset">
                                <h5 className="fw-semibold fs-20 mb-0">SESAN ARCHITECTS</h5>
                                {" "}
                              </a>
                            </div>
                            <div className="jcontact fw-medium">
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/pin.svg" className="lazyload img-fluid" alt="Location" />
                                {" Hồ Chí Minh"}
                              </div>
                              <div>
                                <noscript />
                                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/ie.svg" className="lazyload img-fluid" alt="Email" />
                                {" "}
                                <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=info@sesanarch.com"} target="_blank" rel="noopener noreferrer">
                                  {" info@sesanarch.com "}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="advise_gallery">
                      <div className="row g-lg-4 g-2 mb-3">
                        {DS_MUC_DIV_9.map((item, i) => <MucDiv5 key={i} {...item} />)}
                      </div>
                    </div>
                    <ul className="advise_cate fw-medium">
                      <li>
                        <span>Thiết kế kiến trúc</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div id="partner-pagination-container">
                  <div className="j_paging mt-4">
                    <div className="wp-pagenavi" role="navigation">
                      <span aria-current="page" className="page larger current">1</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/expert/page/2/">2</a>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/expert/page/3/">3</a>
                      {" "}
                      <span className="page larger dots">…</span>
                      {" "}
                      <a className="page larger" href="https://dezon.vn/expert/page/43/">43</a>
                      {" "}
                      <a className="nextpostslink" href="https://dezon.vn/expert/page/2/">
                        <noscript />
                        <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src="/wp-content/themes/decox/assets/images/last.svg" className="lazyload img-fluid" alt="Next" />
                      </a>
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
                      <h3 className="fs-36 fw-semibold mb-3 cl-gray900">Từng bước lập kế hoạch cho dự án</h3>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fexpert%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fexpert%2F"} rel="nofollow" data-dz-acctpop-go="">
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
