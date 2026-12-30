// FILE SINH TỰ ĐỘNG bởi scripts/convert-site.mjs (npm run convert ghi đè).
// Một phần tử lặp lại (34 lần) ở: /studio-expertise/cai-tao-noi-that/, /studio-location/bac-lieu/.
// Dữ liệu từng phần tử nằm trong data/<trang>Data.js, phần giống nhau giữ trong khuôn dưới đây.
export default function MucLi14({ className, link, text, text2 }) {
  return (
    <li className={className}>
      <a href={link}>
        {text}
        <span style={{ opacity: ".45", fontWeight: "400", fontSize: ".85em" }}>{text2}</span>
      </a>
    </li>
  )
}
