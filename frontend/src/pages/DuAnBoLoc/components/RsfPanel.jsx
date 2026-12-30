// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (18 lần) ở: /phong/phong-khach/, /tp/cai-tao/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function RsfPanel({ className, id, rsfProds, link, rsfMore }) {
  return (
    <div className={className} id={id}>
      <div className="rsf-grid">
        {" "}
        {rsfProds.map((m, i) => [i > 0 && ' ', (
          <a key={i} className="rsf-prod" href={m.link} target="_blank" rel="noopener">
            <figure>
              <noscript />
              <img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20210%20140%22%3E%3C/svg%3E" className="lazyload" data-src={m.anh} alt={m.alt} loading="lazy" />
            </figure>
            <div className="rsf-name">{m.rsfName}</div>
            {" "}
          </a>
        )])}
      </div>
      <div className="rsf-more">
        <a href={link} target="_blank" rel="noopener">{rsfMore}</a>
      </div>
    </div>
  )
}
