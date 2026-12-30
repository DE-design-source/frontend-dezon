// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (18 lần) ở: /phong/phong-khach/, /tp/cai-tao/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function RsfTab({ className, target, rsfTab, rsfCnt }) {
  return (
    <button type="button" className={className} data-target={target}>
      {rsfTab}
      <span className="rsf-cnt">{rsfCnt}</span>
    </button>
  )
}
