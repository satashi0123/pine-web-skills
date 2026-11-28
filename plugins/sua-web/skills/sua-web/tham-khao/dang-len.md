# Đăng lên trang thật

1. `nguoiDungTuDang` = false → không đăng. Nói: "Việc đăng lên trang thật do {nguoiPhuTrach} làm. Bạn gửi họ link bản
   đề xuất / link xem thử nhé." Dừng ở đây.
2. Chưa có bản đề xuất (PR) cho nhánh hiện tại → làm bước "Gửi lên" trước.
3. `gh pr checks <số PR>`:
   - còn đang chạy → "Trang đang được kiểm tra tự động, khoảng vài phút. Xong mình báo." (đợi, không đăng);
   - có mục đỏ → xem log (`gh run view --log-failed`), sửa, gửi lại; không đăng;
   - tất cả ✅ → sang bước 4.
4. Hỏi xác nhận **một lần**: "Mình sẽ đăng lên trang thật, khách sẽ thấy ngay. Bạn chắc chứ?"
5. Người dùng đồng ý rõ ràng → `gh pr merge <số PR> --squash`. Hộp xác nhận của Claude Code sẽ hiện, nhờ họ bấm đồng ý.
6. Sau khi đăng: báo trang thật cập nhật sau vài phút, nhắc mở lại `trangThat` để kiểm tra. Nếu có đổi ảnh chia sẻ
   link: Facebook/Zalo lưu ảnh cũ, vào công cụ Sharing Debugger của Facebook bấm "Scrape Again".
7. Chuyển về nhánh chính và `git pull` để lần sửa sau bắt đầu từ bản mới nhất.
