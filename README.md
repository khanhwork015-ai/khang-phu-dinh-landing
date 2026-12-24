# Landing page Khang Phú Dinh

- `npm run dev`: chạy thử tại http://localhost:3410
- `npm run build`: xuất trang tĩnh ra thư mục `out/`, tải lên hosting nào cũng được

## Sửa nội dung
Tên phòng, ảnh, dịch vụ, các bước, công trình, số điện thoại, địa chỉ: `src/app/data.ts`.
Tiêu đề mở đầu và câu hiện trên nền trời tối: `src/app/Stage.tsx`. Màu sắc: đầu file `src/app/globals.css`.

## Ảnh
`python -I tools/build_images.py "<thư mục KPD Projects>" public/img` tạo lại toàn bộ ảnh web, gồm lớp nhà đã tách nền trời. Chạy tiếp
`python -I tools/build_scenes.py "<thư mục KPD Projects>" public/img` để tạo cảnh lên đèn, 4 bước từ nét vẽ đến lên đèn và ảnh công trình.

Ảnh công trình lấy từ fanpage nằm ở `tools/anh-fanpage/`. Có ảnh gốc lớn hơn thì chép đè cùng tên rồi chạy lại lệnh trên.

## Form tư vấn
Trang chưa có máy chủ nhận form. Form soạn sẵn tin nhắn để khách gửi qua SMS hoặc Zalo (`src/app/Contact.tsx`).

## Font
Cả trang dùng một font: Sansita Swashed, đủ dấu tiếng Việt. Đổi trong `src/app/layout.tsx`.

## Phần "Bật đèn"
Ảnh `public/img/den-*` do `tools/build_lights.py` tạo từ phối cảnh gốc. Vị trí bóng đèn khai báo ở `scenes` trong `src/app/data.ts`, phải khớp với script.

## Đăng lên mạng
Mỗi lần đẩy lên nhánh `main`, GitHub Actions tự build và đăng lên GitHub Pages (`.github/workflows/deploy.yml`).
