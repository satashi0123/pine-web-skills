# Thêm hoặc đổi ảnh

**Ảnh dán (paste) vào khung chat chỉ để xem, không lưu thành file được.** Vì vậy đừng bắt khách tự tìm đường dẫn:
đưa sẵn danh sách cho họ bấm chọn.

## Chọn ảnh

1. Khách muốn thêm/đổi ảnh (hoặc vừa dán ảnh vào chat) mà chưa đưa file → chạy
   `node ${CLAUDE_PLUGIN_ROOT}/scripts/anh-moi-nhat.mjs 4` (ảnh mới nhất trong Tải về, Màn hình nền, Ảnh).
2. Hỏi bằng `AskUserQuestion`: "Bạn muốn dùng ảnh nào?", mỗi lựa chọn là một ảnh: nhãn = tên file, mô tả = dung lượng +
   thời gian + thư mục. Ô "Khác" có sẵn để họ nói vị trí file hoặc **kéo file vào khung chat**. Khách vừa dán ảnh → nói
   1 câu: "Ảnh bạn dán vào đây mình chỉ xem được thôi, chưa đưa lên trang được. Bạn chọn giúp mình file ảnh trên máy nhé."
3. Không có công cụ hỏi lựa chọn → liệt kê đánh số, mời trả lời bằng số. Không thấy ảnh nào → mời kéo file vào khung chat.
4. Không đoán, không tự tạo ảnh thay thế. Chưa rõ ảnh dùng ở chỗ nào trên trang → hỏi thêm một câu.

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
