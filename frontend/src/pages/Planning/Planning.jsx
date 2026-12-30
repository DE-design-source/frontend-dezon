// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /planning/ (bản gốc: html/planning/index.html)
import PageShell from '../../components/layout/PageShell'
import { META, DS_DEZON_AI_FEATURE_ROW, DS_WRAP_INPUT, DS_WRAP_INPUT_2 } from '../../data/planningData'
import DezonAiFeatureItem from './components/DezonAiFeatureItem'
import BoxInput3 from './components/BoxInput3'
import BoxInput4 from './components/BoxInput4'

export default function Planning() {
  return (
    <PageShell meta={META}>
      <div id="dezon-app-wrapper">
        <div className="app-body">
          <div id="mobile-sidebar-overlay" />
          <aside id="sidebar">
            <div className="sidebar-top">
              {" "}
              <button id="close-sidebar-btn" aria-label="Đóng menu">
                {" "}
                <i className="fa-solid fa-xmark" />
                {" "}
              </button>
              {" "}
              <div className="sidebar-brand">
                {" "}
                <img loading="eager" decoding="async" src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="DEZON" className="sidebar-brand-logo" />
                {" "}
                <span className="sidebar-brand-text">AI for Planning</span>
                {" "}
              </div>
              {" "}
              <button type="button" id="new-chat-btn" className="btn-new-chat">
                {" "}
                <i className="fa-solid fa-plus" />
                {" New chat "}
              </button>
              {" "}
              <div className="sidebar-history-head" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                <p className="sidebar-history-label" style={{ margin: "0" }}>Recent chats</p>
                {" "}
                <button type="button" id="clear-all-chats-btn" data-dz-raw-onclick="clearAllChats()" title="Xóa toàn bộ cuộc trò chuyện" style={{
                  display: "none",
                  alignItems: "center",
                  gap: "5px",
                  background: "none",
                  border: "none",
                  color: "#9ca3af",
                  fontSize: "11px",
                  cursor: "pointer",
                  padding: "2px 4px",
                  whiteSpace: "nowrap",
                }}>
                  {" "}
                  <i className="fa-solid fa-trash-can" />
                  {" Xóa tất cả "}
                </button>
                {" "}
              </div>
              <div id="sidebar-history-list" className="hide-scrollbar" />
              <div id="sidebar-biddings-section" style={{ display: "none", borderTop: "1px solid #e5e5e5", paddingTop: "16px", marginTop: "8px" }}>
                <p className="sidebar-history-label">Mời thầu của tôi</p>
                <div id="sidebar-biddings-list" className="hide-scrollbar" style={{ maxHeight: "100px", overflowY: "auto" }} />
              </div>
              <div id="sidebar-files-section" style={{ display: "none", borderTop: "1px solid #e5e5e5", paddingTop: "16px", marginTop: "8px" }}>
                <p className="sidebar-history-label">Báo giá của tôi</p>
                <div id="sidebar-files-list" className="hide-scrollbar" style={{ maxHeight: "250px", overflowY: "auto" }} />
              </div>
            </div>
            <div className="sidebar-bottom">
              {" "}
              <button id="sidebar-login-btn">
                {" "}
                <i className="fa-regular fa-user" />
                {" Đăng nhập / Đăng ký "}
              </button>
              {" "}
            </div>
          </aside>
          <main id="main-area" className="welcome-mode">
            <header id="mobile-header">
              {" "}
              <button id="open-sidebar-btn" aria-label="Mở menu">
                {" "}
                <i className="fa-solid fa-bars" />
                {" "}
              </button>
              {" "}
              <span className="brand">DEZON AI</span>
              {" "}
              <button data-dz-raw-onclick="location.reload()" aria-label="New chat">
                {" "}
                <i className="fa-regular fa-pen-to-square" />
                {" "}
              </button>
              {" "}
            </header>
            <div id="chat-container">
              <div id="messages-box" style={{ display: "none" }} />
            </div>
            <div id="input-wrapper">
              <div className="input-inner">
                <div id="welcome-text">
                  <h2>Cùng trò chuyện và</h2>
                  <h1>Từng bước lập báo giá thi công cho dự án.</h1>
                </div>
                <div id="dynamic-input-box">
                  <div id="quote-preview-container">
                    <div className="quote-preview-inner">
                      <div className="quote-preview-left">
                        {" "}
                        <i className="fa-solid fa-reply" style={{ transform: "rotate(180deg)", fontSize: "13px" }} />
                        {" "}
                        <span id="quote-preview-text" />
                        {" "}
                      </div>
                      {" "}
                      <button id="close-quote-btn" aria-label="Đóng trích dẫn">
                        {" "}
                        <i className="fa-solid fa-xmark" />
                        {" "}
                      </button>
                      {" "}
                    </div>
                  </div>
                  <div className="input-core">
                    <div className="input-flex">
                      {" "}
                      <textarea id="user-input" rows="1" placeholder="Hỏi tôi về báo giá thi công dự án ..." />
                      {" "}
                    </div>
                  </div>
                  {"  "}
                  <button id="send-btn" aria-label="Gửi tin nhắn">
                    {" "}
                    <i className="fa-regular fa-paper-plane ui-welcome-icon" style={{ fontSize: "13px" }} />
                    {" "}
                    <i className="fa-solid fa-arrow-up ui-chat-icon" style={{ fontSize: "15px" }} />
                    {" "}
                  </button>
                  {" "}
                </div>
                <div id="welcome-chips" />
                <div className="welcome-bottom-intro">
                  <p>
                    {" Dezon tự hào sở hữu dữ liệu mạng lưới nhà thầu, giúp kết nối đến hơn 1000 nhà thầu và nhà cung cấp, với nền tảng công nghệ giúp sàng lọc và cung cấp báo giá dựa trên thông tin dự án trước khi chọn thầu. Chúng tôi cam kết mọi dữ liệu là bảo mật. "}
                  </p>
                  <div className="welcome-scroll-arrow" aria-hidden="true" />
                </div>
              </div>
            </div>
          </main>
        </div>
        <section id="dezon-ai-intro-section" className="dezon-ai-intro-section">
          <div className="dezon-ai-intro-text">
            {" Dezon tự hào sở hữu dữ liệu mạng lưới nhà thầu, giúp kết nối đến hơn 1000 nhà thầu và nhà cung cấp, với nền tảng công nghệ giúp sàng lọc và cung cấp báo giá dựa trên thông tin dự án trước khi chọn thầu. Chúng tôi cam kết mọi dữ liệu là bảo mật. "}
          </div>
          <div className="dezon-ai-feature-row">
            {DS_DEZON_AI_FEATURE_ROW.map((item, i) => <DezonAiFeatureItem key={i} {...item} />)}
          </div>
          <div className="dezon-ai-dark-section">
            <p className="dezon-ai-blue-title">Chỉ định phù hợp theo dữ liệu khái toán</p>
            <h2>
              {" Thông minh cho gợi ý"}
              <br />
              {" và chỉ định từ hệ sinh thái "}
            </h2>
            <p className="dezon-ai-dark-desc">
              {" Dezon phát triển hệ sinh thái dữ liệu kiến trúc sư, nhà thiết kế, nhà thầu và nhà cung cấp rộng khắp toàn Việt Nam, trên nền tảng công nghệ trí tuệ nhân tạo, giúp kết nối và gợi ý dựa trên bảng khái toán dự án kèm theo tiêu chí kỹ thuật, nhằm rút ngắn quá trình lựa chọn kiến trúc sư, nhà thầu, nhà cung cấp vật tư và nâng cao độ chính xác của quyết định. Thương hiệu và nhà cung cấp có lịch sử dữ liệu uy tín, và chuyên nghiệp sẽ có lợi thế đề xuất cao trong các gợi ý đề xuất. Hệ sinh thái dữ liệu của Dezon là nền tảng để tạo ra các quyết định lựa chọn khi các dự án được lên ý tưởng và triển khai. "}
            </p>
            {" "}
            <a href="/" className="dezon-ai-blue-btn" target="_blank" rel="noopener">{" Khám phá hệ sinh thái "}</a>
            {" "}
          </div>
          <div className="dezon-ai-final-section">
            <div className="dezon-ai-logo-text">
              {" "}
              <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="Dezon" className="dezon-ai-logo-img" />
              {" "}
              <span>AI for Planning</span>
              {" "}
            </div>
            <div className="dezon-ai-final-content">
              <h2>
                {" "}
                <span>Tối Ưu Ngân Sách Thi Công</span>
                <br />
                {" "}
                <span>Minh Bạch Báo Giá Nhà Thầu</span>
                {" "}
              </h2>
              <p>
                {" Khởi tạo báo giá khái toán ngay để kích hoạt tính năng mời thầu thông minh. Dezon giúp bạn kết nối, so sánh các phương án thi công từ các nhà thầu phù hợp, giúp đưa ra quyết định chính xác và tối ưu nhất. "}
              </p>
              {" "}
              <button type="button" className="dezon-ai-start-btn">{" Lập khái toán thi công "}</button>
              {" "}
            </div>
          </div>
        </section>
        <footer style={{ display: "none" }}>
          {" "}
          <span>By messaging Dezon AI, an AI chatbot, you agree to our</span>
          {" "}
          <a href="/dieu-khoan-su-dung-dich-vu/" target="_blank" rel="noopener">Terms</a>
          {" "}
          <span>and have read our</span>
          {" "}
          <a href="/chinh-sach-bao-mat-va-quyen-rieng-tu/" target="_blank" rel="noopener">Privacy Policy.</a>
          {" "}
          <span>See Cookie Preferences.</span>
          {" "}
        </footer>
      </div>
      <div id="selection-tooltip">
        {" "}
        <i className="fa-solid fa-quote-left" />
        {" Hỏi "}
        <strong>Dezon</strong>
        {" "}
      </div>
      <div id="term-tooltip" />
      <div id="my-files-modal">
        <div className="modal-overlay" data-dz-raw-onclick="closeMyFilesModal()" />
        <div className="modal-box">
          <div className="modal-header">
            <div>
              <h2>Báo giá của tôi</h2>
              <p>Danh sách file báo giá đã xuất</p>
            </div>
            {" "}
            <button className="btn-close-modal" data-dz-raw-onclick="closeMyFilesModal()" aria-label="Đóng">
              {" "}
              <i className="fa-solid fa-xmark" />
              {" "}
            </button>
            {" "}
          </div>
          <div id="my-files-list">
            <div id="my-files-loading" style={{ textAlign: "center", padding: "40px 0", color: "#9ca3af", fontSize: "13px" }}>
              {" "}
              <i className="fa-solid fa-circle-notch fa-spin" style={{ fontSize: "20px", display: "block", marginBottom: "12px" }} />
              {" Đang tải danh sách file... "}
            </div>
          </div>
        </div>
      </div>
      <div className="popup_bidding chatbot-bidding-trigger" style={{ display: "none" }}>
        <div className="wrap-form-content">
          {" "}
          <span className="close-bidding">✕</span>
          {" "}
          <div className="intro">
            {" "}
            <img loading="lazy" decoding="async" src="/wp-content/uploads/2026/03/cropped-Dezon-icon-2026-1-1.png" className="logo-bidding" alt="Dezon" />
            {" "}
            <h5 className="fw-500 text-center">Thông tin mời thầu</h5>
            <p style={{ color: "#7b7b7b", fontSize: "14px" }} className="mb-0 text-center">
              Gửi mời thầu là dịch vụ đấu thầu giúp khách hàng lựa chọn và so sánh nhà thầu thi công phù hợp dựa trên khái toán , vui lòng hoàn thiện 'Thông tin mời thầu' bên dưới. Dezon sẽ kết nối dự án của bạn đến các nhà thầu phù hợp, và nhận lại các bảng báo giá với ngân sách tối ưu nhất, trước khi quyết định chọn thầu
            </p>
          </div>
          <div className="box_form">
            <div className="tag-form">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Thông tin khách hàng</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/open-form.png" className="close-form" alt="" />
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/close-form.png" className="open-form" alt="" />
                    {" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input">
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">
                    Tên khách hàng / Chủ đầu tư:
                    <span className="ms-1" style={{ color: "red" }}>*</span>
                  </p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="customer_name" className="form-control" placeholder="Nhập tên khách hàng" defaultValue="" />
                    {" "}
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Email:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="email" name="email" className="form-control" placeholder="example@email.com" defaultValue="" />
                    {" "}
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">
                    Số điện thoại:
                    <span className="ms-1" style={{ color: "red" }}>*</span>
                  </p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="tel" name="phone" className="form-control" placeholder="0xxxxxxxxx" defaultValue="" inputMode="numeric" pattern="[0-9]*" maxLength="11" autoComplete="tel" data-dz-raw-oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 11);" />
                    {" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_form">
            <div className="tag-form active">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Thông tin mời thầu</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/open-form.png" className="close-form" alt="" />
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/close-form.png" className="open-form" alt="" />
                    {" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input" style={{ display: "none" }}>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Tên dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="project_name" className="form-control" placeholder="Nhập tên dự án" />
                    {" "}
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Loại hình dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="project_type" className="form-control">
                      <option value="">Chọn loại hình</option>
                      <option value="can_ho">Căn hộ</option>
                      <option value="penthouse">Penthouse</option>
                      <option value="nha_pho">Nhà phố</option>
                      <option value="biet_thu">Biệt thự</option>
                      <option value="khach_san">Khách sạn</option>
                      <option value="resort">Resort</option>
                      <option value="can_ho_dich_vu">Căn hộ dịch vụ</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Giá trị dự án:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field">
                    {" "}
                    <input type="text" name="project_value" className="form-control" placeholder="VD: 5,000,000,000" />
                    {" "}
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Tỉnh/ thành phố:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="province" className="form-control">
                      <option value="">Chọn tỉnh/ thành phố</option>
                      <option value="An Giang">An Giang</option>
                      <option value="Bà Rịa - Vũng Tàu">Bà Rịa - Vũng Tàu</option>
                      <option value="Bắc Giang">Bắc Giang</option>
                      <option value="Bắc Ninh">Bắc Ninh</option>
                      <option value="Bình Định">Bình Định</option>
                      <option value="Bình Dương">Bình Dương</option>
                      <option value="Bình Thuận">Bình Thuận</option>
                      <option value="Cà Mau">Cà Mau</option>
                      <option value="Cần Thơ">Cần Thơ</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="Đắk Lắk">Đắk Lắk</option>
                      <option value="Điện Biên">Điện Biên</option>
                      <option value="Đồng Nai">Đồng Nai</option>
                      <option value="Đồng Tháp">Đồng Tháp</option>
                      <option value="Gia Lai">Gia Lai</option>
                      <option value="Hạ Long">Hạ Long</option>
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Hà Tĩnh">Hà Tĩnh</option>
                      <option value="Hải Dương">Hải Dương</option>
                      <option value="Hải Phòng">Hải Phòng</option>
                      <option value="Hậu Giang">Hậu Giang</option>
                      <option value="Hội An">Hội An</option>
                      <option value="Huế">Huế</option>
                      <option value="Hưng Yên">Hưng Yên</option>
                      <option value="Khánh Hòa">Khánh Hòa</option>
                      <option value="Kon Tum">Kon Tum</option>
                      <option value="Lâm Đồng">Lâm Đồng</option>
                      <option value="Long An">Long An</option>
                      <option value="Mỹ Tho">Mỹ Tho</option>
                      <option value="Nghệ An">Nghệ An</option>
                      <option value="Nha Trang">Nha Trang</option>
                      <option value="Ninh Bình">Ninh Bình</option>
                      <option value="Phan Rang">Phan Rang</option>
                      <option value="Phan Thiết">Phan Thiết</option>
                      <option value="Phú Thọ">Phú Thọ</option>
                      <option value="Phú Yên">Phú Yên</option>
                      <option value="Quảng Bình">Quảng Bình</option>
                      <option value="Quảng Ninh">Quảng Ninh</option>
                      <option value="Sóc Trăng">Sóc Trăng</option>
                      <option value="Sơn La">Sơn La</option>
                      <option value="Tây Ninh">Tây Ninh</option>
                      <option value="Thái Nguyên">Thái Nguyên</option>
                      <option value="Thanh Hóa">Thanh Hóa</option>
                      <option value="Tiền Giang">Tiền Giang</option>
                      <option value="TP. Đà Nẵng">TP. Đà Nẵng</option>
                      <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Trà Vinh">Trà Vinh</option>
                      <option value="Vinh">Vinh</option>
                      <option value="Vĩnh Phúc">Vĩnh Phúc</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Hạng mục mời thầu:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field selection">
                    <select name="bid_category" className="form-control">
                      <option value="">Chọn hạng mục</option>
                      <option value="Biệt thự">Biệt thự</option>
                      <option value="Cung cấp thiết bị">Cung cấp thiết bị</option>
                      <option value="Nhà phố">Nhà phố</option>
                      <option value="Thi công">Thi công</option>
                      <option value="Thiết kế">Thiết kế</option>
                      <option value="Thiết kế thi công trọn gói">Thiết kế thi công trọn gói</option>
                    </select>
                  </div>
                </div>
              </div>
              {DS_WRAP_INPUT.map((item, i) => <BoxInput3 key={i} {...item} />)}
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">File đính kèm:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field file-select chatbot-file-select">
                    {"  "}
                    <span className="name-file" />
                    {"  "}
                    <input type="file" name="attachment_file[]" className="form-control" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.rar,.ppt,.pptx" />
                    {"  "}
                    <input type="hidden" name="pdf_url" value="" />
                    {" "}
                    <input type="hidden" name="excel_url" value="" />
                    {" "}
                  </div>
                </div>
              </div>
              <div className="row align-items-center box-input">
                <div className="col-md-4">
                  <p className="mb-0 fs-16 fw-500 text-md-end">Ảnh đính kèm:</p>
                </div>
                <div className="col-md-8">
                  <div className="input-field file-select chatbot-file-select chatbot-image-select">
                    {" "}
                    <span className="name-file" />
                    {" "}
                    <input type="file" name="attachment_image[]" className="form-control" multiple accept="image/*" />
                    {" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="box_form">
            <div className="tag-form active">
              <div className="row align-items-center">
                <div className="col-md-8 col-10">
                  <h3 className="title-form mb-0">Tiến độ dự án</h3>
                </div>
                <div className="col-md-4 col-2">
                  <div className="btn-form d-flex justify-content-end">
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/open-form.png" className="close-form" alt="" />
                    {" "}
                    <img loading="lazy" decoding="async" src="/wp-content/themes/decox/assets/images/close-form.png" className="open-form" alt="" />
                    {" "}
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap-input" style={{ display: "none" }}>
              {DS_WRAP_INPUT_2.map((item, i) => <BoxInput4 key={i} {...item} />)}
            </div>
          </div>
          <div className="btn-send">
            {" "}
            <button type="button" className="chatbot-bidding-submit-btn">Gửi thông tin mời thầu</button>
            {" "}
          </div>
        </div>
      </div>
      <style id="dz-pft-scroll">{"\n.pft-scroll{scrollbar-width:none;-ms-overflow-style:none;cursor:grab;}\n.pft-scroll::-webkit-scrollbar{display:none;}\n.pft-scroll.is-dragging{cursor:grabbing;user-select:none;}\n/* CHỈ khoá click khi ĐÃ kéo thật — gắn ngay lúc mousedown là cú bấm không tới được chip\n   (đúng lỗi đã mắc ở dải Nhà cung cấp sáng 11/08). */\n.pft-scroll.is-dragmoved .pft-tab{pointer-events:none;}\n.dz-pft-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:4;width:34px;height:34px;\n\tborder-radius:50%;border:1px solid #e2e2e2;background:#fff;color:#0A0A0A;display:flex;\n\talign-items:center;justify-content:center;cursor:pointer;padding:0;\n\tbox-shadow:0 2px 10px rgba(0,0,0,.10);transition:opacity .15s,box-shadow .15s;}\n.dz-pft-nav:hover{box-shadow:0 4px 14px rgba(0,0,0,.16);}\n.dz-pft-prev{left:-34px;}\n.dz-pft-next{right:-34px;}\n.dz-pft-nav svg{stroke:#0A0A0A;color:#0A0A0A;}\n/* Cao Hưng 14/08: nút đứng sát chip cuối nhìn như đè lên -> tách thêm 10px, CHỈ khi màn\n   đủ rộng (lề trang ≥ 44px) để không đẩy nút ra ngoài viewport gây cuộn ngang. */\n@media(min-width:1400px){.dz-pft-prev{left:-44px;}.dz-pft-next{right:-44px;}}\n.dz-pft-nav.is-off{opacity:0;pointer-events:none;}\n@media(max-width:991px){.dz-pft-nav{display:none;}}\n"}</style>
      <style id="dz-sb-toggle-css">{"\n@media (min-width:768px){\n  #sidebar{ transition: transform .28s cubic-bezier(.4,0,.2,1) !important; }\n  #main-area{ transition: margin-left .28s ease, width .28s ease !important; }\n  #dz-sb-collapse{ position:absolute; top:12px; right:10px; width:30px; height:30px; border:none; background:transparent; color:#666; cursor:pointer; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:15px; z-index:3; }\n  #dz-sb-collapse:hover{ background:#e5e5e5; color:#111; }\n  #dz-sb-open{ position:fixed; top:14px; left:14px; z-index:60; width:38px; height:38px; border:1px solid #e5e5e5; background:#fff; color:#333; border-radius:10px; cursor:pointer; display:none; align-items:center; justify-content:center; font-size:15px; box-shadow:0 2px 6px rgba(0,0,0,.10); }\n  #dz-sb-open:hover{ background:#f4f4f4; }\n  body.dz-sb-collapsed #sidebar{ transform:translateX(-100%) !important; }\n  body.dz-sb-collapsed #main-area{ margin-left:0 !important; width:100% !important; }\n  body.dz-sb-collapsed #dezon-app-wrapper{ background:#fff !important; }\n  body.dz-sb-collapsed #dz-sb-open{ display:flex; }\n}\n@media (max-width:767px){ #dz-sb-collapse, #dz-sb-open{ display:none !important; } }\n"}</style>
      {" "}
      <button id="dz-sb-open" aria-label="Mở menu" title="Mở menu">
        <i className="fa-solid fa-angles-right" />
      </button>
      {"  "}
      <style id="dz-podcast-player-size">{"\n/* Video ngang (podcast dài): nới khung, nhưng không vượt quá chiều cao màn hình (trừ chỗ cho nút đóng). */\n#video-popup-overlay.dzv-wide .video-popup-content{\n\twidth:92%;\n\tmax-width:min(1280px, 92vw, calc((100vh - 120px) * 16 / 9));\n}\n/* Short (9:16) giữ nguyên 960px như cũ — không thêm luật nào. */\n"}</style>
      <style id="dz-ppb-css">{"\n.dz-ppb-host{position:relative;}\n.dz-ppb{position:absolute;left:12px;bottom:12px;z-index:3;width:34px;height:34px;border-radius:50%;\n\tbackground:rgba(0,0,0,.62);color:#fff;display:flex;align-items:center;justify-content:center;\n\tpointer-events:none;backdrop-filter:blur(2px);}\n.dz-ppb svg{margin-left:2px}\n@media(max-width:600px){.dz-ppb{width:28px;height:28px;left:9px;bottom:9px}}\n"}</style>
      <style id="dz-bid-desc-css">{".popup_bidding textarea[name=\"project_description\"]{min-height:74px;resize:vertical;}"}</style>
    </PageShell>
  )
}
