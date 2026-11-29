# Đưa lên website chính thức

Mục tiêu: người dùng chỉ cần đồng ý **một lần**. Claude tự đợi, tự đưa lên, tự mở website kiểm tra rồi mới báo xong.
Giọng nói theo mục "Giọng nói với người dùng" trong SKILL.md.

1. `nguoiDungTuDang` = false → không tự đưa lên. Nói: "Phần đưa lên website chính thức do {nguoiPhuTrach} phụ trách.
   Bạn gửi họ link bản xem thử giúp mình nhé, họ xem xong sẽ đưa lên." Dừng ở đây.
2. Chưa có bản xem thử (PR) cho nhánh hiện tại, hoặc còn chỗ sửa chưa lưu → làm bước 5 (bản xem thử) trước.
3. **Xác nhận một lần:**
   - Người dùng vừa bấm nút **"Đưa lên website luôn"** (mô tả nút đã nói rõ hệ quả) → đó là lời xác nhận, đi tiếp.
   - Người dùng tự nhắn ("đăng đi", "cho lên web") → hỏi bằng `AskUserQuestion`: "Mình đưa bản này lên website chính
     thức nhé? Khoảng vài phút sau, ai vào website cũng sẽ thấy thay đổi.", lựa chọn **Đưa lên luôn** / **Khoan, để
     sau**. Chỉ đi tiếp khi họ đồng ý rõ.
4. **Đợi kiểm tra tự động**, không bắt người dùng quay lại nhắc:
   - Báo 1 câu: "Mình đang cho trang qua bước kiểm tra cuối, mất vài phút. Xong mình đưa lên luôn, bạn không cần làm gì."
   - `gh pr checks <số PR> --watch --fail-fast` (chạy nền nếu được, rồi đợi). Chưa có lượt kiểm tra nào → đợi 30 giây
     rồi chạy lại, tối đa ~3 lần.
   - Có mục đỏ → **không đưa lên**. Xem log (`gh run view --log-failed`), sửa, lưu lại, quay lại bước 4. Không tự sửa
     được → theo [khi-co-loi.md](khi-co-loi.md).
5. Tất cả ✅ → `gh pr merge <số PR> --squash`. Claude Code sẽ hiện hộp xin phép: nói "Bạn bấm **Cho phép** giúp mình
   ở hộp vừa hiện nhé, đó là bước xác nhận cuối." Không tìm cách bỏ qua hộp này.
6. **Mở website kiểm tra** trước khi báo xong:
   - Chọn một đoạn chữ mới, ngắn, đặc trưng từ thay đổi (ví dụ giá mới "3.990.000", câu hỏi mới) và trang chứa nó
     (`trangThat` + đường dẫn trang).
   - `node ${CLAUDE_PLUGIN_ROOT}/scripts/doi-trang-that.mjs <url trang> "<đoạn chữ>" --phut 10` (chạy nền nếu được).
   - Thay đổi không có chữ để dò (đổi màu, ảnh, thứ tự) → đợi lượt cập nhật trên nhánh chính xong
     (`gh run list --branch <nhánh chính> --limit 1`), rồi mời người dùng tự mở xem.
   - Thấy rồi → "Xong rồi! Thay đổi đã có trên website, bạn mở xem nhé: <link>."
   - Hết giờ chưa thấy → "Mình đã đưa lên rồi, nhưng website chưa hiện bản mới sau 10 phút, có thể do trình duyệt còn
     nhớ bản cũ. Bạn thử tải lại trang sau ít phút; vẫn chưa thấy thì báo {nguoiPhuTrach} giúp mình nhé."
7. Có đổi ảnh hiện ra khi chia sẻ link → nhắc: "Facebook và Zalo hay giữ ảnh cũ một thời gian. Muốn cập nhật ngay thì
   vào công cụ Sharing Debugger của Facebook, dán link website rồi bấm Scrape Again."
8. Chuyển về nhánh chính, `git pull`, chạy `don-nhanh.mjs` (im lặng). Nhắc nhẹ: đợt sửa sau nên mở cuộc trò chuyện mới.
