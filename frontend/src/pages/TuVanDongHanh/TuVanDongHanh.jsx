// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Trang /tu-van-dong-hanh/ (bản gốc: html/tu-van-dong-hanh/index.html)
import PageShell from '../../components/layout/PageShell'
import { META, DS_MUC_DIV, DS_MUC_DIV_2, DS_MUC_DIV_3, DS_MUC_BUTTON, DS_MUC_DIV_4, DS_MUC_DIV_5, DS_MUC_DIV_6, DS_MUC_DIV_7 } from '../../data/tuVanDongHanhData'
import MucDiv10 from './components/MucDiv10'
import MucDiv11 from './components/MucDiv11'
import MucDiv12 from './components/MucDiv12'
import MucButton2 from './components/MucButton2'
import MucDiv13 from './components/MucDiv13'
import MucDiv14 from './components/MucDiv14'
import MucDiv15 from './components/MucDiv15'
import MucDiv16 from './components/MucDiv16'

export default function TuVanDongHanh() {
  return (
    <PageShell meta={META}>
      <div id="dz-root">
        <div style={{ width: "100%" }}>
          <header style={{
            position: "sticky",
            top: "0",
            zIndex: "50",
            background: "#0A0A0A",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              height: "66px",
              display: "flex",
              alignItems: "center",
              gap: "28px",
            }}>
              {" "}
              <a href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
                <noscript />
                <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="Dezon" style={{ height: "22px", width: "auto", display: "block", filter: "brightness(0) invert(1)" }} />
              </a>
              {" "}
              <span style={{
                border: "1px solid rgba(255,255,255,0.28)",
                color: "#FFFFFF",
                fontSize: "11.5px",
                fontWeight: "600",
                padding: "5px 12px",
                borderRadius: "9999px",
                whiteSpace: "nowrap",
                marginLeft: "-16px",
              }}>
                Đồng hành
              </span>
              <nav style={{ display: "flex", gap: "22px", alignItems: "center", flex: "1", flexWrap: "wrap" }}>
                {" "}
                <a href="#quytrinh" style={{ fontSize: "14px", fontWeight: "600", color: "rgba(250,250,250,0.7)", textDecoration: "none" }} className="dzs1">
                  Quy trình tư vấn
                </a>
                {" "}
                <a href="#dulieu" style={{ fontSize: "14px", fontWeight: "600", color: "rgba(250,250,250,0.7)", textDecoration: "none" }} className="dzs2">
                  Dữ liệu giá
                </a>
                {" "}
                <a href="#camket" style={{ fontSize: "14px", fontWeight: "600", color: "rgba(250,250,250,0.7)", textDecoration: "none" }} className="dzs3">
                  Cam kết
                </a>
                {" "}
                <a href="#sosanh" style={{ fontSize: "14px", fontWeight: "600", color: "rgba(250,250,250,0.7)", textDecoration: "none" }} className="dzs4">
                  So sánh
                </a>
              </nav>
              {" "}
              <a href="tel:0935489789" style={{
                fontSize: "13.5px",
                fontWeight: "600",
                color: "#FFFFFF",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                {" "}
                <span style={{ width: "6px", height: "6px", borderRadius: "9999px", background: "#094BF4" }} />
                {"0935 489 789 "}
              </a>
              {" "}
              <a href="#lienhe" style={{
                background: "#094BF4",
                color: "#FFFFFF",
                fontSize: "12.5px",
                fontWeight: "600",
                padding: "8px 16px",
                borderRadius: "9999px",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }} className="dzs5">
                Đặt lịch tư vấn
              </a>
            </div>
          </header>
          <section style={{ background: "#FFFFFF", padding: "72px 0 0 0" }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              {" "}
              <span style={{
                display: "inline-block",
                border: "1px solid #E3E3E3",
                color: "#0A0A0A",
                fontSize: "10.5px",
                fontWeight: "500",
                letterSpacing: "0.6px",
                textTransform: "uppercase",
                padding: "4px 10px",
                borderRadius: "9999px",
              }}>
                Tư vấn đồng hành
              </span>
              <h1 style={{
                margin: "22px 0 0 0",
                fontSize: "52px",
                fontWeight: "800",
                lineHeight: "1.08",
                letterSpacing: "-1px",
                color: "#0A0A0A",
                maxWidth: "900px",
                textWrap: "pretty",
              }}>
                {"Dezon – Giải pháp tư vấn & đồng hành toàn diện cho mọi công trình"}
              </h1>
              <p style={{
                margin: "20px 0 0 0",
                fontSize: "17px",
                lineHeight: "1.65",
                color: "#68686B",
                maxWidth: "660px",
                textWrap: "pretty",
              }}>
                Tối ưu hóa nguồn vốn đầu tư, bảo chứng chất lượng kỹ thuật, nâng tầm giá trị thẩm mỹ và cam kết tiến độ vận hành.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "30px" }}>
                {" "}
                <a href="#lienhe" style={{
                  background: "#094BF4",
                  color: "#FFFFFF",
                  fontSize: "14.5px",
                  fontWeight: "600",
                  padding: "13px 22px",
                  borderRadius: "8px",
                  textDecoration: "none",
                }} className="dzs6">
                  Đặt lịch tư vấn đồng hành →
                </a>
                {" "}
                <a href="#quytrinh" style={{
                  border: "1px solid #E3E3E3",
                  color: "#0A0A0A",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "12px 20px",
                  borderRadius: "9999px",
                  textDecoration: "none",
                }} className="dzs7">
                  Xem quy trình 5 bước
                </a>
              </div>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
                gap: "16px",
                marginTop: "56px",
                paddingBottom: "56px",
              }}>
                {DS_MUC_DIV.map((item, i) => <MucDiv10 key={i} {...item} />)}
              </div>
            </div>
          </section>
          <section style={{ background: "#F5F5F6", borderTop: "1px solid #E3E3E3", borderBottom: "1px solid #E3E3E3" }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            }}>
              {DS_MUC_DIV_2.map((item, i) => <MucDiv11 key={i} {...item} />)}
            </div>
          </section>
          <section style={{ background: "#FFFFFF", padding: "88px 0" }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: "56px",
              alignItems: "start",
            }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                  Triết lý làm việc
                </div>
                <h2 style={{
                  margin: "14px 0 0 0",
                  fontSize: "40px",
                  fontWeight: "800",
                  lineHeight: "1.15",
                  letterSpacing: "-0.8px",
                  color: "#0A0A0A",
                  textWrap: "pretty",
                }}>
                  {"Mô hình “Đồng hành & Định hướng”"}
                </h2>
                <p style={{ margin: "20px 0 0 0", fontSize: "16px", lineHeight: "1.65", color: "#68686B", textWrap: "pretty" }}>
                  {"Quy trình tư vấn tại Dezon được vận hành theo mô hình "}
                  <strong style={{ color: "#0A0A0A", fontWeight: "700" }}>{"“Đồng hành & Định hướng”"}</strong>
                  . Chúng tôi không chỉ cung cấp giải pháp đơn thuần, mà còn trao cho chủ đầu tư một bức tranh toàn cảnh minh bạch, kiểm soát rủi ro từ giai đoạn chuẩn bị đầu tiên đến khi công trình hoàn thiện và đi vào vận hành.
                </p>
                <p style={{ margin: "16px 0 0 0", fontSize: "16px", lineHeight: "1.65", color: "#68686B", textWrap: "pretty" }}>
                  Toàn bộ khuyến nghị đều tra cứu được: cơ sở dữ liệu giá của Dezon hình thành từ các giao dịch thực tế trên nền tảng, không phải mức giá tham khảo chung.
                </p>
                <div style={{
                  display: "flex",
                  gap: "28px",
                  flexWrap: "wrap",
                  marginTop: "32px",
                  paddingTop: "28px",
                  borderTop: "1px solid #E3E3E3",
                }}>
                  <div>
                    <div style={{ fontSize: "34px", fontWeight: "800", letterSpacing: "-0.7px", color: "#0A0A0A" }}>240+</div>
                    <div style={{ fontSize: "13.5px", color: "#68686B", marginTop: "2px", maxWidth: "200px", lineHeight: "1.55" }}>
                      nhà thầu đã kiểm định năng lực, sẵn sàng tham gia mời thầu.
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "34px", fontWeight: "800", letterSpacing: "-0.7px", color: "#0A0A0A" }}>100%</div>
                    <div style={{ fontSize: "13.5px", color: "#68686B", marginTop: "2px", maxWidth: "200px", lineHeight: "1.55" }}>
                      miễn phí cho chủ đầu tư, trọn quy trình tư vấn.
                    </div>
                  </div>
                </div>
              </div>
              <div style={{
                borderRadius: "14px",
                overflow: "hidden",
                background: "#F5F5F6",
                border: "1px solid #E3E3E3",
                padding: "34px 36px 30px 36px",
              }}>
                <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                  Ba trụ cột của mô hình
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0", marginTop: "22px" }}>
                  {DS_MUC_DIV_3.map((item, i) => <MucDiv12 key={i} {...item} />)}
                </div>
                <div style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginTop: "24px",
                  paddingTop: "22px",
                  borderTop: "1px solid #E3E3E3",
                }}>
                  {" "}
                  <span style={{
                    border: "1px solid #E3E3E3",
                    background: "#FFFFFF",
                    color: "#0A0A0A",
                    fontSize: "11.5px",
                    fontWeight: "600",
                    padding: "5px 12px",
                    borderRadius: "9999px",
                  }}>
                    Đồng hành trung lập
                  </span>
                  {" "}
                  <span style={{
                    border: "1px solid #E3E3E3",
                    background: "#FFFFFF",
                    color: "#0A0A0A",
                    fontSize: "11.5px",
                    fontWeight: "600",
                    padding: "5px 12px",
                    borderRadius: "9999px",
                  }}>
                    Không phí ưu tiên
                  </span>
                  {" "}
                  <span style={{
                    border: "1px solid #E3E3E3",
                    background: "#FFFFFF",
                    color: "#0A0A0A",
                    fontSize: "11.5px",
                    fontWeight: "600",
                    padding: "5px 12px",
                    borderRadius: "9999px",
                  }}>
                    Miễn phí cho chủ đầu tư
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section id="quytrinh" style={{
            background: "#F5F5F6",
            padding: "88px 0",
            borderTop: "1px solid #E3E3E3",
            borderBottom: "1px solid #E3E3E3",
          }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                Lộ trình tư vấn
              </div>
              <h2 style={{
                margin: "14px 0 0 0",
                fontSize: "40px",
                fontWeight: "800",
                lineHeight: "1.15",
                letterSpacing: "-0.8px",
                color: "#0A0A0A",
                maxWidth: "760px",
                textWrap: "pretty",
              }}>
                5 bước đồng hành cùng chủ đầu tư
              </h2>
              <p style={{
                margin: "16px 0 0 0",
                fontSize: "16px",
                lineHeight: "1.65",
                color: "#68686B",
                maxWidth: "640px",
                textWrap: "pretty",
              }}>
                Từ kế hoạch tổng thể đến khi chốt hợp đồng thi công — mỗi bước đều có mục tiêu, đầu ra và tiêu chí kiểm soát rõ ràng.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,320px) minmax(0,1fr)", gap: "24px", marginTop: "40px" }} data-screen-label="Quy trình">
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {" "}
                  {DS_MUC_BUTTON.map((item, i) => [i > 0 && ' ', <MucButton2 key={i} {...item} />])}
                  {" "}
                  <a href="#lienhe" style={{
                    marginTop: "8px",
                    display: "block",
                    textAlign: "center",
                    background: "#094BF4",
                    color: "#FFFFFF",
                    fontSize: "13.5px",
                    fontWeight: "600",
                    padding: "14px 18px",
                    borderRadius: "10px",
                    textDecoration: "none",
                  }} className="dzs13">
                    Đặt lịch tư vấn →
                  </a>
                </div>
                <div style={{
                  background: "#FFFFFF",
                  border: "1px solid #E3E3E3",
                  borderRadius: "14px",
                  padding: "34px 36px 30px 36px",
                  boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
                }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
                    {" "}
                    <span style={{ fontSize: "48px", fontWeight: "800", letterSpacing: "-1px", color: "#094BF4", lineHeight: "1" }}>
                      01
                    </span>
                    {" "}
                    <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#68686B" }}>
                      Bước 1 / 05
                    </span>
                  </div>
                  <h3 style={{
                    margin: "14px 0 0 0",
                    fontSize: "28px",
                    fontWeight: "800",
                    lineHeight: "1.25",
                    letterSpacing: "-0.5px",
                    color: "#0A0A0A",
                    textWrap: "pretty",
                  }}>
                    Lập kế hoạch tổng thể dự án
                  </h3>
                  <div style={{ marginTop: "18px", borderLeft: "2px solid #094BF4", padding: "2px 0 2px 16px" }}>
                    <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                      Mục tiêu
                    </div>
                    <p style={{
                      margin: "6px 0 0 0",
                      fontSize: "15px",
                      lineHeight: "1.65",
                      color: "#0A0A0A",
                      maxWidth: "640px",
                      textWrap: "pretty",
                    }}>
                      Quản trị toàn diện lộ trình, tối ưu hóa thời gian và kiểm soát chặt chẽ các mốc tiến độ then chốt.
                    </p>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "24px", marginTop: "28px" }}>
                    <div>
                      <div style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        letterSpacing: "-0.16px",
                        color: "#0A0A0A",
                        paddingBottom: "10px",
                        borderBottom: "1px solid #E3E3E3",
                      }}>
                        Lập tiến độ thi công tổng thể
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          {" "}
                          <span style={{ width: "5px", height: "5px", borderRadius: "9999px", background: "#094BF4", marginTop: "8px", flex: "none" }} />
                          {" "}
                          <span style={{ fontSize: "13.5px", lineHeight: "1.65", color: "#68686B" }}>
                            {"Phân kỳ rõ ràng từng giai đoạn: Ý tưởng ➔ Thiết kế ➔ Thủ tục pháp lý ➔ Lựa chọn nhà thầu ➔ Thi công ➔ Nghiệm thu & Bàn giao."}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          {" "}
                          <span style={{ width: "5px", height: "5px", borderRadius: "9999px", background: "#094BF4", marginTop: "8px", flex: "none" }} />
                          {" "}
                          <span style={{ fontSize: "13.5px", lineHeight: "1.65", color: "#68686B" }}>
                            Thiết lập các cột mốc kiểm soát chất lượng nhằm kiểm soát rủi ro trễ tiến độ.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        letterSpacing: "-0.16px",
                        color: "#0A0A0A",
                        paddingBottom: "10px",
                        borderBottom: "1px solid #E3E3E3",
                      }}>
                        {"Xác định thẩm quyền & Trách nhiệm"}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          {" "}
                          <span style={{ width: "5px", height: "5px", borderRadius: "9999px", background: "#094BF4", marginTop: "8px", flex: "none" }} />
                          {" "}
                          <span style={{ fontSize: "13.5px", lineHeight: "1.65", color: "#68686B" }}>
                            Phân định rõ phạm vi công việc giữa chủ đầu tư, nhà thầu và các đơn vị phối hợp, đảm bảo dự án vận hành trơn tru.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        letterSpacing: "-0.16px",
                        color: "#0A0A0A",
                        paddingBottom: "10px",
                        borderBottom: "1px solid #E3E3E3",
                      }}>
                        Quản trị rủi ro chủ động
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                          {" "}
                          <span style={{ width: "5px", height: "5px", borderRadius: "9999px", background: "#094BF4", marginTop: "8px", flex: "none" }} />
                          {" "}
                          <span style={{ fontSize: "13.5px", lineHeight: "1.65", color: "#68686B" }}>
                            Dự báo sớm các “điểm nghẽn” tiềm ẩn (thủ tục cấp phép, chuỗi cung ứng vật tư) và chủ động đề xuất giải pháp ứng phó hiệu quả.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="dulieu" style={{ background: "#0A0A0A", padding: "80px 0" }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "24px", flexWrap: "wrap", alignItems: "flex-end" }}>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#4275F8" }}>
                    Dữ liệu tham chiếu
                  </div>
                  <h2 style={{
                    margin: "14px 0 0 0",
                    fontSize: "34px",
                    fontWeight: "800",
                    lineHeight: "1.2",
                    letterSpacing: "-0.7px",
                    color: "#FFFFFF",
                    maxWidth: "640px",
                    textWrap: "pretty",
                  }}>
                    Khung giá tư vấn tham khảo
                  </h2>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {" "}
                  <button type="button" style={{
                    background: "#094BF4",
                    border: "1px solid #094BF4",
                    color: "#FFFFFF",
                    fontSize: "12.5px",
                    fontWeight: "600",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    cursor: "pointer",
                  }}>
                    TP.HCM
                  </button>
                  {" "}
                  <button type="button" style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "rgba(250,250,250,0.7)",
                    fontSize: "12.5px",
                    fontWeight: "600",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    cursor: "pointer",
                  }}>
                    Hà Nội
                  </button>
                  {" "}
                  <button type="button" style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "rgba(250,250,250,0.7)",
                    fontSize: "12.5px",
                    fontWeight: "600",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    cursor: "pointer",
                  }}>
                    Đà Nẵng
                  </button>
                  {" "}
                  <button type="button" style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    color: "rgba(250,250,250,0.7)",
                    fontSize: "12.5px",
                    fontWeight: "600",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    cursor: "pointer",
                  }}>
                    Cần Thơ
                  </button>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "16px", marginTop: "32px" }}>
                {DS_MUC_DIV_4.map((item, i) => <MucDiv13 key={i} {...item} />)}
              </div>
              <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap", marginTop: "24px" }}>
                {" "}
                <span style={{ fontSize: "12.5px", color: "rgba(250,250,250,0.45)" }}>
                  Đơn giá thi công phần thô, cập nhật theo dữ liệu giao dịch mới nhất trên nền tảng.
                </span>
                {" "}
                <a href="/business/" style={{
                  border: "1px solid rgba(255,255,255,0.4)",
                  color: "#FAFAFA",
                  fontSize: "13px",
                  fontWeight: "600",
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  textDecoration: "none",
                }} className="dzs14">
                  Tìm hiểu Dezon Business
                </a>
              </div>
            </div>
          </section>
          <section style={{ background: "#094BF4", padding: "48px 0" }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              display: "flex",
              gap: "28px",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
              <div>
                <div style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px", color: "#FFFFFF", textWrap: "pretty" }}>
                  Bạn đang chuẩn bị đầu tư một công trình?
                </div>
                <p style={{
                  margin: "8px 0 0 0",
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "rgba(255,255,255,0.86)",
                  maxWidth: "640px",
                }}>
                  {"Dezon tư vấn lộ trình & khung ngân sách phù hợp với dự án của bạn."}
                </p>
              </div>
              {" "}
              <a href="#lienhe" style={{
                background: "#FFFFFF",
                color: "#0A0A0A",
                fontSize: "14.5px",
                fontWeight: "600",
                padding: "13px 22px",
                borderRadius: "8px",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }} className="dzs15">
                Đặt lịch tư vấn →
              </a>
            </div>
          </section>
          <section id="camket" style={{ background: "#FFFFFF", padding: "88px 0" }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                Cam kết từ Dezon
              </div>
              <h2 style={{
                margin: "14px 0 0 0",
                fontSize: "40px",
                fontWeight: "800",
                lineHeight: "1.15",
                letterSpacing: "-0.8px",
                color: "#0A0A0A",
                maxWidth: "760px",
                textWrap: "pretty",
              }}>
                Đứng về phía chủ đầu tư, trong suốt hành trình
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "20px", marginTop: "36px" }}>
                {DS_MUC_DIV_5.map((item, i) => <MucDiv14 key={i} {...item} />)}
              </div>
            </div>
          </section>
          <section id="sosanh" style={{
            background: "#F5F5F6",
            padding: "88px 0",
            borderTop: "1px solid #E3E3E3",
            borderBottom: "1px solid #E3E3E3",
          }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                So sánh
              </div>
              <h2 style={{
                margin: "14px 0 0 0",
                fontSize: "40px",
                fontWeight: "800",
                lineHeight: "1.15",
                letterSpacing: "-0.8px",
                color: "#0A0A0A",
                maxWidth: "820px",
                textWrap: "pretty",
              }}>
                Tự tìm kiếm hay chọn dịch vụ tư vấn đồng hành?
              </h2>
              <div style={{
                marginTop: "36px",
                background: "#FFFFFF",
                border: "1px solid #E3E3E3",
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
              }}>
                {DS_MUC_DIV_6.map((item, i) => <MucDiv15 key={i} {...item} />)}
              </div>
            </div>
          </section>
          <section style={{ background: "#FFFFFF", padding: "88px 0" }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "48px",
              alignItems: "start",
            }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1.2px", textTransform: "uppercase", color: "#094BF4" }}>
                  Câu hỏi thường gặp
                </div>
                <h2 style={{
                  margin: "14px 0 0 0",
                  fontSize: "34px",
                  fontWeight: "800",
                  lineHeight: "1.2",
                  letterSpacing: "-0.7px",
                  color: "#0A0A0A",
                  textWrap: "pretty",
                }}>
                  Trước khi gửi hồ sơ dự án
                </h2>
                <p style={{ margin: "16px 0 0 0", fontSize: "15px", lineHeight: "1.65", color: "#68686B" }}>
                  {"Còn thắc mắc khác? Gọi tổng đài "}
                  <a href="tel:0935489789" style={{ fontWeight: "600" }}>0935 489 789</a>
                  {" hoặc email support@dezon.vn."}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {DS_MUC_DIV_7.map((item, i) => <MucDiv16 key={i} {...item} />)}
              </div>
            </div>
          </section>
          <section id="lienhe" style={{ background: "#0A0A0A", padding: "88px 0" }}>
            <div style={{
              maxWidth: "1120px",
              margin: "0 auto",
              padding: "0 24px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
              gap: "48px",
              alignItems: "start",
            }}>
              <div>
                {" "}
                <span style={{
                  display: "inline-block",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "rgba(250,250,250,0.9)",
                  fontSize: "10.5px",
                  fontWeight: "500",
                  letterSpacing: "0.6px",
                  textTransform: "uppercase",
                  padding: "4px 10px",
                  borderRadius: "9999px",
                }}>
                  Miễn phí 100%
                </span>
                <h2 style={{
                  margin: "20px 0 0 0",
                  fontSize: "38px",
                  fontWeight: "800",
                  lineHeight: "1.15",
                  letterSpacing: "-0.8px",
                  color: "#FFFFFF",
                  textWrap: "pretty",
                }}>
                  Đặt lịch tư vấn đồng hành cùng Dezon
                </h2>
                <p style={{
                  margin: "18px 0 0 0",
                  fontSize: "16px",
                  lineHeight: "1.65",
                  color: "rgba(250,250,250,0.62)",
                  maxWidth: "520px",
                  textWrap: "pretty",
                }}>
                  Để lại thông tin, chuyên gia Dezon sẽ liên hệ trong vòng 24h để trao đổi về lộ trình, khung ngân sách và tiêu chuẩn hoàn thiện phù hợp với công trình của bạn.
                </p>
                <div style={{
                  display: "flex",
                  gap: "40px",
                  flexWrap: "wrap",
                  marginTop: "32px",
                  paddingTop: "28px",
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                }}>
                  <div>
                    <div style={{ fontSize: "11px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(250,250,250,0.45)" }}>
                      Hotline (Zalo)
                    </div>
                    {" "}
                    <a href="tel:0935489789" style={{
                      fontSize: "19px",
                      fontWeight: "800",
                      color: "#FFFFFF",
                      textDecoration: "none",
                      display: "block",
                      marginTop: "6px",
                    }}>
                      0935 489 789
                    </a>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", letterSpacing: "1.2px", textTransform: "uppercase", color: "rgba(250,250,250,0.45)" }}>
                      Email
                    </div>
                    {" "}
                    <a href="mailto:support@dezon.vn" style={{
                      fontSize: "19px",
                      fontWeight: "800",
                      color: "#FFFFFF",
                      textDecoration: "none",
                      display: "block",
                      marginTop: "6px",
                    }}>
                      support@dezon.vn
                    </a>
                  </div>
                </div>
              </div>
              <div style={{
                background: "#FFFFFF",
                borderRadius: "14px",
                padding: "30px 30px 26px 30px",
                boxShadow: "rgba(10,10,10,0.28) 0px 24px 48px -28px",
              }}>
                <form noValidate>
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: "0" }} />
                  <div style={{ fontSize: "17px", fontWeight: "700", letterSpacing: "-0.17px", color: "#0A0A0A" }}>
                    Thông tin dự án
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "14px", marginTop: "18px" }}>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Họ và tên *
                      </span>
                      {" "}
                      <input type="text" required placeholder="Nguyễn Văn A" name="name" autoComplete="name" maxLength="120" style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }} />
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Số điện thoại *
                      </span>
                      {" "}
                      <input type="tel" required placeholder="09xx xxx xxx" name="phone" autoComplete="tel" maxLength="20" pattern={"[0-9 +().-]{8,20}"} style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }} />
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Khu vực
                      </span>
                      {" "}
                      <input type="text" placeholder="TP.HCM" name="area" maxLength="80" style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }} />
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Loại công trình
                      </span>
                      {" "}
                      <select name="type" style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }}>
                        <option>Nhà phố</option>
                        <option>Biệt thự</option>
                        <option>Căn hộ / Cải tạo nội thất</option>
                        <option>Văn phòng</option>
                        <option>FnB</option>
                        <option>Showroom</option>
                        <option>Toà nhà</option>
                        <option>Khác</option>
                      </select>
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Diện tích (m²)
                      </span>
                      {" "}
                      <input type="text" placeholder="220" name="size" inputMode="numeric" maxLength="20" style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }} />
                      {" "}
                    </label>
                    {" "}
                    <label style={{ display: "block" }}>
                      {" "}
                      <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                        Ngân sách dự kiến
                      </span>
                      {" "}
                      <select name="budget" style={{
                        width: "100%",
                        border: "1px solid #E3E3E3",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "14px",
                        color: "#0A0A0A",
                        background: "#FFFFFF",
                      }}>
                        <option>Dưới 800 triệu</option>
                        <option>800 triệu – 2 tỷ</option>
                        <option>2 – 5 tỷ</option>
                        <option>Trên 5 tỷ</option>
                      </select>
                      {" "}
                    </label>
                  </div>
                  {" "}
                  <label style={{ display: "block", marginTop: "14px" }}>
                    {" "}
                    <span style={{ display: "block", fontSize: "12.5px", fontWeight: "600", color: "#0A0A0A", marginBottom: "6px" }}>
                      Nhu cầu tư vấn
                    </span>
                    <textarea rows="3" name="need" maxLength="2000" placeholder="Mục tiêu công trình, thời điểm dự kiến khởi công, hạng mục cần tư vấn…" style={{
                      width: "100%",
                      border: "1px solid #E3E3E3",
                      borderRadius: "6px",
                      padding: "10px 12px",
                      fontSize: "14px",
                      color: "#0A0A0A",
                      background: "#FFFFFF",
                      resize: "vertical",
                    }} />
                  </label>
                  {" "}
                  <button type="submit" data-dz-submit-btn="1" style={{
                    width: "100%",
                    marginTop: "18px",
                    background: "#094BF4",
                    color: "#FFFFFF",
                    border: "none",
                    fontSize: "14.5px",
                    fontWeight: "600",
                    padding: "13px 22px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }} className="dzs20">
                    Gửi yêu cầu tư vấn →
                  </button>
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "14px" }}>
                    {" "}
                    <span style={{ fontSize: "12px", color: "#68686B" }}>Miễn phí trọn quy trình</span>
                    {" "}
                    <span style={{ fontSize: "12px", color: "#68686B" }}>Không gọi điện làm phiền</span>
                    {" "}
                    <span style={{ fontSize: "12px", color: "#68686B" }}>Bảo mật thông tin</span>
                  </div>
                </form>
              </div>
            </div>
          </section>
          <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "64px 0 28px 0" }}>
            <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "32px" }}>
                <div>
                  <noscript />
                  <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src="/wp-content/themes/decox/assets/images/Dezon-2026-SVG-black.svg" alt="Dezon" style={{ height: "22px", width: "auto", display: "block", filter: "brightness(0) invert(1)" }} />
                  <p style={{
                    margin: "12px 0 0 0",
                    fontSize: "13.5px",
                    lineHeight: "1.65",
                    color: "rgba(250,250,250,0.5)",
                    maxWidth: "260px",
                  }}>
                    {"Design and build data zone — nền tảng dữ liệu ngành thiết kế & xây dựng."}
                  </p>
                  <div style={{ marginTop: "14px", fontSize: "13.5px", color: "rgba(250,250,250,0.5)" }}>
                    {"Hotline: "}
                    <a href="tel:0935489789" style={{ color: "#FFFFFF", fontWeight: "600", textDecoration: "none" }}>
                      0935 489 789
                    </a>
                  </div>
                  <div style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)" }}>Email: support@dezon.vn</div>
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>Dịch vụ</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
                    {" "}
                    <a href="/chon-thau/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs21">
                      Chọn thầu
                    </a>
                    {" "}
                    <a href="/moi-thau/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs22">
                      Dự án mời thầu
                    </a>
                    {" "}
                    <a href="/nha-thau/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs23">
                      Danh sách nhà thầu
                    </a>
                    {" "}
                    <a href="/studio/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs24">
                      Văn phòng thiết kế
                    </a>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>Công ty</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
                    {" "}
                    <a href="/gioi-thieu/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs25">
                      Giới thiệu
                    </a>
                    {" "}
                    <a href="/business/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs26">
                      Dezon Business
                    </a>
                    {" "}
                    <a href="/tin-tuc/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs27">
                      Blog
                    </a>
                    {" "}
                    <a href="/supplier/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs28">
                      Đối tác
                    </a>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#FFFFFF" }}>Pháp lý</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
                    {" "}
                    <a href="/chinh-sach-bao-mat-va-quyen-rieng-tu/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs29">
                      Chính sách riêng tư
                    </a>
                    {" "}
                    <a href="/dieu-khoan-su-dung-dich-vu/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs30">
                      Điều khoản dịch vụ
                    </a>
                    {" "}
                    <a href="/dezon-ai-safety/" style={{ fontSize: "13.5px", color: "rgba(250,250,250,0.5)", textDecoration: "none" }} className="dzs31">
                      AI Safety
                    </a>
                  </div>
                </div>
              </div>
              <div style={{
                marginTop: "44px",
                paddingTop: "24px",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                fontSize: "12.5px",
                color: "rgba(250,250,250,0.45)",
              }}>
                © 2026 Dezon. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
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
          <a className="dz-acctpop__cta" rel="nofollow" href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftu-van-dong-hanh%2F"} data-dz-acctpop-go="">
            Tạo tài khoản miễn phí
          </a>
          <div className="dz-acctpop__login">
            {"Đã có tài khoản? "}
            <a href={"/?trigger_sso=1&return_after=https%3A%2F%2Fdezon.vn%2Ftu-van-dong-hanh%2F"} rel="nofollow" data-dz-acctpop-go="">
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
