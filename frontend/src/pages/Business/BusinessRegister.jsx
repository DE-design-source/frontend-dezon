// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/register/ (bản gốc: html/business/register/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR } from '../../data/businessRegisterData'

export default function BusinessRegister() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <section>
        <div className="wrap">
          <div className="form-wrap center">
            {" "}
            <span className="tag tag--accent">Nhận tư vấn</span>
            {" "}
            <h1>
              Xem Dezon giúp doanh nghiệp
              <br />
              bạn phát triển thế nào
            </h1>
            <p className="lead">
              Để lại thông tin, đội ngũ Dezon sẽ liên hệ tư vấn, giúp bạn thiết lập hồ sơ, đo lường hiệu quả và tìm thêm nhiều khách hàng.
            </p>
            <form className="form-card" data-dz-raw-onsubmit="event.preventDefault()">
              <div className="form-grid">
                <div className="field">
                  {" "}
                  <label htmlFor="fullname">
                    {"Họ và tên "}
                    <span className="req">*</span>
                  </label>
                  {" "}
                  <input type="text" id="fullname" name="fullname" required />
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <label htmlFor="phone">
                    {"Số điện thoại "}
                    <span className="req">*</span>
                  </label>
                  {" "}
                  <input type="tel" id="phone" name="phone" placeholder="09xx xxx xxx" required />
                  {" "}
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  {" "}
                  <label htmlFor="org">
                    {"Tên tổ chức "}
                    <span className="req">*</span>
                  </label>
                  {" "}
                  <input type="text" id="org" name="org" required />
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <label htmlFor="type">
                    {"Loại hình "}
                    <span className="req">*</span>
                  </label>
                  {" "}
                  <select defaultValue={""} id="type" name="type" required>
                    <option value="" disabled>— Chọn loại hình —</option>
                    <option value="contractor">Nhà thầu thi công</option>
                    <option value="studio">Studio thiết kế</option>
                    <option value="supplier">Nhà cung cấp</option>
                    <option value="creator">Nhà sáng tạo nội dung</option>
                  </select>
                </div>
              </div>
              <div className="field" style={{ marginBottom: "24px" }}>
                {" "}
                <label htmlFor="note">Nội dung cần tư vấn</label>
                {" "}
                <textarea id="note" name="note" placeholder="Chia sẻ ngắn gọn nhu cầu của bạn..." />
                {" "}
              </div>
              <div className="consent">
                {" "}
                <input type="checkbox" id="consent" name="consent" required />
                {" "}
                <label htmlFor="consent">
                  {"Tôi đồng ý để Dezon liên hệ tư vấn và xử lý thông tin theo "}
                  <a href="/chinh-sach-bao-mat-va-quyen-rieng-tu/">Chính sách bảo mật</a>
                  {". "}
                  <span className="req">*</span>
                </label>
                {" "}
              </div>
              {" "}
              <button type="submit" className="btn">Gửi yêu cầu tư vấn</button>
              {" "}
              <p className="form-note">Chúng tôi phản hồi trong vòng 1 ngày làm việc.</p>
            </form>
          </div>
        </div>
      </section>
      <BusinessFooter />
    </PageShell>
  )
}
