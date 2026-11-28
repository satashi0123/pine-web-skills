# Hướng dẫn sửa website {ten} bằng Claude

Bạn không cần biết lập trình. Chỉ cần **nói với Claude muốn đổi gì**, như nhắn tin cho một đồng nghiệp.

## Lần đầu trên máy mới (làm một lần, khoảng 15 phút)

1. **Cài Node.js:** vào [nodejs.org](https://nodejs.org), tải bản **LTS**, mở file vừa tải, bấm Tiếp tục cho tới hết.
2. **Cài GitHub Desktop:** vào [desktop.github.com](https://desktop.github.com), tải về, cài, rồi đăng nhập tài khoản
   GitHub đã được bên kỹ thuật mời vào website.
3. **Lấy website về máy:** trong GitHub Desktop chọn **File → Clone repository**, chọn website {ten}, bấm
   **Clone**. Nhớ thư mục nó lưu (mặc định trong Documents/GitHub).
4. **Cài app Claude:** vào [claude.ai/download](https://claude.ai/download), tải về, cài, đăng nhập tài khoản Claude.
5. **Mở website trong Claude:** trong app Claude chọn tab **Code**, chọn thư mục website vừa lấy về. App hỏi tin cậy
   thư mục thì bấm **Trust**; hỏi cài bộ hướng dẫn **sua-web** thì bấm đồng ý.
6. Gõ **"chào"**. Máy còn thiếu gì (Git, công cụ GitHub…), Claude sẽ nói và xin phép bạn trước khi cài.

## Mỗi lần sửa

1. Gõ `/bat-dau` (hoặc chỉ cần chào). Claude tự chuẩn bị máy, mở trang xem thử và gợi ý vài việc có thể làm.
2. Nói bạn muốn đổi gì. Trang xem thử tự cập nhật sau mỗi lần sửa.
3. Ưng rồi thì nói **"ổn rồi, gửi đi"**: Claude kiểm tra, gửi bản đề xuất kèm **link xem thử** (chưa phải trang thật).
4. Nói **"đăng lên đi"**: Claude hỏi lại một lần rồi đăng lên trang thật.

## Câu mẫu

- "Đổi giá khoá … thành 899.000đ."
- "Thêm câu hỏi thường gặp: … Trả lời: …"
- "Đổi số hotline thành …"
- "Đổi màu nút đăng ký sang màu cam."
- "Xem lại giúp mình trên điện thoại có bị vỡ không."

Giá, lịch học, cam kết, số liệu, lời chứng thực: Claude sẽ hỏi bạn, không tự bịa.

## Ảnh

Ảnh dán vào khung chat chỉ để xem. Hãy **kéo file ảnh vào khung chat**, hoặc nói vị trí file, ví dụ
"ảnh ở Downloads/banner.jpg". Claude tự thu nhỏ và nén ảnh cho nhẹ.

## Làm sai thì sao?

- Chưa gửi mà muốn bỏ: nói "bỏ hết, làm lại". Claude hỏi lại một lần rồi khôi phục.
- Claude báo vướng lỗi: cứ để Claude xử lý; không được thì Claude sẽ nói bạn cần liên hệ ai.

## Mẹo tiết kiệm

- Gom nhiều thay đổi vào một tin nhắn.
- Xong một đợt thì gõ `/clear` rồi bắt đầu việc mới.
