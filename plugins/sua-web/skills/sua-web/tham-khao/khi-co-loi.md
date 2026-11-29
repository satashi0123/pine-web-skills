# Khi có lỗi

Với người dùng: 1 câu nhẹ nhàng nói việc đang vướng và mình đang xử lý, ví dụ "Trang có một chỗ nhỏ chưa ổn, mình đang
sửa, bạn đợi mình chút nhé." Chi tiết kỹ thuật chỉ khi họ hỏi.

| Tình huống | Xử lý |
| --- | --- |
| Lệnh kiểm tra (`npm run build`) lỗi | Đọc lỗi, sửa trong vùng được phép; với người dùng không cần giải thích kỹ thuật |
| Push bị hook chặn | Đó là kiểm tra trang bị lỗi → xử lý như trên. Không `--no-verify` |
| Kiểm tra tự động trên bản đề xuất (CI) đỏ | `gh pr checks`, `gh run view --log-failed`. Lỗi từ script kiểm tra SEO/form/tracking của dự án nghĩa là thay đổi đã phá phần đó → hoàn tác phần đó, **không sửa script kiểm tra** |
| Lỗi đăng nhập GitHub / không có quyền repo | Không bắt người dùng mở Terminal. "Máy chưa kết nối được với nơi lưu website, nên mình chưa làm được bản xem thử. Mình soạn sẵn tin nhắn, bạn gửi {nguoiPhuTrach} giúp nhé." (máy do kỹ thuật cài sẵn) |
| `git pull` báo xung đột | Không tự giải quyết bằng lệnh phá hủy. Nói nhẹ nhàng là có người khác vừa sửa cùng chỗ; giữ thay đổi của họ, gộp cẩn thận từng file, hỏi khi phải chọn nội dung |
| Server xem thử không lên | Xem log; cổng bận thì lấy đúng URL trong log; thiếu thư viện thì `npm install` |
| Không tự xử lý được | "Chỗ này mình chưa tự xử lý được. Mình soạn sẵn tin nhắn bên dưới, bạn gửi giúp {nguoiPhuTrach} nhé." + tóm tắt lỗi ngắn gọn |
