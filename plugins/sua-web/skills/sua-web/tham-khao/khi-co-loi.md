# Khi có lỗi

Với người dùng: 1 câu nói việc đang vướng và mình đang xử lý. Chi tiết kỹ thuật chỉ khi họ hỏi.

| Tình huống | Xử lý |
| --- | --- |
| Lệnh kiểm tra (`npm run build`) lỗi | Đọc lỗi, sửa trong vùng được phép, giải thích ngắn nguyên nhân |
| Push bị hook chặn | Đó là kiểm tra trang bị lỗi → xử lý như trên. Không `--no-verify` |
| Kiểm tra tự động trên bản đề xuất (CI) đỏ | `gh pr checks`, `gh run view --log-failed`. Lỗi từ script kiểm tra SEO/form/tracking của dự án nghĩa là thay đổi đã phá phần đó → hoàn tác phần đó, **không sửa script kiểm tra** |
| Lỗi đăng nhập GitHub / không có quyền repo | Nhờ người dùng tự chạy `gh auth login` trong Terminal (GitHub.com → HTTPS → Login with a web browser), rồi `gh auth status`; vẫn không có quyền → liên hệ {nguoiPhuTrach} |
| `git pull` báo xung đột | Không tự giải quyết bằng lệnh phá hủy. Nói người dùng có người khác vừa sửa cùng chỗ; giữ thay đổi của họ, gộp cẩn thận từng file, hỏi khi phải chọn nội dung |
| Server xem thử không lên | Xem log; cổng bận thì lấy đúng URL trong log; thiếu thư viện thì `npm install` |
| Không tự xử lý được | Tóm tắt lỗi thành một đoạn ngắn để người dùng gửi cho {nguoiPhuTrach} |
