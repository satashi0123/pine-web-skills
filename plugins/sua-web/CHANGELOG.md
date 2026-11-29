# Ghi chú thay đổi

Mỗi bản phát hành: tăng `version` trong `.claude-plugin/plugin.json` **và** thêm mục ở đầu file này. Dòng đầu mỗi mục
viết bằng lời thường cho khách (Claude dùng nó để báo "có gì mới" đầu phiên); chi tiết kỹ thuật để sau.

## 1.3.0

Muốn biết cách dùng, bạn cứ hỏi mình ngay trong khung chat, ví dụ "chỉ mình cách dùng" hay "mình sửa được những gì".

- Skill mới `huong-dan`: thay cho file HUONG-DAN.md riêng của từng website; câu mẫu riêng lấy từ "Gợi ý việc hay làm" trong CLAUDE.md dự án.
- bat-dau: phần giới thiệu người mới dùng chung nội dung với `huong-dan`.
- Bỏ `mau/HUONG-DAN.md`; `khoi-tao` không tạo file hướng dẫn nữa.

## 1.2.1

Mỗi lần muốn cập nhật website, bạn chỉ cần mở Claude và gõ "hi", mình sẽ hướng dẫn từng bước.

- "hi" là câu bắt đầu được dặn trong hướng dẫn; bat-dau kích hoạt với "hi" hoặc bất kỳ tin nhắn đầu tiên nào.
- Tin nhắn đầu đã nói rõ muốn đổi gì → chuẩn bị máy rồi làm luôn, không hỏi menu.

## 1.2.0

Mình nói chuyện với bạn thân thiện hơn: bạn không cần nhớ câu lệnh nào, đến mỗi bước mình sẽ hỏi và bạn chỉ việc bấm chọn.

- Mục "Giọng nói với người dùng" trong skill sua-web: xưng mình–bạn, câu đầy đủ, không bảo khách nói đúng câu nào; bảng câu nên tránh → nên nói.
- Từ ngữ mới: "bản xem thử" (thay bản đề xuất), "đưa lên website chính thức" (thay đăng lên trang thật).
- Sau mỗi lần sửa và sau khi có bản xem thử, Claude hỏi bằng nút bấm; nút "Đưa lên website luôn" là lời xác nhận, không hỏi lại.
- Lời chào và lời giới thiệu cho người mới viết lại theo giọng mới.

## 1.1.1

Nếu máy thiếu công cụ, Claude soạn sẵn tin nhắn để bạn gửi bên kỹ thuật, bạn không phải tự cài gì.

- bat-dau: máy khách do kỹ thuật cài sẵn; thiếu công cụ → báo + soạn tin cho người phụ trách thay vì hướng dẫn khách cài.
- Mẫu HUONG-DAN: bỏ phần cài máy, chỉ còn cách sửa web.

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
