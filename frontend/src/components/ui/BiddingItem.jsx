// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (24 lần) ở: /du-an-moi-thau/, /moi-thau/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function BiddingItem({ link, clBlack, rowInfor, rowInfor2, rowInfor3, rowInfor4, clBlack2, clBlack3 }) {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="bidding-item ">
        {" "}
        <a href={link}>
          <h5 className="mb-0 fs-16 fw-500 cl-black mb-2">{clBlack}</h5>
          <div className="infor">
            <div className="row row-infor">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-gray-4">Ngày phát hành</p>
              </div>
              <div className="col-6">
                <p className="text-end mb-0 fs-11 fw-500 cl-gray-4">
                  {rowInfor}
                  <span>{rowInfor2}</span>
                </p>
              </div>
            </div>
            <div className="row row-infor">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-gray-4">Ngày bắt đầu</p>
              </div>
              <div className="col-6">
                <p className="text-end mb-0 fs-11 fw-500 cl-gray-4">{rowInfor3}</p>
              </div>
            </div>
            <div className="row row-infor">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-gray-4">Ngày kết thúc</p>
              </div>
              <div className="col-6">
                <p className="text-end mb-0 fs-11 fw-500 cl-gray-4">{rowInfor4}</p>
              </div>
            </div>
            <div className="row row-infor">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-gray-4">Tên dự án</p>
              </div>
              <div className="col-6">
                <p className="text-end mb-0 fs-11 fw-500 cl-black">{clBlack2}</p>
              </div>
            </div>
          </div>
          <div className="category">
            <div className="row">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-black">Hạng mục</p>
              </div>
              <div className="col-6">
                <p className="text-end mb-0 fs-11 fw-500 cl-black">{clBlack3}</p>
              </div>
            </div>
          </div>
          <div className="status">
            <div className="row">
              <div className="col-6">
                <p className="mb-0 fs-11 fw-500 cl-black">Trạng thái</p>
              </div>
              <div className="col-6">
                <div className="status-sign">
                  <p className="mb-0">Đang mời thầu</p>
                </div>
              </div>
            </div>
          </div>
          {" "}
        </a>
      </div>
    </div>
  )
}
