// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /chon-thau/ (bản gốc: html/chon-thau/index.html)
import PageShell from '../../components/layout/PageShell'
import { META, DS_BADGE_ROW, DS_STEPS, DS_PRICE_CARD, DS_MUC_TR, DS_CASE_GRID, DS_CONTRACTOR_GRID, DS_TESTI_GRID, DS_BRAND_GRID, DS_BRAND_GRID_2, DS_BRAND_GRID_3, DS_FAQ_LIST, DS_SOCIAL, DS_FOOT_TOP, DS_MUC_LI } from '../../data/chonThauData'
import Badge from './components/Badge'
import Step from './components/Step'
import PriceRow from './components/PriceRow'
import MucTr2 from './components/MucTr2'
import CaseCard from './components/CaseCard'
import ContractorCard from './components/ContractorCard'
import TestiCard from './components/TestiCard'
import BrandCard from './components/BrandCard'
import FaqItem from './components/FaqItem'
import MucLi6 from './components/MucLi6'
import FootCol from './components/FootCol'
import MucLi7 from '../../components/ui/MucLi7'

export default function ChonThau() {
  return (
    <PageShell meta={META}>
      <header>
        <div className="wrap">
          <div className="logo">
            <a href="/" aria-label="Dezon" className="dezon-mark-link">
              <svg className="dezon-mark" aria-label="Dezon" role="img" width="600" height="130" viewBox="0 0 600 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M64.0146 1H1.34764C1.34764 1 0.318437 1 0.0897251 1.22871C-0.138986 1.68614 0.0897225 2.0292 0.547146 2.71534C3.06297 6.26037 4.32089 10.4915 4.32089 14.9514V124.962C4.32089 126.906 5.80751 128.507 7.86592 128.507H63.3285C79.3383 128.507 124.394 119.244 124.394 62.7521C124.623 6.14602 79.7957 1 64.0146 1ZM52.8077 111.01H38.0558V18.7252H52.8077C78.7665 18.7252 88.0293 31.9904 88.0293 62.7521C88.0293 93.5138 77.0512 111.01 52.8077 111.01Z" fill="currentColor" />
                <path d="M227.43 27.9865C228.916 27.9865 230.174 26.7286 230.174 25.242V8.43166C230.174 5.22969 227.544 2.71387 224.456 2.71387H139.719C136.517 2.71387 134.001 5.34405 134.001 8.43166V19.6385V25.242V54.9745V74.758V105.291V110.551V122.101C134.001 125.303 136.631 127.819 139.719 127.819H224.456C227.658 127.819 230.174 125.189 230.174 122.101V105.291C230.174 103.804 228.916 102.546 227.43 102.546H159.159V77.5025H227.43C228.916 77.5025 230.174 76.2446 230.174 74.758V54.9745C230.174 53.4878 228.916 52.2299 227.43 52.2299H159.159V27.9865H227.43Z" fill="currentColor" />
                <path d="M243.095 105.52L308.393 29.4731C309.193 28.4439 308.621 26.9573 307.135 26.9573H252.244C247.67 26.9573 243.896 23.1836 243.896 18.6093V10.4901C243.896 6.14454 247.441 2.71387 251.672 2.71387H342.013C343.957 2.71387 345.558 4.31485 345.558 6.2589V22.9548C345.558 23.1836 345.33 23.7553 345.33 23.984L279.003 101.06C278.203 102.089 278.775 103.576 280.261 103.576H339.726C342.928 103.576 345.444 106.32 345.444 109.293V119.471C345.444 123.931 341.785 127.59 337.325 127.59H249.156C244.696 127.59 241.037 123.931 241.037 119.471V109.179C241.037 108.722 241.151 108.379 241.38 108.036C242.295 106.892 242.409 106.549 243.095 105.52Z" fill="currentColor" />
                <path d="M477.411 64.9246C477.411 73.73 475.695 81.9636 472.379 89.7398C469.177 97.516 464.374 104.034 458.656 109.752C452.939 115.47 446.192 120.044 438.415 123.246C430.639 126.448 422.406 128.278 413.6 128.278C404.795 128.278 396.561 126.562 388.785 123.246C381.009 120.044 374.49 115.47 368.773 109.752C363.055 104.034 358.481 97.2873 355.279 89.7398C352.077 81.9636 350.247 73.73 350.247 64.9246C350.247 56.1192 351.962 47.8856 355.279 40.1094C358.481 32.3332 363.055 25.5862 368.773 19.8684C374.49 14.1506 381.237 9.57639 388.785 6.37443C396.561 3.17247 404.795 1.34277 413.6 1.34277C422.406 1.34277 430.639 3.05811 438.415 6.37443C446.192 9.57639 452.939 14.1506 458.656 19.8684C464.374 25.5862 468.948 32.3332 472.379 40.1094C475.695 47.7712 477.411 56.0048 477.411 64.9246ZM413.943 27.1872C408.683 27.1872 403.994 28.2164 399.42 30.1604C394.96 32.1045 390.958 34.9634 387.641 38.3941C384.096 41.9391 381.695 45.9415 379.636 50.4014C377.692 54.8613 376.663 59.6642 376.663 64.9246C376.663 70.185 377.692 74.8736 379.636 79.4478C381.581 84.022 384.439 87.9101 387.641 91.2264C390.843 94.7715 394.846 97.1729 399.42 99.2313C403.88 101.175 408.683 102.205 413.943 102.205C419.204 102.205 423.892 101.175 428.466 99.2313C432.926 97.2873 436.929 94.4284 440.245 91.2264C443.79 88.0245 446.192 84.022 448.25 79.4478C450.194 74.9879 451.223 70.185 451.223 64.9246C451.223 59.6642 450.194 54.9756 448.25 50.4014C446.306 45.9415 443.79 41.9391 440.245 38.3941C437.043 34.849 433.041 32.1045 428.466 30.1604C423.892 28.2164 419.204 27.1872 413.943 27.1872Z" fill="currentColor" />
                <path d="M585.706 2.71592H578.73C575.528 2.71592 573.012 5.23174 573.012 8.43371V19.0688V79.6774L514.462 2.60156H489.189H485.987C485.987 2.60156 484.958 2.60156 484.729 2.83027C484.501 3.2877 484.729 3.63076 485.187 4.3169C487.703 7.86193 488.961 12.0931 488.961 16.553V111.011V111.125V121.76C488.961 121.875 488.961 121.989 488.961 121.989C489.075 125.077 491.591 127.478 494.678 127.478H501.654H515.948V48.2295L576.443 127.707H600V2.71592H585.706Z" fill="currentColor" />
              </svg>
            </a>
            <span className="pill">Chọn thầu</span>
          </div>
          <div className="header-right">
            <div className="hotline">
              {"Tổng đài tư vấn · "}
              <b>0935 489 789</b>
            </div>
            {" "}
            <a className="header-cta" href="/planning">Liên hệ</a>
          </div>
        </div>
      </header>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Nhận báo giá xây dựng,
              <br />
              {"nội thất từ "}
              <em>
                đúng nhà thầu,
                <br />
                đúng ngân sách
              </em>
            </h1>
            <p className="hero-sub">
              Kết nối nhà thầu phù hợp, phân tích dựa trên dữ liệu thị trường giúp giảm rủi ro, tối ưu chi phí.
            </p>
            <div className="stat-block">
              <div className="stat-label">Khám phá hệ sinh thái dữ liệu</div>
              <div className="stat-row">
                <div className="stat">
                  <b>400+</b>
                  <a href="/studio/">Văn phòng thiết kế toàn quốc</a>
                </div>
                <div className="stat">
                  <b>240+</b>
                  <a href="/nha-thau/">
                    Nhà thầu được
                    <br />
                    lựa chọn
                  </a>
                </div>
                <div className="stat">
                  <b>1000+</b>
                  <a href="/supplier/">
                    Nhà cung ứng
                    <br />
                    chiến lược
                  </a>
                </div>
                <div className="stat">
                  <b>500+</b>
                  <a href="/brands/">Đối tác thương hiệu hàng đầu</a>
                </div>
              </div>
            </div>
          </div>
          <div className="doc-card" id="form">
            <div id="formState">
              {" "}
              <span className="tag">Hồ sơ dự án</span>
              <h2>Cung cấp thông tin dự án</h2>
              <p className="hint">Đội ngũ Dezon sẽ liên hệ để tư vấn sớm nhất.</p>
              <form id="leadForm">
                <div className="field">
                  {" "}
                  <label>Họ tên</label>
                  {" "}
                  <input type="text" placeholder="Tên của bạn" required />
                </div>
                <div className="field-row">
                  <div className="field">
                    {" "}
                    <label>Số điện thoại</label>
                    {" "}
                    <input type="tel" placeholder="09xx xxx xxx" required />
                  </div>
                  <div className="field">
                    {" "}
                    <label>Khu vực</label>
                    <div className="combo" id="regionCombo">
                      {" "}
                      <input type="text" className="combo-input" id="regionInput" placeholder="Chọn tỉnh/TP" autoComplete="off" required />
                      {" "}
                      <input type="hidden" id="regionValue" name="region" />
                      <ul className="combo-list" id="regionList" hidden>
                        <li data-value="An Giang">An Giang</li>
                        <li data-value="Bắc Ninh">Bắc Ninh</li>
                        <li data-value="Cao Bằng">Cao Bằng</li>
                        <li data-value="Cà Mau">Cà Mau</li>
                        <li data-value="TP. Cần Thơ">TP. Cần Thơ</li>
                        <li data-value="TP. Đà Nẵng">TP. Đà Nẵng</li>
                        <li data-value="Đắk Lắk">Đắk Lắk</li>
                        <li data-value="Điện Biên">Điện Biên</li>
                        <li data-value="Đồng Nai">Đồng Nai</li>
                        <li data-value="Đồng Tháp">Đồng Tháp</li>
                        <li data-value="Gia Lai">Gia Lai</li>
                        <li data-value="TP. Hà Nội">TP. Hà Nội</li>
                        <li data-value="Hà Tĩnh">Hà Tĩnh</li>
                        <li data-value="TP. Hải Phòng">TP. Hải Phòng</li>
                        <li data-value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</li>
                        <li data-value="TP. Huế">TP. Huế</li>
                        <li data-value="Hưng Yên">Hưng Yên</li>
                        <li data-value="Khánh Hòa">Khánh Hòa</li>
                        <li data-value="Lai Châu">Lai Châu</li>
                        <li data-value="Lạng Sơn">Lạng Sơn</li>
                        <li data-value="Lào Cai">Lào Cai</li>
                        <li data-value="Lâm Đồng">Lâm Đồng</li>
                        <li data-value="Nghệ An">Nghệ An</li>
                        <li data-value="Ninh Bình">Ninh Bình</li>
                        <li data-value="Phú Thọ">Phú Thọ</li>
                        <li data-value="Quảng Ngãi">Quảng Ngãi</li>
                        <li data-value="Quảng Ninh">Quảng Ninh</li>
                        <li data-value="Quảng Trị">Quảng Trị</li>
                        <li data-value="Sơn La">Sơn La</li>
                        <li data-value="Tây Ninh">Tây Ninh</li>
                        <li data-value="Thanh Hóa">Thanh Hóa</li>
                        <li data-value="Thái Nguyên">Thái Nguyên</li>
                        <li data-value="Tuyên Quang">Tuyên Quang</li>
                        <li data-value="Vĩnh Long">Vĩnh Long</li>
                        <li data-value="Khác">Khác</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="field">
                  {" "}
                  <label>Loại công trình</label>
                  {" "}
                  <select required>
                    <option value="">Chọn loại hình</option>
                    <option>Nhà phố</option>
                    <option>Biệt thự</option>
                    <option>Căn hộ / Cải tạo nội thất</option>
                    <option>Văn phòng</option>
                    <option>FnB</option>
                    <option>Showroom</option>
                    <option>Toà nhà</option>
                    <option>Căn hộ dịch vụ</option>
                    <option>Khác</option>
                  </select>
                </div>
                {" "}
                <button type="submit" className="btn btn-primary btn-block">Nhận báo giá từ nhà thầu phù hợp</button>
                <p className="microcopy">Luôn miễn phí, không làm phiền, và hoàn toàn tự ra quyết định</p>
                <div className="badge-row">
                  {DS_BADGE_ROW.map((item, i) => <Badge key={i} {...item} />)}
                </div>
              </form>
            </div>
            <div className="success" id="successState">
              <div className="stamp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h3>Đã ghi nhận thông tin dự án</h3>
              <p>Đội ngũ Dezon đang chọn lọc nhà thầu phù hợp. Anh/chị sẽ nhận được cuộc gọi xác nhận trong hôm nay.</p>
              {" "}
              <button type="button" className="more-detail-toggle" id="toggleExtra">
                + Bổ sung chi tiết dự án (không bắt buộc)
              </button>
              <div className="extra-fields" id="extraFields">
                <div className="field">
                  {" "}
                  <label>Diện tích xây dựng (m²)</label>
                  {" "}
                  <input type="text" placeholder="VD: 120" />
                </div>
                <div className="field">
                  {" "}
                  <label>Ngân sách dự kiến</label>
                  {" "}
                  <select>
                    <option value="">Chọn khoảng ngân sách</option>
                    <option>Dưới 800 triệu</option>
                    <option>800 triệu – 2 tỷ</option>
                    <option>2 – 5 tỷ</option>
                    <option>Trên 5 tỷ</option>
                  </select>
                </div>
                <div className="field">
                  {" "}
                  <label>Dự kiến khởi công</label>
                  {" "}
                  <input type="text" placeholder="VD: Quý 3/2026" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-alt">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Quy trình</div>
            <h2>Gửi thông tin dự án, lập bảng phân tích tài chính khả thi</h2>
          </div>
          <div className="steps">
            {DS_STEPS.map((item, i) => <Step key={i} {...item} />)}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="section-head nowrap-head">
            <div className="eyebrow">Quy trình</div>
            <h2>Nhà thầu được kiểm định và lựa chọn</h2>
          </div>
          <div className="vetting-list">
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="m9 15 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h5>Xác minh pháp lý</h5>
                <p>Giấy phép kinh doanh, mã số thuế, thông tin công ty được đối chiếu trước khi vào danh sách.</p>
              </div>
            </div>
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L5 21" />
                </svg>
              </div>
              <div>
                <h5>Lịch sử dự án thực tế</h5>
                <p>Yêu cầu tối thiểu số công trình đã hoàn thành, có hình ảnh/hợp đồng đối chiếu.</p>
              </div>
            </div>
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18" />
                  <circle cx="6.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
                  <circle cx="9" cy="6.5" r=".6" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div>
                <h5>Xây dựng trang thương hiệu</h5>
                <p>Kết nối, đánh giá quy mô, năng lực, thu thập dữ liệu và xây dựng trang hồ sơ năng lực tại Dezon.</p>
              </div>
            </div>
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 4 5v6c0 5 3.4 8.4 8 11 4.6-2.6 8-6 8-11V5z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h5>Cam kết bảo hành</h5>
                <p>Chỉ nhận nhà thầu có chính sách bảo hành rõ ràng bằng văn bản sau bàn giao.</p>
              </div>
            </div>
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 17 6-6 4 4 8-8" />
                  <path d="M17 7h4v4" />
                </svg>
              </div>
              <div>
                <h5>Theo dõi hiệu suất liên tục</h5>
                <p>
                  Sau mỗi dự án, đánh giá của khách hàng được ghi nhận — nhà thầu không duy trì chất lượng sẽ bị loại khỏi danh sách mời.
                </p>
              </div>
            </div>
            <div className="vet-item">
              <div className="vnum">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v18" />
                  <path d="M5 7h4l-4 7a3.5 3.5 0 0 0 4 3.5A3.5 3.5 0 0 0 13 14L9 7" />
                  <path d="M15 7h4l-4 7a3.5 3.5 0 0 0 4 3.5 3.5 3.5 0 0 0 4-3.5l-4-7" />
                  <path d="M4 7h5M15 7h5" />
                </svg>
              </div>
              <div>
                <h5>Không trả phí để được ưu tiên</h5>
                <p>Thứ hạng mời thầu dựa trên hiệu suất thực tế, nhà thầu không thể mua suất xuất hiện nhiều hơn.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="data-insight">
        <div className="wrap">
          <div className="data-grid">
            <div className="data-copy">
              <div className="eyebrow">Về Dezon</div>
              <h2>Dữ liệu giá xây dựng được hình thành từ giao dịch thực</h2>
              <p>
                Nền tảng dữ liệu ngành, kết nối đến hàng trăm nhà thiết kế, nhà thầu, nhà cung cấp, và thương hiệu. Cơ sở dữ liệu giá hình thành từ các giao dịch thực tế, cung cấp lời khuyên tư vấn đáng tin cậy cho quá trình ra quyết định của khách hàng.
              </p>
              {" "}
              <a href="/business/" className="btn btn-outline-light">Tìm hiểu về Dezon Business</a>
            </div>
            <div>
              <div className="price-card">
                <div className="p-label">Đơn giá thi công xây dựng thô</div>
                <div className="p-tabs" id="cityTabs">
                  {" "}
                  <button type="button" className="p-tab active" data-city="hcm">TPHCM</button>
                  {" "}
                  <button type="button" className="p-tab" data-city="hn">Hà Nội</button>
                  {" "}
                  <button type="button" className="p-tab" data-city="dn">Đà Nẵng</button>
                  {" "}
                  <button type="button" className="p-tab" data-city="ct">Cần Thơ</button>
                </div>
                {DS_PRICE_CARD.map((item, i) => <PriceRow key={i} {...item} />)}
              </div>
              <p className="data-source" style={{ marginTop: "12px" }}>Cập nhật theo dữ liệu mới nhất</p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">So sánh</div>
            <h2>Vì sao lựa chọn Dezon thay vì tự tìm kiếm nhà thầu?</h2>
          </div>
          <div className="table-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th />
                  <th>Tự tìm nhà thầu</th>
                  <th className="col-dezon">Dezon chọn thầu</th>
                </tr>
              </thead>
              <tbody>
                {DS_MUC_TR.map((item, i) => <MucTr2 key={i} {...item} />)}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section-alt">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <div className="eyebrow">Dự án thực tế</div>
              <h2>
                <a href="/moi-thau/" target="_blank" rel="noopener" className="h2-link">Danh sách dự án chọn thầu qua Dezon</a>
              </h2>
            </div>
            {" "}
            <a href="/moi-thau/" target="_blank" rel="noopener" className="brand-viewall">Xem tất cả →</a>
          </div>
        </div>
        <div className="case-carousel">
          {" "}
          <button type="button" className="case-nav prev" id="casePrev" aria-label="Dự án trước">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="case-grid" id="caseGrid">
            {DS_CASE_GRID.map((item, i) => <CaseCard key={i} {...item} />)}
          </div>
          {" "}
          <button type="button" className="case-nav next" id="caseNext" aria-label="Dự án tiếp theo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <div className="eyebrow">Nhà thầu tiêu biểu</div>
              <h2>
                <a href="/nha-thau/" target="_blank" rel="noopener" className="h2-link">Danh sách nhà thầu từ Dezon</a>
              </h2>
            </div>
            {" "}
            <a href="/nha-thau/" target="_blank" rel="noopener" className="brand-viewall">Xem tất cả →</a>
          </div>
        </div>
        <div className="contractor-carousel">
          {" "}
          <button type="button" className="case-nav prev" id="contractorPrev" aria-label="Nhà thầu trước">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="contractor-grid" id="contractorGrid">
            {" "}
            {DS_CONTRACTOR_GRID.map((item, i) => [i > 0 && ' ', <ContractorCard key={i} {...item} />])}
          </div>
          {" "}
          <button type="button" className="case-nav next" id="contractorNext" aria-label="Nhà thầu tiếp theo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>
      <section className="section-alt">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">Khách hàng nói gì</div>
            <h2>Trải nghiệm từ chủ đầu tư đã dùng dịch vụ</h2>
          </div>
        </div>
        <div className="testi-carousel">
          {" "}
          <button type="button" className="case-nav prev" id="testiPrev" aria-label="Đánh giá trước">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="testi-grid" id="testiGrid">
            {DS_TESTI_GRID.map((item, i) => <TestiCard key={i} {...item} />)}
          </div>
          {" "}
          <button type="button" className="case-nav next" id="testiNext" aria-label="Đánh giá tiếp theo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="brand-head">
            <div>
              <div className="eyebrow">Thương hiệu</div>
              <h2>Các đối tác thương hiệu đồng hành</h2>
              <p>Đa dạng lựa chọn, giá ưu đãi, xác thực chính hãng, đảm bảo chất lượng và nguồn gốc khi đưa vào dự án.</p>
            </div>
            {" "}
            <a href="https://shop.dezon.vn/thuong-hieu/" target="_blank" rel="noopener" className="brand-viewall">Xem tất cả →</a>
          </div>
        </div>
        <div className="brand-carousel">
          {" "}
          <button type="button" className="case-nav prev" id="brandPrev" aria-label="Thương hiệu trước">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="brand-grid" id="brandGrid">
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/toto/" target="_blank" rel="noopener">
              {" "}
              <img src="https://shop.dezon.vn/wp-content/uploads/2026/06/Gemini_Generated_Image_v6n24lv6n24lv6n2-Cropped-300x264.png" alt="Toto" loading="lazy" />
              {" "}
              <span className="brand-proj">71 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/hafele/" target="_blank" rel="noopener">
              {" "}
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/587399283_1166360185643693_8892619148345396873_n-300x300.jpg" alt="Hafele" loading="lazy" />
              {" "}
              <span className="brand-proj">61 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/an-cuong/" target="_blank" rel="noopener">
              {" "}
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="https://shop.dezon.vn/wp-content/uploads/2026/06/453173181_903381638499234_8991503412431947514_n-300x300.jpg" alt="An Cường" loading="lazy" />
              {" "}
              <span className="brand-proj">43 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/vietceramic/" target="_blank" rel="noopener">
              {" "}
              <span className="brand-name-fallback">Vietceramic</span>
              {" "}
              <span className="brand-proj">38 dự án</span>
              {" "}
            </a>
            {" "}
            {DS_BRAND_GRID.map((item, i) => [i > 0 && ' ', <BrandCard key={i} {...item} />])}
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/xingfa/" target="_blank" rel="noopener">
              {" "}
              <span className="brand-name-fallback">Xingfa</span>
              {" "}
              <span className="brand-proj">25 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/ykk-ap/" target="_blank" rel="noopener">
              {" "}
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="https://shop.dezon.vn/wp-content/uploads/2026/01/YKK-AP-Logo-e1729841568508-300x254.png" alt="Ykk ap" loading="lazy" />
              {" "}
              <span className="brand-proj">24 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/vicostone/" target="_blank" rel="noopener">
              {" "}
              <span className="brand-name-fallback">Vicostone</span>
              {" "}
              <span className="brand-proj">24 dự án</span>
              {" "}
            </a>
            {" "}
            {DS_BRAND_GRID_2.map((item, i) => [i > 0 && ' ', <BrandCard key={i} {...item} />])}
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/eurowindows/" target="_blank" rel="noopener">
              {" "}
              <span className="brand-name-fallback">Eurowindows</span>
              {" "}
              <span className="brand-proj">16 dự án</span>
              {" "}
            </a>
            {" "}
            {DS_BRAND_GRID_3.map((item, i) => [i > 0 && ' ', <BrandCard key={i} {...item} />])}
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/schneider/" target="_blank" rel="noopener">
              {" "}
              <span className="brand-name-fallback">Schneider</span>
              {" "}
              <span className="brand-proj">13 dự án</span>
              {" "}
            </a>
            {" "}
            <a className="brand-card" href="https://shop.dezon.vn/sup/bamboo-ali/" target="_blank" rel="noopener">
              {" "}
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="https://shop.dezon.vn/wp-content/uploads/2026/05/416333458_875743334559192_734941201278990220_n-300x300.jpg" alt="Bamboo Ali" loading="lazy" />
              {" "}
              <span className="brand-proj">12 dự án</span>
              {" "}
            </a>
          </div>
          {" "}
          <button type="button" className="case-nav next" id="brandNext" aria-label="Thương hiệu tiếp theo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>
      <section className="section-alt">
        <div className="wrap">
          <div className="section-head nowrap-head">
            <div className="eyebrow">Câu hỏi thường gặp</div>
            <h2>Trước khi cung cấp thông tin dự án</h2>
          </div>
          <div className="faq-list">
            {DS_FAQ_LIST.map((item, i) => <FaqItem key={i} {...item} />)}
          </div>
          <div className="contact-bar">
            {" "}
            <span>Bạn có câu hỏi?</span>
            {" "}
            <a href="/planning" className="contact-btn">Liên hệ</a>
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="wrap">
          <h2>Sẵn sàng nhận báo giá từ nhà thầu phù hợp?</h2>
          <p>Cung cấp thông tin dự án — Dezon chọn lọc và gửi kết quả trong 48 giờ.</p>
          {" "}
          <button className="btn btn-primary" data-dz-raw-onclick={"document.getElementById('form').scrollIntoView({behavior:'smooth'})"}>
            Nhận báo giá miễn phí
          </button>
          <div className="guarantee-line">Không ràng buộc · Không phát sinh chi phí · Dừng bất kỳ lúc nào</div>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              {" "}
              <a href="/" aria-label="Dezon" className="dezon-mark-link">
                <svg className="dezon-mark" aria-label="Dezon" role="img" width="600" height="130" viewBox="0 0 600 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M64.0146 1H1.34764C1.34764 1 0.318437 1 0.0897251 1.22871C-0.138986 1.68614 0.0897225 2.0292 0.547146 2.71534C3.06297 6.26037 4.32089 10.4915 4.32089 14.9514V124.962C4.32089 126.906 5.80751 128.507 7.86592 128.507H63.3285C79.3383 128.507 124.394 119.244 124.394 62.7521C124.623 6.14602 79.7957 1 64.0146 1ZM52.8077 111.01H38.0558V18.7252H52.8077C78.7665 18.7252 88.0293 31.9904 88.0293 62.7521C88.0293 93.5138 77.0512 111.01 52.8077 111.01Z" fill="currentColor" />
                  <path d="M227.43 27.9865C228.916 27.9865 230.174 26.7286 230.174 25.242V8.43166C230.174 5.22969 227.544 2.71387 224.456 2.71387H139.719C136.517 2.71387 134.001 5.34405 134.001 8.43166V19.6385V25.242V54.9745V74.758V105.291V110.551V122.101C134.001 125.303 136.631 127.819 139.719 127.819H224.456C227.658 127.819 230.174 125.189 230.174 122.101V105.291C230.174 103.804 228.916 102.546 227.43 102.546H159.159V77.5025H227.43C228.916 77.5025 230.174 76.2446 230.174 74.758V54.9745C230.174 53.4878 228.916 52.2299 227.43 52.2299H159.159V27.9865H227.43Z" fill="currentColor" />
                  <path d="M243.095 105.52L308.393 29.4731C309.193 28.4439 308.621 26.9573 307.135 26.9573H252.244C247.67 26.9573 243.896 23.1836 243.896 18.6093V10.4901C243.896 6.14454 247.441 2.71387 251.672 2.71387H342.013C343.957 2.71387 345.558 4.31485 345.558 6.2589V22.9548C345.558 23.1836 345.33 23.7553 345.33 23.984L279.003 101.06C278.203 102.089 278.775 103.576 280.261 103.576H339.726C342.928 103.576 345.444 106.32 345.444 109.293V119.471C345.444 123.931 341.785 127.59 337.325 127.59H249.156C244.696 127.59 241.037 123.931 241.037 119.471V109.179C241.037 108.722 241.151 108.379 241.38 108.036C242.295 106.892 242.409 106.549 243.095 105.52Z" fill="currentColor" />
                  <path d="M477.411 64.9246C477.411 73.73 475.695 81.9636 472.379 89.7398C469.177 97.516 464.374 104.034 458.656 109.752C452.939 115.47 446.192 120.044 438.415 123.246C430.639 126.448 422.406 128.278 413.6 128.278C404.795 128.278 396.561 126.562 388.785 123.246C381.009 120.044 374.49 115.47 368.773 109.752C363.055 104.034 358.481 97.2873 355.279 89.7398C352.077 81.9636 350.247 73.73 350.247 64.9246C350.247 56.1192 351.962 47.8856 355.279 40.1094C358.481 32.3332 363.055 25.5862 368.773 19.8684C374.49 14.1506 381.237 9.57639 388.785 6.37443C396.561 3.17247 404.795 1.34277 413.6 1.34277C422.406 1.34277 430.639 3.05811 438.415 6.37443C446.192 9.57639 452.939 14.1506 458.656 19.8684C464.374 25.5862 468.948 32.3332 472.379 40.1094C475.695 47.7712 477.411 56.0048 477.411 64.9246ZM413.943 27.1872C408.683 27.1872 403.994 28.2164 399.42 30.1604C394.96 32.1045 390.958 34.9634 387.641 38.3941C384.096 41.9391 381.695 45.9415 379.636 50.4014C377.692 54.8613 376.663 59.6642 376.663 64.9246C376.663 70.185 377.692 74.8736 379.636 79.4478C381.581 84.022 384.439 87.9101 387.641 91.2264C390.843 94.7715 394.846 97.1729 399.42 99.2313C403.88 101.175 408.683 102.205 413.943 102.205C419.204 102.205 423.892 101.175 428.466 99.2313C432.926 97.2873 436.929 94.4284 440.245 91.2264C443.79 88.0245 446.192 84.022 448.25 79.4478C450.194 74.9879 451.223 70.185 451.223 64.9246C451.223 59.6642 450.194 54.9756 448.25 50.4014C446.306 45.9415 443.79 41.9391 440.245 38.3941C437.043 34.849 433.041 32.1045 428.466 30.1604C423.892 28.2164 419.204 27.1872 413.943 27.1872Z" fill="currentColor" />
                  <path d="M585.706 2.71592H578.73C575.528 2.71592 573.012 5.23174 573.012 8.43371V19.0688V79.6774L514.462 2.60156H489.189H485.987C485.987 2.60156 484.958 2.60156 484.729 2.83027C484.501 3.2877 484.729 3.63076 485.187 4.3169C487.703 7.86193 488.961 12.0931 488.961 16.553V111.011V111.125V121.76C488.961 121.875 488.961 121.989 488.961 121.989C489.075 125.077 491.591 127.478 494.678 127.478H501.654H515.948V48.2295L576.443 127.707H600V2.71592H585.706Z" fill="currentColor" />
                </svg>
              </a>
              <p>Design and build data zone</p>
              <p>
                {"Hotline: "}
                <a href="tel:0935489789">0935489789</a>
              </p>
              <p>
                {"Email: "}
                <a href="mailto:support@dezon.vn">support@dezon.vn</a>
              </p>
              <ul className="social">
                {DS_SOCIAL.map((item, i) => <MucLi6 key={i} {...item} />)}
              </ul>
            </div>
            {DS_FOOT_TOP.map((item, i) => <FootCol key={i} {...item} />)}
            <div className="foot-col">
              <h4>
                <a href="/business/">Giải pháp kinh doanh</a>
              </h4>
              <ul>
                {DS_MUC_LI.map((item, i) => <MucLi7 key={i} {...item} />)}
              </ul>
            </div>
          </div>
          <div className="foot-bar">
            <p>© 2026 Dezon. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <div className="sticky-cta">
        {" "}
        <span>Nhận báo giá từ 3–5 nhà thầu đã kiểm định</span>
        {" "}
        <button className="btn btn-primary" data-dz-raw-onclick={"document.getElementById('form').scrollIntoView({behavior:'smooth'})"}>
          Bắt đầu
        </button>
      </div>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fchon-thau%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Fchon-thau%2F"} rel="nofollow" data-dz-acctpop-go="">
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
