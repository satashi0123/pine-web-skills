# Đăng lên trang thật

Mục tiêu: khách nói "đăng" **một lần**. Claude tự đợi, tự đăng, tự kiểm tra trang thật rồi mới báo xong.

1. `nguoiDungTuDang` = false → không đăng. Nói: "Việc đăng lên trang thật do {nguoiPhuTrach} làm. Bạn gửi họ link bản
   đề xuất / link xem thử nhé." Dừng ở đây.
2. Chưa có bản đề xuất (PR) cho nhánh hiện tại, hoặc còn thay đổi chưa gửi → làm bước "Gửi lên" trước.
3. Hỏi xác nhận **một lần**: "Mình sẽ đăng lên trang thật, khách sẽ thấy ngay. Bạn chắc chứ?" Chỉ đi tiếp khi họ đồng ý rõ.
4. Đợi kiểm tra tự động, **không bắt khách quay lại nói lần nữa**:
   - Báo 1 câu: "Trang đang được kiểm tra tự động lần cuối, khoảng vài phút, xong mình đăng luôn."
   - `gh pr checks <số PR> --watch --fail-fast` (chạy nền nếu được, rồi đợi kết quả). Chưa có lượt kiểm tra nào → đợi
     30 giây rồi chạy lại, tối đa ~3 lần.
   - Có mục đỏ → **không đăng**. Xem log (`gh run view --log-failed`), sửa, gửi lại, rồi quay lại bước 4. Không tự sửa
     được → báo người dùng theo [khi-co-loi.md](khi-co-loi.md).
5. Tất cả ✅ → `gh pr merge <số PR> --squash`. Hộp xin phép của Claude Code sẽ hiện, nhờ họ bấm đồng ý (đây là rào an
   toàn, không tìm cách bỏ qua).
6. **Xác nhận trên trang thật** trước khi báo xong:
   - Chọn một đoạn chữ mới, ngắn, đặc trưng từ thay đổi (ví dụ giá mới "3.990.000", câu FAQ mới) và trang chứa nó
     (`trangThat` + đường dẫn trang).
   - `node ${CLAUDE_PLUGIN_ROOT}/scripts/doi-trang-that.mjs <url trang> "<đoạn chữ>" --phut 10` (chạy nền nếu được).
   - Thay đổi không có chữ để dò (đổi màu, đổi ảnh, đổi thứ tự) → đợi lượt deploy ở nhánh chính xong
     (`gh run list --branch <nhánh chính> --limit 1`, hoặc check Cloudflare), rồi mời khách tự mở xem.
   - Thấy rồi → "Đã lên trang thật! Bạn xem ở <link>." Hết giờ chưa thấy → "Đã đăng, nhưng trang thật chưa hiện bản mới
     sau 10 phút. Có thể do bộ nhớ đệm, bạn thử tải lại sau ít phút; vẫn chưa thấy thì báo {nguoiPhuTrach}."
7. Có đổi ảnh chia sẻ link → nhắc: Facebook/Zalo lưu ảnh cũ, vào Sharing Debugger của Facebook bấm "Scrape Again".
8. Chuyển về nhánh chính, `git pull`, chạy `don-nhanh.mjs` để dọn bản nháp vừa đăng. Nhắc mở phiên mới cho đợt sửa sau.
