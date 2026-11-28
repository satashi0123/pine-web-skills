# Ghi chú thay đổi

Mỗi bản phát hành: tăng `version` trong `.claude-plugin/plugin.json` **và** thêm mục ở đầu file này. Dòng đầu mỗi mục
viết bằng lời thường cho khách (Claude dùng nó để báo "có gì mới" đầu phiên); chi tiết kỹ thuật để sau.

## 1.0.0

Có bộ hướng dẫn sửa website mới: Claude tự chuẩn bị máy, mở trang xem thử, và tự nén ảnh + ghi kích thước khi bạn thêm ảnh.

- Tách quy trình chung (cách nói chuyện, bản nháp, gửi bản đề xuất, đăng, ảnh, xử lý lỗi) khỏi từng repo website.
- Cấu hình riêng mỗi website ở `.claude/sua-web.json`; phần riêng (file nào sửa gì, vùng khóa) vẫn ở `CLAUDE.md` dự án.
- Hook đầu phiên nạp cấu hình + báo khi plugin lên phiên bản mới.
