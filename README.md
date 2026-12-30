# dezon-frontend

Front end của dezon.vn (ảnh chụp ngày 29/12/2026), 80 trang, chia làm 2 folder:

| Folder | Nội dung |
|---|---|
| [`html/`](html/) | Bản clone tĩnh: HTML, CSS, JS, ảnh, font gốc (~810 MB). Mở được với bất kỳ web server tĩnh nào. |
| [`frontend/`](frontend/) | Cùng 80 trang viết lại bằng React 19 + React Router 7 + Vite, cấu trúc thư mục theo dezon-pro. Dùng chung ảnh/CSS/JS trong `html/`, không chép lại. |

## Chạy bản HTML

```powershell
powershell -ExecutionPolicy Bypass -File html\tools\serve.ps1 -Root html -Port 8080
```

Mở http://localhost:8080/. Chi tiết trong [html/README.md](html/README.md).

## Chạy bản React

Cần Node.js 20 trở lên.

```powershell
cd frontend
npm install
npm run dev
```

Mở http://localhost:5173/. Build bản production bằng `npm run build`, kết quả nằm ở `frontend/dist/` (đã kèm ảnh/CSS/JS). Xem thử bằng `npm run preview`.

### Cấu trúc `frontend/src/` (giống dezon-pro)

```
src/
├── App.jsx, main.jsx            # route của 80 trang (mỗi trang một gói JS, tải khi mở)
├── assets/styles/global.css
├── components/
│   ├── layout/                  # Header, MobileMenu, Footer, BusinessTopbar, BusinessFooter, PageShell
│   └── ui/                      # phần tử lặp dùng chung nhiều trang (thẻ dự án, thẻ bài viết, slide...)
├── data/                        # <trang>Data.js: <head>, script của theme, dữ liệu các danh sách; navigation.js: menu
├── hooks/                       # useNav (mục menu đang mở theo URL), usePageSetup
├── services/                    # headService (gắn CSS/meta), scriptLoader (chạy script theme), rawAttrs
└── pages/<Trang>/               # 1 thư mục / 1 loại trang: <Trang>.jsx (+ components/ cho phần tử lặp riêng)
```

- **Nội dung mọi trang là JSX**, không chèn HTML thô. Danh sách lặp lại (thẻ dự án, studio, bài viết, menu...) được tách thành component nhận props và mảng dữ liệu trong `data/`.
- **Trang cùng loại chung một thư mục**, ví dụ `pages/DuAnChiTiet/` có `AppellationHealdsburgResort.jsx` và `ScadLuxeSavannah.jsx`, `pages/Business/` có 7 trang Business.
- **Header, menu mobile, footer** là component dùng chung cho mọi trang; menu đọc từ `data/navigation.js`, mục đang mở tính theo URL (`hooks/useNav.js`).
- **CSS và JS của theme** (jQuery, Bootstrap, Slick, lazysizes...) vẫn là file gốc trong `html/`: `PageShell` gắn CSS của trang, đợi CSS tải xong mới hiện trang, rồi chạy script theme sau khi React dựng xong, nên slider, menu, ảnh lazy hoạt động như bản gốc.
- Link giữa các trang là link thường (tải lại trang), vì script của theme chỉ khởi tạo một lần mỗi trang.
- Link tới trang chưa clone sẽ hiện trang "Chưa có trong bản clone" (`pages/KhongTimThay`), kèm link sang dezon.vn.

### Mã sinh tự động

Phần lớn `src/` được sinh từ `html/` bằng `npm run convert` (`scripts/convert-site.mjs`). Danh sách file sinh ra nằm trong
`src/GENERATED.md`; chạy lại lệnh sẽ **ghi đè** các file đó. Muốn sửa giao diện: sửa thẳng file trong `src/` và đừng chạy lại convert.
Các file viết tay (không bị ghi đè): `main.jsx`, `components/layout/PageShell.jsx`, `BusinessTopbar.jsx`, `BusinessFooter.jsx`,
`hooks/`, `services/`, `pages/KhongTimThay/`, `assets/`.

Khi dev, `http://localhost:5173/__orig/<đường dẫn>` mở trang HTML gốc tương ứng để so sánh.

Kiểm tra tự động cả 80 trang (mở DevTools console ở http://localhost:5173 khi đang `npm run dev`):

```js
const cmp = await import('/scripts/compare-pages.js')
await cmp.start({ mode: 'static', reset: true }) // so DOM trước khi script theme chạy: khớp nguyên văn từng thuộc tính
cmp.report('static')                              // { done, ok, notOk: [...] }
await cmp.start({ mode: 'live', reset: true })    // so sau khi script theme chạy (slider, lazyload...), có nhiễu thời điểm
```

## Giới hạn chung

- Chỉ là front end. Tìm kiếm, yêu thích, đăng nhập, form, chat Ask Dezon và đếm lượt xem vẫn gọi về backend dezon.vn thật. Các chức năng này không chạy khi xem từ localhost (bị chặn CORS).
- Nội dung là ảnh chụp tại thời điểm clone, không tự cập nhật.
- Google Analytics đã được tắt.
