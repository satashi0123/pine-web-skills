# Ghi chú thay đổi

Mỗi bản phát hành: tăng `version` trong `.claude-plugin/plugin.json` **và** thêm mục ở đầu file này. Dòng đầu mỗi mục
viết bằng lời thường cho khách (Claude dùng nó để báo "có gì mới" đầu phiên); chi tiết kỹ thuật để sau.

## 1.2.0

Máy mới cài đặt chỉ bằng một cú bấm đúp, xong có sẵn biểu tượng "Sửa website" trên màn hình.

- Bộ cài `cai-dat/cai-dat-mac.sh` (không cần admin) và `cai-dat/cai-dat-windows.ps1` (winget): Git, Node, GitHub CLI,
  đăng nhập GitHub qua trình duyệt, lấy website về, npm install, Claude Code, plugin, lối tắt `claude --desktop`.
- `scripts/tao-file-cai-dat.mjs`: tạo file vỏ `.command` / `.cmd` + hướng dẫn + `.zip` cho từng khách.

## 1.1.0

Bắt đầu dễ hơn: Claude cho bạn bấm chọn việc muốn làm, tự nhắc việc còn dở; đổi ảnh thì chọn từ danh sách; nói "đăng" một lần là Claude tự đợi, tự đăng và kiểm tra trang thật giúp bạn.

- bat-dau: menu bấm chọn (AskUserQuestion), hỏi việc dở trước (làm tiếp / gửi / đăng / bỏ).
- Hook đầu phiên liệt kê bản nháp chưa gửi, bản đề xuất chưa đăng; im lặng ở dự án không có .claude/sua-web.json.
- Script anh-moi-nhat.mjs: ảnh mới nhất trong Tải về / Màn hình nền / Ảnh để chọn.
- Đăng: `gh pr checks --watch` rồi merge (hộp xin phép giữ nguyên), script doi-trang-that.mjs xác nhận trang thật đã đổi.
- Gửi: chỉ đưa link xem thử khi đã mở được.

## 1.0.0

Có bộ hướng dẫn sửa website mới: Claude tự chuẩn bị máy, mở trang xem thử, và tự nén ảnh + ghi kích thước khi bạn thêm ảnh.

- Tách quy trình chung (cách nói chuyện, bản nháp, gửi bản đề xuất, đăng, ảnh, xử lý lỗi) khỏi từng repo website.
- Cấu hình riêng mỗi website ở `.claude/sua-web.json`; phần riêng (file nào sửa gì, vùng khóa) vẫn ở `CLAUDE.md` dự án.
- Hook đầu phiên nạp cấu hình + báo khi plugin lên phiên bản mới.
