---
name: bat-dau
description: Bắt đầu phiên sửa website - chuẩn bị máy, mở trang xem thử, nhắc phần còn thiếu, chào và gợi ý việc có thể làm. Dùng ở tin nhắn đầu tiên của phiên trong dự án có .claude/sua-web.json (kể cả "hi", "chào"), hoặc khi người dùng gõ /sua-web:bat-dau, hỏi "bắt đầu thế nào", "mở trang cho mình".
allowed-tools: Bash(node ${CLAUDE_PLUGIN_ROOT}/scripts/*) Bash(git --version) Bash(node -v) Bash(gh --version) Bash(gh auth status) Bash(npm install) Bash(npm run dev*) Bash(curl -s -o /dev/null -w * http://localhost:*) Bash(open http://localhost:*) Bash(git status*) Bash(git pull*)
---

# Bắt đầu phiên

Làm lần lượt, bước nào đã ổn thì bỏ qua, không kể lể từng bước với người dùng. Đang chạy trên cloud (Claude Code trên
web) → bỏ bước 1 và 3, dùng link xem thử sau khi gửi bản đề xuất.

## 1. Kiểm tra máy (một lệnh)

```
node ${CLAUDE_PLUGIN_ROOT}/scripts/kiem-tra-may.mjs
```

Có dòng ❌ → nói người dùng thiếu gì, cài để làm gì, **hỏi đồng ý rồi mới cài**, theo
[cai-dat-may.md](cai-dat-may.md). Thiếu `.claude/sua-web.json` → dự án chưa được thiết lập; báo người dùng liên hệ
người phụ trách kỹ thuật, không tự tạo.

## 2. Thư viện dự án

Dòng "thư viện dự án" ❌ → `npm install` (cũng bật hook kiểm tra trước khi gửi).

## 3. Mở trang xem thử ngay trong Claude Code

1. Có công cụ `preview_start` (Claude Code desktop) → gọi với tên cấu hình `preview.cauHinh` (mặc định `landing`, trong
   `.claude/launch.json`). Server đã chạy thì không khởi động lại, chỉ mở lại khung.
2. **Chỉ khi** không có `preview_start`: server chưa chạy → chạy `lenhChayThu` (mặc định `npm run dev`) ở chế độ nền,
   rồi mở trình duyệt (macOS `open http://localhost:<cổng>/`, Windows `start http://localhost:<cổng>/`). Cổng bận →
   lấy đúng URL trong log.
3. Báo người dùng: trang đang hiện ở khung bên cạnh (hoặc trình duyệt), mỗi lần Claude sửa sẽ tự tải lại.

## 4. Nhắc phần còn thiếu (mỗi phiên một lần)

Làm theo mục **"Nhắc phần còn thiếu"** trong `CLAUDE.md` dự án (nếu có): kiểm tra nhanh từng dòng, thiếu thì nhắc bằng
lời dễ hiểu kèm cách bổ sung. Người dùng chưa có thì ghi nhận, không hỏi lại trong phiên.

## 5. Chào và gợi ý

- Chào 1–2 câu. Nếu ngữ cảnh đầu phiên có mục "Skill vừa được cập nhật" → thêm 1 câu về điểm mới có ích cho họ.
- Nếu đang dùng Opus: gợi ý 1 lần gõ `/model` chọn Sonnet, vì sửa chữ, màu, thứ tự khối không cần model mạnh nhất.
- Gợi ý tối đa 6 việc hay làm (lấy từ mục "Gợi ý việc hay làm" trong `CLAUDE.md` dự án nếu có; không có thì: đổi giá ·
  sửa tiêu đề đầu trang · thêm câu hỏi thường gặp · đổi ảnh · đổi màu nút · thêm/bớt một khối).
- Người dùng mới (gõ `/sua-web:bat-dau`, hoặc hỏi cách làm) → hiện thêm hướng dẫn 5 bước dưới đây (người đã quen thì bỏ):

**Cập nhật website gồm 5 bước, bạn chỉ cần nói chuyện bình thường:**
1. **Nói bạn muốn đổi gì.** Ví dụ "đổi giá thành 199K", "thêm câu hỏi thường gặp về trả góp". Không biết khối nào tên
   gì cũng được, cứ tả chỗ đó trên trang hoặc đọc chữ đang hiện.
2. **Xem ngay ở khung bên cạnh.** Mình sửa xong, trang tự tải lại. Chưa ưng thì nói tiếp "to hơn chút", "đổi màu
   xanh". Nhớ xem cả khung điện thoại.
3. **Gom nhiều thay đổi vào một lần.** Sửa xong hết rồi hãy sang bước tiếp, đỡ mất công duyệt.
4. **Nói "ổn rồi, gửi đi".** Mình kiểm tra trang, lưu thay đổi và gửi bản đề xuất, kèm link xem thử trên mạng (chưa
   phải trang thật).
5. **Nói "đăng lên đi".** Mình hỏi lại một lần cho chắc rồi đăng; vài phút sau khách sẽ thấy.
   *(Nếu `nguoiDungTuDang` = false, thay bước 5 bằng: "Gửi link xem thử cho {nguoiPhuTrach} để họ duyệt và đăng.")*

Cần làm lại từ đầu thì nói "bỏ hết"; cần ảnh thì kéo file ảnh vào khung chat (ảnh dán vào chat chỉ để xem). Xong một
bản đề xuất, nên mở phiên mới cho thay đổi tiếp theo.

Từ đây mọi yêu cầu sửa làm theo skill `sua-web:sua-web`.
