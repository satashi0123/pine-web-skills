# Hướng dẫn cho Claude: website {ten}

Người dùng thường là **chủ trang / nhân viên marketing, không phải lập trình viên**. Quy trình chung (cách nói chuyện,
xem thử, lưu, gửi bản đề xuất, đăng, ảnh, xử lý lỗi) nằm trong plugin **sua-web** (skill `sua-web:bat-dau` và
`sua-web:sua-web`), cấu hình ở `.claude/sua-web.json`. File này chỉ ghi **phần riêng của website này**; khi khác plugin
thì theo file này.

Plugin chưa cài (không thấy skill `sua-web:*`) → nhắc người dùng gõ `/plugin` cài **sua-web** rồi mở lại Claude Code;
trong lúc đó vẫn tuân thủ vùng khóa bên dưới và không commit/push/đăng gì.

## Giới thiệu website

<!-- Domain, công nghệ, nhánh main = trang thật, các trang chính… -->

## ✏️ Được sửa thoải mái

| Muốn đổi | Sửa ở |
| --- | --- |
| … | … |

<!-- Quy ước riêng: component dùng lại, cách thêm khối mới, nút đăng ký… -->

## 🔒 Không được sửa

<!-- Danh sách đường dẫn khóa + lý do (SEO, tracking, domain…). -->

## Quy tắc nội dung riêng

<!-- Ví dụ: chỗ khai báo giá, ảnh chia sẻ link (file + biến), video chưa chuyển… -->

## Nhắc phần còn thiếu

| Kiểm tra | Nếu thiếu, nói với người dùng |
| --- | --- |
| … | … |

## Gợi ý việc hay làm

<!-- Gợi ý: tối đa 6 ý ngắn, dùng làm nút bấm ở lời chào đầu phiên. -->

Câu mẫu (skill sua-web:huong-dan dùng khi khách hỏi cách dùng):

<!-- 4–8 câu khách hay nói, có tên khoá học / khối thật của website, ví dụ "Đổi học phí khoá … thành …". -->
