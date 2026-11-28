# Thêm hoặc đổi ảnh

**Ảnh dán (paste) vào khung chat chỉ để xem, không lưu thành file được.** Khi người dùng muốn thêm/đổi ảnh, hoặc dán
ảnh vào chat để dùng trên trang → nhắc họ đưa file bằng một trong hai cách:

1. **Kéo file ảnh vào khung chat** (Claude nhận được đường dẫn file), hoặc
2. **Nói tên và vị trí file trên máy**, ví dụ "ảnh ở Downloads/banner-khoa-hoc.jpg".

Không rõ file ở đâu → `ls -t ~/Downloads | head` để liệt kê file mới nhất cho họ chọn. Không đoán, không tự tạo ảnh
thay thế.

## Xử lý ảnh (bắt buộc trước khi dùng)

```
node ${CLAUDE_PLUGIN_ROOT}/scripts/toi-uu-anh.mjs <đường dẫn ảnh> --loai <hero|noidung|logo|chia-se> --ten <ten-khong-dau>
```

Script không đụng file gốc: tự xoay đúng chiều, bỏ metadata (vị trí chụp…), thu nhỏ, nén dưới ngưỡng, lưu vào thư mục
ảnh của dự án và in dung lượng trước/sau (báo lại người dùng). Nếu dự án khai báo `fileKichThuocAnh`, script tự ghi
kích thước ảnh vào đó.

| `--loai` | Dùng cho | Kích thước | Dung lượng | Định dạng |
| --- | --- | --- | --- | --- |
| `hero` | Ảnh đầu trang, ảnh nền lớn | rộng ≤ 1600 px | < ~300 KB | WebP |
| `noidung` | Ảnh trong nội dung, thẻ | rộng ≤ 1000 px | < ~150 KB | WebP |
| `logo` | Logo, ảnh nền trong suốt | rộng ≤ 600 px | < ~60 KB | WebP hoặc PNG (bản nhẹ hơn) |
| `chia-se` | Ảnh hiện ra khi chia sẻ link Facebook/Zalo | đúng 1200×630 | < ~300 KB | JPG |

- Tên file: tiếng Việt không dấu, nói rõ công dụng (`anh-hero-hoc-vien`, `logo-doi-tac-abc`), không `img1`, `IMG_2034`.
- Dùng đúng đường dẫn script in ra. Script lỗi (ảnh hỏng, HEIC…) → báo người dùng, không bỏ qua bước nén.
- Ảnh chia sẻ link: nói với người dùng là "ảnh hiện ra khi chia sẻ link lên Facebook/Zalo", không dùng chữ "OG". Đổi
  đuôi file thì sửa luôn chỗ khai báo ảnh chia sẻ (theo `CLAUDE.md` dự án). Nhắc: Facebook/Zalo lưu ảnh cũ, cần vào
  Sharing Debugger của Facebook bấm "Scrape Again" sau khi đăng.
- Chèn vào trang: luôn có `alt`; ảnh không ở màn hình đầu thêm `loading="lazy"`; xem lại trên preview cả khung điện thoại.
