// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /business/project/ (bản gốc: html/business/project/index.html)
import PageShell from '../../components/layout/PageShell'
import BusinessTopbar from '../../components/layout/BusinessTopbar'
import BusinessFooter from '../../components/layout/BusinessFooter'
import { META, TOPBAR, BIZ_LINKS, DS_MUC_LABEL, DS_MUC_DIV } from '../../data/forProjectData'
import MucLabel from './components/MucLabel'
import MucDiv3 from './components/MucDiv3'

export default function ForProject() {
  return (
    <PageShell meta={META}>
      <BusinessTopbar {...TOPBAR} />
      <div className="dzap">
        <section style={{ background: "#FFFFFF", color: "#0A0A0A" }}>
          <div style={{
            maxWidth: "880px",
            margin: "0 auto",
            padding: "80px 24px 56px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "28px",
          }}>
            <h1 style={{
              margin: "0",
              fontSize: "44px",
              fontWeight: "500",
              lineHeight: "1.25",
              letterSpacing: "-0.6px",
              maxWidth: "820px",
              textWrap: "balance",
            }}>
              Giới thiệu dự án của bạn đến cộng đồng khách hàng, chủ đầu tư, và nhà cung ứng
            </h1>
            {" "}
            <button data-on-click="goForm" style={{
              height: "48px",
              padding: "0 28px",
              border: "none",
              borderRadius: "9999px",
              background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
              boxShadow: "rgba(31,95,219,0.35) 0px 10px 24px -10px",
              color: "#FFFFFF",
              font: "inherit",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "transform 150ms ease",
            }} className="dcx-7">
              Đăng dự án ngay
            </button>
            {" "}
            <p style={{
              margin: "4px 0 0",
              maxWidth: "760px",
              fontSize: "16px",
              lineHeight: "1.65",
              color: "#68686B",
              textWrap: "balance",
            }}>
              Giới thiệu công trình đã hoàn thành tới chủ đầu tư đang tìm đơn vị thiết kế.
              <br />
              Gắn tên nhà thầu và nhà cung cấp đã đồng hành để dự án xuất hiện trên cả hồ sơ của họ.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", maxWidth: "800px" }}>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Ưu tiên hiển thị
              </span>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Liên kết hồ sơ nhà thầu
              </span>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Liên kết hồ sơ nhà cung cấp
              </span>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Đề xuất với khách hàng
              </span>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Portfolio chuyên nghiệp
              </span>
              {" "}
              <span style={{
                padding: "8px 16px",
                border: "1px solid #E3E3E3",
                borderRadius: "9999px",
                fontSize: "13.5px",
                color: "#68686B",
                background: "#FFFFFF",
              }}>
                Đề xuất trang chủ
              </span>
              {" "}
            </div>
          </div>
        </section>
        <div data-ref="barSlot" data-style={"height:${barH}"}>
          <div data-ref="barEl" data-style={"position:${barPos};top:0;left:0;right:0;z-index:50;background:rgba(255,255,255,0.96);backdrop-filter:blur(8px);box-shadow:${barShadow}"}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "12px 24px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "none" }}>
                {" "}
                <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Mức hoàn thiện hồ sơ</span>
                {" "}
                <span style={{
                  padding: "2px 10px",
                  borderRadius: "9999px",
                  border: "1px solid #C7C7C7",
                  fontSize: "12px",
                  fontWeight: "600",
                }}>
                  <span data-txt="tier" />
                </span>
                {" "}
              </div>
              <div style={{ flex: "1 1 240px", position: "relative", height: "8px", background: "#F5F5F6", borderRadius: "9999px" }}>
                <div data-style={"position:absolute;left:0;top:0;bottom:0;border-radius:9999px;background:linear-gradient(90deg,#4A90F0 0%,#1F5FDB 100%);box-shadow:rgba(31,95,219,0.35) 0px 2px 8px 0px;transition:width 400ms cubic-bezier(0.22,1,0.36,1);width:${pctStr}"} />
                <div data-style={"position:absolute;top:-4px;bottom:-4px;width:2px;background:#0A0A0A;left:${thrStr}"} />
              </div>
              <div style={{ flex: "none", fontSize: "13.5px", color: "#68686B" }}>
                <strong style={{ color: "#0A0A0A" }}>
                  <span data-txt="filledCount" />
                  /
                  <span data-txt="total" />
                </strong>
                {" trường · "}
                <strong style={{ color: "#094BF4" }}>
                  <span data-txt="pct" />
                  %
                </strong>
              </div>
            </div>
          </div>
        </div>
        <main style={{ maxWidth: "1120px", margin: "0 auto", padding: "40px 24px 72px" }}>
          <div data-if="submitted" hidden style={{ display: "contents" }}>
            <div style={{
              maxWidth: "640px",
              margin: "40px auto",
              padding: "40px",
              border: "1px solid #E3E3E3",
              borderRadius: "14px",
              boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              alignItems: "flex-start",
            }}>
              {" "}
              <span style={{
                width: "44px",
                height: "44px",
                borderRadius: "9999px",
                background: "#094BF4",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {" "}
              <h2 style={{ margin: "0", fontSize: "34px", fontWeight: "700", letterSpacing: "-0.34px", lineHeight: "1.2" }}>
                Đã nhận hồ sơ dự án
              </h2>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.65", color: "#68686B" }}>
                {"Cảm ơn bạn. Đội ngũ Dezon sẽ xem xét và phản hồi qua email "}
                <strong style={{ color: "#0A0A0A" }}>
                  <span data-txt="v.email" />
                </strong>
                {". Hồ sơ hoàn thiện "}
                <strong style={{ color: "#0A0A0A" }}>
                  <span data-txt="pct" />
                  %
                </strong>
                {" — "}
                <span data-txt="tier" />
                .
              </p>
              {" "}
              <button data-on-click="reset" style={{
                height: "43px",
                padding: "0 22px",
                border: "none",
                borderRadius: "9999px",
                background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
                color: "#FFFFFF",
                font: "inherit",
                fontSize: "14.5px",
                fontWeight: "600",
                cursor: "pointer",
              }} className="dcx-8">
                Gửi dự án khác
              </button>
              {" "}
            </div>
          </div>
          <div data-if="editing" hidden style={{ display: "contents" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
              <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
                <section id="s-A" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                      01
                    </span>
                    {" "}
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>Thông tin dự án</h2>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "18px 20px" }}>
                    {" "}
                    <label style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                        {"Tên dự án "}
                        <span style={{ color: "#094BF4" }}>*</span>
                      </span>
                      {" "}
                      <input defaultValue="" data-field="name" data-on-change="on.name" placeholder="VD: Nhà phố Gạch Mộc" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-9" />
                      {" "}
                      <div data-if="err.name" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.name" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                        {"Loại hình công trình "}
                        <span style={{ color: "#094BF4" }}>*</span>
                      </span>
                      {" "}
                      <select data-dz-raw-value="" data-field="type" data-on-change="on.type" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} data-options="types" className="dcx-10">
                        <option value="">Chọn loại hình</option>
                      </select>
                      <div data-if="err.type" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.type" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                        {"Năm hoàn thành "}
                        <span style={{ color: "#094BF4" }}>*</span>
                      </span>
                      {" "}
                      <select data-dz-raw-value="" data-field="year" data-on-change="on.year" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} data-options="years" className="dcx-11">
                        <option value="">Chọn năm</option>
                      </select>
                      <div data-if="err.year" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.year" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Tình trạng</span>
                      {" "}
                      <select data-dz-raw-value="" data-field="status" data-on-change="on.status" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-12">
                        <option value="">Chọn tình trạng</option>
                        <option value="Đã hoàn thành">Đã hoàn thành</option>
                        <option value="Đang thi công">Đang thi công</option>
                        <option value="Concept / chưa xây dựng">Concept / chưa xây dựng</option>
                      </select>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                        {"Tỉnh / Thành phố "}
                        <span style={{ color: "#094BF4" }}>*</span>
                      </span>
                      {" "}
                      <select data-dz-raw-value="" data-field="city" data-on-change="on.city" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} data-options="cities" className="dcx-13">
                        <option value="">Chọn địa điểm</option>
                      </select>
                      <div data-if="err.city" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.city" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Địa chỉ / Quận, huyện</span>
                      {" "}
                      <input defaultValue="" data-field="address" data-on-change="on.address" placeholder="VD: Quận 2" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-14" />
                      {" "}
                    </label>
                    {" "}
                    {DS_MUC_LABEL.map((item, i) => [i > 0 && ' ', <MucLabel key={i} {...item} />])}
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Quy mô đầu tư</span>
                      {" "}
                      <select data-dz-raw-value="" data-field="budget" data-on-change="on.budget" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} data-options="budgets" className="dcx-18">
                        <option value="">Chọn khoảng</option>
                      </select>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                        <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Mô tả dự án</span>
                        <span style={{ fontSize: "12px", color: "#68686B" }}>
                          <span data-txt="descLen" />
                          {" ký tự · nên từ 300"}
                        </span>
                      </span>
                      {" "}
                      <textarea data-dz-raw-value="" data-field="desc" data-on-change="on.desc" rows="5" placeholder="Bối cảnh, ý tưởng thiết kế, giải pháp vật liệu – kỹ thuật…" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        lineHeight: "1.6",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                        resize: "vertical",
                      }} className="dcx-19" />
                      {" "}
                    </label>
                    {" "}
                  </div>
                </section>
                <section id="s-B" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                      02
                    </span>
                    {" "}
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>Đơn vị thiết kế</h2>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "18px 20px" }}>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                        {"Tên công ty / Studio "}
                        <span style={{ color: "#094BF4" }}>*</span>
                      </span>
                      {" "}
                      <input defaultValue="" data-field="company" data-on-change="on.company" placeholder="VD: Công ty TNHH Kiến trúc ABC" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-20" />
                      {" "}
                      <div data-if="err.company" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.company" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Kiến trúc sư chủ trì</span>
                      {" "}
                      <input defaultValue="" data-field="lead" data-on-change="on.lead" placeholder="Họ và tên" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-21" />
                      {" "}
                      <div data-if="err.lead" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.lead" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Nhóm thiết kế</span>
                      {" "}
                      <input defaultValue="" data-field="team" data-on-change="on.team" placeholder="Các thành viên tham gia, cách nhau bằng dấu phẩy" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-22" />
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Email liên hệ</span>
                      {" "}
                      <input type="email" defaultValue="" data-field="email" data-on-change="on.email" placeholder="studio@email.com" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-23" />
                      {" "}
                      <div data-if="err.email" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.email" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Số điện thoại</span>
                      {" "}
                      <input type="tel" defaultValue="" data-field="phone" data-on-change="on.phone" placeholder="09xx xxx xxx" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-24" />
                      {" "}
                      <div data-if="err.phone" hidden style={{ display: "contents" }}>
                        <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                          <span data-txt="err.phone" />
                        </span>
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Website / Fanpage</span>
                      {" "}
                      <input defaultValue="" data-field="website" data-on-change="on.website" placeholder="https://" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-25" />
                      {" "}
                    </label>
                    {" "}
                  </div>
                </section>
                <section id="s-D" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      {" "}
                      <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                        03
                      </span>
                      {" "}
                      <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>
                        {"Nhà thầu & Nhà cung cấp"}
                      </h2>
                      <p style={{ margin: "4px 0 0", fontSize: "13.5px", lineHeight: "1.55", color: "#68686B", maxWidth: "560px" }}>
                        <span data-txt="partnerRuleText" />
                        . Mạng lưới nhà cung cấp càng rộng càng giúp tăng hiển thị và mức độ phổ biến của dự án, góp phần giúp cộng đồng nhà cung ứng của Dezon ngày càng mở rộng và hiệu quả.
                      </p>
                    </div>
                    <div data-if="partnersOk" hidden style={{ display: "contents" }}>
                      {" "}
                      <span style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "4px 12px",
                        borderRadius: "9999px",
                        background: "#094BF4",
                        color: "#FFFFFF",
                        fontSize: "12.5px",
                        fontWeight: "600",
                      }}>
                        <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                          <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Đã đạt yêu cầu
                      </span>
                      {" "}
                    </div>
                    <div data-if="partnersNotOk" hidden style={{ display: "contents" }}>
                      {" "}
                      <span style={{
                        padding: "4px 12px",
                        borderRadius: "9999px",
                        border: "1px solid #C7C7C7",
                        fontSize: "12.5px",
                        fontWeight: "600",
                      }}>
                        Bắt buộc
                      </span>
                      {" "}
                    </div>
                  </div>
                  <div data-if="err.partners" hidden style={{ display: "contents" }}>
                    <div style={{
                      padding: "10px 14px",
                      border: "1px solid #C4320A",
                      borderRadius: "8px",
                      fontSize: "13.5px",
                      color: "#C4320A",
                    }}>
                      <span data-txt="err.partners" />
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {" "}
                    <span style={{ fontSize: "15px", fontWeight: "700" }}>Nhà thầu / Thầu phụ</span>
                    {" "}
                    <div data-for="contractorRows" style={{ display: "contents" }}>
                      <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n        <div style=\"display:flex;gap:10px;align-items:center;flex-wrap:wrap\">\n          <span style=\"flex:none;width:28px;font-size:12.5px;font-weight:600;color:#68686B;white-space:nowrap\"><span data-txt=\"num\"></span><div data-if=\"req\" hidden=\"\" style=\"display:contents\"><span style=\"color:#094BF4\"> *</span></div></span>\n          <input value=\"\" data-field=\"name\" data-on-change=\"onName\" placeholder=\"Tên nhà thầu\" style=\"flex:2 1 200px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-26\">\n          <input value=\"\" data-field=\"extra\" data-on-change=\"onExtra\" placeholder=\"Hạng mục (VD: Kết cấu, M&amp;E, Nội thất)\" style=\"flex:2 1 200px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-27\">\n          <input type=\"tel\" value=\"\" data-field=\"phone\" data-on-change=\"onPhone\" placeholder=\"Số điện thoại liên hệ\" style=\"flex:1.4 1 160px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-28\">\n          <button data-on-click=\"onRemove\" title=\"Xoá\" style=\"flex:none;width:44px;height:44px;border:1px solid #E3E3E3;border-radius:9999px;background:#FFFFFF;color:#68686B;font:inherit;font-size:18px;cursor:pointer\" class=\"dcx-29\">×</button>\n        </div>\n      " }} />
                    </div>
                    {" "}
                    <button data-on-click="addContractor" style={{
                      alignSelf: "flex-start",
                      height: "32px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      color: "#1F5FDB",
                      font: "inherit",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }} className="dcx-30">
                      + Thêm nhà thầu
                    </button>
                    {" "}
                  </div>
                  <div style={{ height: "1px", background: "#E3E3E3" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {" "}
                    <span style={{ fontSize: "15px", fontWeight: "700" }}>Nhà cung cấp vật tư</span>
                    {" "}
                    <div data-for="supplierRows" style={{ display: "contents" }}>
                      <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n        <div style=\"display:flex;gap:10px;align-items:center;flex-wrap:wrap\">\n          <span style=\"flex:none;width:28px;font-size:12.5px;font-weight:600;color:#68686B;white-space:nowrap\"><span data-txt=\"num\"></span><div data-if=\"req\" hidden=\"\" style=\"display:contents\"><span style=\"color:#094BF4\"> *</span></div></span>\n          <input value=\"\" data-field=\"name\" data-on-change=\"onName\" placeholder=\"Tên nhà cung cấp\" style=\"flex:2 1 200px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-31\">\n          <input value=\"\" data-field=\"extra\" data-on-change=\"onExtra\" placeholder=\"Sản phẩm (VD: Gạch ốp, Kính, Thiết bị vệ sinh)\" style=\"flex:2 1 200px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-32\">\n          <input type=\"tel\" value=\"\" data-field=\"phone\" data-on-change=\"onPhone\" placeholder=\"Số điện thoại liên hệ\" style=\"flex:1.4 1 160px;min-width:0;box-sizing:border-box;height:44px;padding:10px 12px;border:1px solid #E3E3E3;border-radius:6px;font:inherit;font-size:14.5px;color:#0A0A0A;background:#FFFFFF;outline:none\" class=\"dcx-33\">\n          <button data-on-click=\"onRemove\" title=\"Xoá\" style=\"flex:none;width:44px;height:44px;border:1px solid #E3E3E3;border-radius:9999px;background:#FFFFFF;color:#68686B;font:inherit;font-size:18px;cursor:pointer\" class=\"dcx-34\">×</button>\n        </div>\n      " }} />
                    </div>
                    {" "}
                    <button data-on-click="addSupplier" style={{
                      alignSelf: "flex-start",
                      height: "32px",
                      padding: "0",
                      border: "none",
                      background: "transparent",
                      color: "#1F5FDB",
                      font: "inherit",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }} className="dcx-35">
                      + Thêm nhà cung cấp
                    </button>
                    {" "}
                  </div>
                </section>
                <section id="s-G" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                      04
                    </span>
                    {" "}
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>
                      Thương hiệu sử dụng
                    </h2>
                    <p style={{ margin: "4px 0 0", fontSize: "13.5px", lineHeight: "1.55", color: "#68686B", maxWidth: "560px" }}>
                      Các thương hiệu vật liệu, thiết bị có trong công trình. VD: Toto, Panasonic, Jotun, Hafele.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                    <div data-for="brandChips" style={{ display: "contents" }}>
                      <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n        <span style=\"display:flex;align-items:center;gap:6px;height:36px;padding:0 6px 0 14px;border-radius:9999px;background:linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%);color:#FFFFFF;font-size:13.5px;font-weight:600\"><span data-txt=\"label\"></span><button data-on-click=\"remove\" title=\"Xoá\" style=\"width:24px;height:24px;border:none;border-radius:9999px;background:rgba(255,255,255,0.2);color:#FFFFFF;font:inherit;font-size:14px;line-height:1;cursor:pointer\">×</button></span>\n      " }} />
                    </div>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      height: "36px",
                      border: "1px dashed #C7C7C7",
                      borderRadius: "9999px",
                      padding: "0 4px 0 14px",
                      gap: "6px",
                      background: "#FFFFFF",
                    }}>
                      {" "}
                      <input defaultValue="" data-field="brandInput" data-on-change="onBrandInput" data-on-keydown="onBrandKey" placeholder="Nhập tên thương hiệu" style={{
                        width: "150px",
                        border: "none",
                        outline: "none",
                        font: "inherit",
                        fontSize: "13.5px",
                        color: "#0A0A0A",
                        background: "transparent",
                      }} />
                      {" "}
                      <button data-on-click="addBrand" style={{
                        height: "28px",
                        padding: "0 12px",
                        border: "none",
                        borderRadius: "9999px",
                        background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
                        color: "#FFFFFF",
                        font: "inherit",
                        fontSize: "12.5px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}>
                        + Thêm
                      </button>
                      {" "}
                    </div>
                  </div>
                </section>
                <section id="s-E" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                      05
                    </span>
                    {" "}
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>
                      {"Hình ảnh & hồ sơ"}
                    </h2>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {" "}
                    <span style={{ fontSize: "13.5px", fontWeight: "600" }}>
                      {"Ảnh đại diện "}
                      <span style={{ color: "#094BF4" }}>*</span>
                    </span>
                    {" "}
                    <label style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      aspectRatio: "16/7",
                      border: "1px dashed #C7C7C7",
                      borderRadius: "10px",
                      background: "#F5F5F6",
                      overflow: "hidden",
                      cursor: "pointer",
                    }} className="dcx-36">
                      {" "}
                      <input type="file" accept="image/*" data-on-change="onCover" style={{ display: "none" }} />
                      {" "}
                      <div data-if="cover" hidden style={{ display: "contents" }}>
                        <img data-attr-src={"${cover}"} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div data-if="noCover" hidden style={{ display: "contents" }}>
                        {" "}
                        <span style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "4px",
                          textAlign: "center",
                          padding: "16px",
                        }}>
                          <span style={{ fontSize: "14.5px", fontWeight: "600" }}>Chọn ảnh bìa</span>
                          <span style={{ fontSize: "12.5px", color: "#68686B" }}>JPG/PNG, ngang, tối thiểu 1920px</span>
                        </span>
                        {" "}
                      </div>
                      {" "}
                    </label>
                    {" "}
                    <div data-if="err.cover" hidden style={{ display: "contents" }}>
                      <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                        <span data-txt="err.cover" />
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {" "}
                    <span style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Bộ ảnh dự án</span>
                      <span style={{ fontSize: "12px", color: "#68686B" }}>
                        <span data-txt="galleryCount" />
                        {" ảnh · nên từ 8 ảnh"}
                      </span>
                    </span>
                    {" "}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(110px,1fr))", gap: "10px" }}>
                      <div data-for="galleryItems" style={{ display: "contents" }}>
                        <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n          <div style=\"position:relative;aspect-ratio:1;border-radius:8px;overflow:hidden;background:#F5F5F6\">\n            <img data-attr-src=\"${url}\" alt=\"\" style=\"width:100%;height:100%;object-fit:cover;display:block\">\n            <button data-on-click=\"onRemove\" title=\"Xoá\" style=\"position:absolute;top:6px;right:6px;width:26px;height:26px;border:none;border-radius:9999px;background:rgba(10,10,10,0.72);color:#FFFFFF;font:inherit;font-size:14px;cursor:pointer\">×</button>\n          </div>\n        " }} />
                      </div>
                      {" "}
                      <label style={{
                        aspectRatio: "1",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "2px",
                        border: "1px dashed #C7C7C7",
                        borderRadius: "8px",
                        cursor: "pointer",
                        color: "#68686B",
                        fontSize: "12.5px",
                      }} className="dcx-37">
                        {" "}
                        <input type="file" accept="image/*" multiple data-on-change="onGallery" style={{ display: "none" }} />
                        {" "}
                        <span style={{ fontSize: "22px", lineHeight: "1" }}>+</span>
                        {"Thêm ảnh "}
                      </label>
                      {" "}
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "18px 20px" }}>
                    {" "}
                    <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Nhiếp ảnh gia</span>
                      {" "}
                      <input defaultValue="" data-field="photographer" data-on-change="on.photographer" placeholder="Tên / studio chụp ảnh" style={{
                        width: "100%",
                        boxSizing: "border-box",
                        height: "44px",
                        padding: "10px 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        font: "inherit",
                        fontSize: "14.5px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                        outline: "none",
                      }} className="dcx-38" />
                      {" "}
                    </label>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {" "}
                      <span style={{ fontSize: "13.5px", fontWeight: "600" }}>Bản vẽ (mặt bằng, mặt cắt)</span>
                      {" "}
                      <label style={{
                        height: "44px",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "0 12px",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        color: "#68686B",
                        overflow: "hidden",
                      }} className="dcx-39">
                        {" "}
                        <input type="file" accept=".pdf,image/*" multiple data-on-change="onDrawings" style={{ display: "none" }} />
                        {" "}
                        <span style={{
                          flex: "none",
                          padding: "2px 10px",
                          borderRadius: "9999px",
                          background: "#F5F5F6",
                          color: "#0A0A0A",
                          fontSize: "12.5px",
                          fontWeight: "600",
                        }}>
                          Tải lên
                        </span>
                        {" "}
                        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          <span data-txt="drawingsLabel" />
                        </span>
                        {" "}
                      </label>
                      {" "}
                    </div>
                  </div>
                </section>
                <section id="s-F" style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "30px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", lineHeight: "1", color: "#1F5FDB", letterSpacing: "-0.5px" }}>
                      06
                    </span>
                    {" "}
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.2px" }}>Từ khóa gợi ý</h2>
                    <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "#68686B" }}>
                      Chọn từ khóa mô tả dự án, giúp chủ đầu tư dễ dàng tìm thấy khi tìm kiếm.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <div data-for="tagChips" style={{ display: "contents" }}>
                      <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n        <div data-if=\"on\" hidden=\"\" style=\"display:contents\">\n          <button data-on-click=\"toggle\" style=\"height:36px;padding:0 14px;border:1px solid #094BF4;border-radius:9999px;background:#094BF4;color:#FFFFFF;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer\"><span data-txt=\"label\"></span></button>\n        </div>\n        <div data-if=\"off\" hidden=\"\" style=\"display:contents\">\n          <button data-on-click=\"toggle\" style=\"height:36px;padding:0 14px;border:1px solid #C7C7C7;border-radius:9999px;background:#FFFFFF;color:#0A0A0A;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer\" class=\"dcx-40\"><span data-txt=\"label\"></span></button>\n        </div>\n      " }} />
                    </div>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      height: "36px",
                      border: "1px dashed #C7C7C7",
                      borderRadius: "9999px",
                      padding: "0 4px 0 14px",
                      gap: "6px",
                      background: "#FFFFFF",
                    }}>
                      {" "}
                      <input defaultValue="" data-field="tagInput" data-on-change="onTagInput" data-on-keydown="onTagKey" placeholder="Nhập từ khóa khác" style={{
                        width: "130px",
                        border: "none",
                        outline: "none",
                        font: "inherit",
                        fontSize: "13.5px",
                        color: "#0A0A0A",
                        background: "transparent",
                      }} />
                      {" "}
                      <button data-on-click="addTag" style={{
                        height: "28px",
                        padding: "0 12px",
                        border: "none",
                        borderRadius: "9999px",
                        background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
                        color: "#FFFFFF",
                        font: "inherit",
                        fontSize: "12.5px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}>
                        + Thêm
                      </button>
                      {" "}
                    </div>
                  </div>
                </section>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px" }}>
                  {" "}
                  <label style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    fontSize: "13.5px",
                    lineHeight: "1.55",
                    color: "#68686B",
                    cursor: "pointer",
                  }}>
                    {" "}
                    <input type="checkbox" data-checked="consent" data-on-change="toggleConsent" style={{ flex: "none", width: "18px", height: "18px", accentColor: "#094BF4", margin: "1px 0 0" }} />
                    {" "}
                    <span>Tôi xác nhận là tác giả / đại diện hợp pháp của dự án và có quyền sử dụng hình ảnh đã tải lên.</span>
                    {" "}
                  </label>
                  {" "}
                  <div data-if="err.consent" hidden style={{ display: "contents" }}>
                    <span style={{ fontSize: "12.5px", color: "#C4320A" }}>
                      <span data-txt="err.consent" />
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                    {" "}
                    <button data-on-click="submit" style={{
                      height: "48px",
                      padding: "0 28px",
                      border: "none",
                      borderRadius: "9999px",
                      background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
                      boxShadow: "rgba(31,95,219,0.35) 0px 10px 24px -10px",
                      color: "#FFFFFF",
                      font: "inherit",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "transform 150ms ease",
                    }} className="dcx-41 dcx-42">
                      Gửi dự án
                    </button>
                    {" "}
                    <span style={{ fontSize: "13.5px", color: "#68686B" }}>
                      <span data-txt="submitHint" />
                    </span>
                    {" "}
                  </div>
                </div>
              </div>
              <aside style={{ flex: "1 1 280px", position: "sticky", top: "76px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                    {" "}
                    <span style={{ fontSize: "15px", fontWeight: "700" }}>Tiến độ</span>
                    {" "}
                    <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.4px", color: "#094BF4" }}>
                      <span data-txt="pct" />
                      %
                    </span>
                    {" "}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div data-for="secs" style={{ display: "contents" }}>
                      <template data-tpl="" dangerouslySetInnerHTML={{ __html: "\n        <button data-on-click=\"go\" style=\"display:flex;align-items:center;gap:10px;padding:9px 0;border:none;border-top:1px solid #E3E3E3;background:transparent;font:inherit;text-align:left;cursor:pointer;color:#0A0A0A\" class=\"dcx-43\">\n          <div data-if=\"done\" hidden=\"\" style=\"display:contents\"><span style=\"flex:none;width:18px;height:18px;border-radius:9999px;background:#094BF4;color:#FFFFFF;display:flex;align-items:center;justify-content:center\"><svg width=\"10\" height=\"10\" viewBox=\"0 0 20 20\" fill=\"none\"><path d=\"M4 10.5l4 4 8-9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></span></div>\n          <div data-if=\"notDone\" hidden=\"\" style=\"display:contents\"><span style=\"flex:none;width:18px;height:18px;box-sizing:border-box;border-radius:9999px;border:1px solid #C7C7C7\"></span></div>\n          <span style=\"flex:1;font-size:13.5px;font-weight:600\"><span data-txt=\"title\"></span></span>\n          <span style=\"font-size:12.5px;color:#68686B\"><span data-txt=\"filled\"></span>/<span data-txt=\"total\"></span></span>\n        </button>\n      " }} />
                    </div>
                  </div>
                </div>
                <div style={{
                  background: "linear-gradient(135deg,#4A90F0 0%,#1F5FDB 100%)",
                  color: "#FFFFFF",
                  borderRadius: "14px",
                  padding: "22px",
                  boxShadow: "rgba(31,95,219,0.35) 0px 12px 28px -12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}>
                  {" "}
                  <span style={{ fontSize: "15px", fontWeight: "700" }}>Tăng hiển thị với dữ liệu đầy đủ</span>
                  {" "}
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    fontSize: "13.5px",
                    lineHeight: "1.55",
                    color: "#FFFFFF",
                  }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <span style={{ flex: "none", color: "#FFFFFF", fontWeight: "800" }}>01</span>
                      <span>
                        {"Hồ sơ dự án đạt từ "}
                        <span data-txt="thr" />
                        % được ưu tiên đề xuất trên nền tảng.
                      </span>
                    </div>
                    {DS_MUC_DIV.map((item, i) => <MucDiv3 key={i} {...item} />)}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
        <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(250,250,250,0.5)" }}>
          <div style={{
            maxWidth: "1120px",
            margin: "0 auto",
            padding: "40px 24px 28px",
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
            fontSize: "13.5px",
          }}>
            {" "}
            <span style={{ color: "#FFFFFF", fontWeight: "800", fontSize: "18px" }}>dezon</span>
            {" "}
            <span>© 2026 Dezon · Kết nối chủ đầu tư, kiến trúc sư và nhà thầu</span>
            {" "}
          </div>
        </footer>
      </div>
      <BusinessFooter bizLinks={BIZ_LINKS} />
    </PageShell>
  )
}
