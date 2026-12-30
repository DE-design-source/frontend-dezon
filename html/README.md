# Bản clone front end dezon.vn

Bản sao tĩnh của dezon.vn, tải ngày 29/12/2026.

- `html/` (folder này): website đã clone, gồm 80 trang, khoảng 2.590 tài nguyên (CSS, JS, ảnh, font), khoảng 840 MB
- `tools/extra-pages.txt`: 34 trang mẫu bổ sung, để mọi loại trang trong sitemap có ít nhất 1 mẫu
- `_pages.txt`: danh sách các trang đã clone
- `tools/clone.ps1`: script clone, chạy lại để cập nhật hoặc lấy thêm trang
- `tools/serve.ps1`: server local để xem bản clone

## Xem bản clone

```powershell
powershell -ExecutionPolicy Bypass -File html\tools\serve.ps1 -Root html -Port 8080
```

Chạy từ thư mục gốc của repo, sau đó mở http://localhost:8080/

Cần chạy qua server, không mở trực tiếp file `index.html`, vì các link dạng `/wp-content/...` tính từ gốc site.

## Những trang đã clone

- Trang chủ và tất cả trang cấp 1: Dự án, Studio, Suppliers, Thương hiệu, Nhà thầu, Creators, Mẫu thiết kế, Podcast, Giới thiệu, Tin tức, Cập nhật, các trang điều khoản và chính sách...
- Toàn bộ các trang `/business/*`
- Mỗi loại trang chi tiết lấy 2 mẫu (dự án, studio, podcast, mẫu thiết kế, khu vực, tp, phòng, nhà thầu)
- Mỗi loại trang còn lại trong sitemap lấy 1 mẫu: bài viết, tag, kiến trúc sư, creator, content creator, advisory board, sự kiện, dự án mời thầu (và địa điểm/hạng mục/trạng thái thầu), nhà thầu, nhà cung cấp, công ty thiết kế thi công, quốc gia, vật liệu, màu sắc, phong cách, studio theo chuyên môn/địa điểm/loại, tác giả, `/expert/`, `/saint-gobain/`, `/feed-du-an/`

Không clone các trang lọc có tham số `?` như `/phong/...?tl=can-ho` và `/?dz_mau_loai=...`, vì chúng dùng chung giao diện với trang gốc.

Link tới trang chưa clone vẫn trỏ về dezon.vn thật.

Lấy thêm trang (danh sách trong file, mỗi dòng 1 đường dẫn):

```powershell
powershell -ExecutionPolicy Bypass -File html\tools\clone.ps1 -Out html -ExtraFile html\tools\extra-pages.txt -PerGroup 2
```

File đã tải sẽ được bỏ qua, chỉ tải phần còn thiếu.

## Giới hạn

- Đây là front end tĩnh. Các chức năng cần backend WordPress vẫn gọi về dezon.vn thật (`admin-ajax.php`, `wp-json/...`), gồm tìm kiếm, ảnh yêu thích, đăng nhập, form đăng ký và đếm lượt xem. Khi không có mạng hoặc bị chặn CORS, các chức năng này sẽ không chạy.
- Google Analytics/GTM đã bị tắt trong bản clone (`type="text/plain"`) để không lẫn traffic localhost vào số liệu thật.
