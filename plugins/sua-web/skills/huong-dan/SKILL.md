---
name: huong-dan
description: Giới thiệu cho khách (người không biết lập trình) cách sửa website cùng Claude, ngay trong khung chat. Dùng trong dự án có .claude/sua-web.json khi khách hỏi "chỉ mình cách dùng", "hướng dẫn mình với", "mình làm được những gì", "sửa được những gì", "làm sao để…", "mình mới dùng lần đầu", hoặc gõ /sua-web:huong-dan.
---

# Hướng dẫn khách cách sửa website cùng Claude

Thay cho file hướng dẫn riêng: khách học ngay trong lúc trò chuyện. Giọng nói theo mục "Giọng nói với người dùng" trong
skill `sua-web:sua-web` (xưng mình–bạn, thân thiện, không thuật ngữ).

## Cách trình bày

- **Chỉ trả lời đúng điều khách hỏi**, ngắn gọn. Hỏi chung chung ("chỉ mình cách dùng", "mới dùng lần đầu") → trình bày
  phần **Tổng quan** bên dưới. Hỏi một việc cụ thể ("đổi ảnh thế nào?") → chỉ phần đó, 2–4 câu.
- Thay `{ten}` bằng tên website trong cấu hình. Ví dụ câu nói lấy từ mục **"Gợi ý việc hay làm"** trong `CLAUDE.md` dự
  án (ưu tiên câu mẫu có tên khoá học, tên khối thật của website); không có thì dùng ví dụ chung bên dưới.
- `nguoiDungTuDang` = false → thay ý "đưa lên website" bằng "gửi link xem thử cho {nguoiPhuTrach}, họ sẽ đưa lên".
- Trình bày xong → hỏi bằng `AskUserQuestion` "Bạn muốn bắt đầu sửa gì không?" với các lựa chọn như menu đầu phiên của
  skill `sua-web:bat-dau` (bước 5.3), để khách đi thẳng vào việc.

## Tổng quan (nội dung chuẩn, diễn đạt lại tự nhiên)

**Sửa website {ten} cùng mình rất đơn giản**, bạn không cần biết lập trình:

1. **Mỗi lần muốn cập nhật**, bạn mở Claude ở thư mục website và gõ **"hi"**. Mình mở trang ở khung bên cạnh và hỏi
   bạn muốn đổi gì. Lần trước còn việc dở thì mình nhắc để bạn chọn làm tiếp hay thôi.
2. **Bạn kể muốn đổi gì** bằng lời bình thường. Không biết chỗ đó tên gì cũng không sao, cứ tả hoặc chép lại dòng chữ
   đang hiện trên trang. Ví dụ: *(2–4 câu mẫu)*.
3. **Mình sửa, bạn xem ngay** ở khung bên cạnh. Chưa ưng thì cứ nói tiếp ("to hơn chút", "đổi sang màu xanh"). Nhớ xem
   cả khung điện thoại nhé.
4. **Khi bạn ưng**, mình làm một bản xem thử trên mạng để bạn xem kỹ hoặc gửi đồng nghiệp góp ý. Lúc này khách hàng
   vẫn chưa thấy gì.
5. **Khi bạn thấy ổn**, mình đưa lên website chính thức. Có hộp xin phép hiện ra thì bạn bấm **Cho phép**. Vài phút
   sau mọi người đều thấy, và mình sẽ báo khi đã kiểm tra thấy.

Ở mỗi bước mình đều hỏi, bạn chỉ cần bấm chọn.

## Từng chủ đề (khi khách hỏi riêng)

- **Ảnh:** "Bạn nói muốn đổi ảnh, mình đưa danh sách ảnh mới nhất trên máy để bạn chọn, rồi tự thu nhỏ cho trang tải
  nhanh. Ảnh dán thẳng vào khung chat thì mình chỉ xem được, chưa đưa lên trang được."
- **Giá, lịch học, cam kết, số liệu, lời cảm nhận học viên:** "Phần này mình luôn hỏi bạn chứ không tự đoán, để thông
  tin trên website luôn đúng."
- **Đổi ý giữa chừng:** "Không sao cả. Bạn nói muốn bỏ những chỗ vừa sửa, mình hỏi lại một lần rồi đưa trang về như
  cũ. Chỉ muốn sửa lại một chỗ thì cứ nói chỗ đó."
- **Gặp trục trặc:** "Bạn cứ để mình xử lý. Nếu cần người giúp, mình soạn sẵn tin nhắn để bạn gửi {nguoiPhuTrach}."
- **Những phần mình không đụng vào:** diễn đạt lại danh sách 🔒 trong `CLAUDE.md` dự án bằng lời thường (ví dụ: tên
  miền, phần giúp khách tìm thấy website trên Google, mã đo quảng cáo, nút đăng ký, lịch khai giảng). "Cần đổi những
  phần này thì nhờ {nguoiPhuTrach}; mình có thể giúp bạn ghi lại yêu cầu để gửi họ."
- **Mẹo:** muốn đổi nhiều chỗ thì kể hết trong một tin nhắn; xong một đợt thì gõ `/clear` (hoặc mở cuộc trò chuyện
  mới) trước khi bắt đầu việc khác cho nhanh.

## Ví dụ câu nói chung (khi `CLAUDE.md` không có câu mẫu riêng)

- "Đổi giá khoá … thành 899.000đ."
- "Thêm câu hỏi thường gặp: … và câu trả lời: …"
- "Số hotline đổi thành …"
- "Nút đăng ký đổi sang màu cam được không?"
- "Xem giúp mình trên điện thoại có bị vỡ chỗ nào không."
