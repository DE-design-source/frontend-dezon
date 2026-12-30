// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (3 lần) ở: /du-an-moi-thau/nha-pho-can-ho-dich-vu-ha-noi/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function ImageItemAnim({ link, anh }) {
  return (
    <div className="col-lg-3 col-6 image-item-anim">
      <figure className="mb-0 rounded-2 overflow-hidden position-relative hover-zoom" style={{ paddingBottom: "66.66%" }}>
        {" "}
        <a href={link} data-fancybox="bidding-gallery" className="d-block w-100 h-100 position-absolute top-0 start-0">
          {" "}
          <noscript />
          <img loading="lazy" decoding="async" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" data-src={anh} className="lazyload w-100 h-100 object-fit-cover transition-transform" alt="Gallery Image" />
          {" "}
        </a>
      </figure>
    </div>
  )
}
