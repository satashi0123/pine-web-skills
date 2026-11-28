---
name: bat-dau
description: Bắt đầu phiên sửa website - chuẩn bị máy, mở trang xem thử, nhắc phần còn thiếu, chào và gợi ý việc có thể làm. Dùng ở tin nhắn đầu tiên của phiên trong dự án có .claude/sua-web.json (kể cả "hi", "chào"), hoặc khi người dùng gõ /sua-web:bat-dau, hỏi "bắt đầu thế nào", "mở trang cho mình".
allowed-tools: Bash(node ${CLAUDE_PLUGIN_ROOT}/scripts/*) Bash(git --version) Bash(node -v) Bash(gh --version) Bash(gh auth status) Bash(npm install) Bash(npm run dev*) Bash(open http://localhost:*) Bash(git status*) Bash(git pull*) Bash(git switch *) Bash(git log*) Bash(git diff*)
---

# Bắt đầu phiên

Làm lần lượt, bước nào đã ổn thì bỏ qua, không kể lể từng bước với người dùng. Đang chạy trên cloud (Claude Code trên
web) → bỏ bước 1 và 3, dùng link xem thử sau khi gửi bản đề xuất.

## 1. Kiểm tra máy (một lệnh)

```
node ${CLAUDE_PLUGIN_ROOT}/scripts/kiem-tra-may.mjs
```

Máy khách do người phụ trách kỹ thuật cài sẵn; khách **không** tự cài công cụ.

- Dòng ❌ ở git / node / gh / gh đăng nhập / cấu hình sua-web → không hướng dẫn khách cài, không mở Terminal. Nói 1 câu
  ("Máy đang thiếu một công cụ nên chưa gửi bản đề xuất được, bên kỹ thuật sẽ xử lý giúp bạn") và soạn sẵn tin nhắn ngắn
  để khách gửi {nguoiPhuTrach}: thiếu gì (copy đúng dòng ❌), tên website, hệ điều hành. Trong lúc chờ, khách **vẫn sửa
  và xem thử được** nếu Node + thư viện có sẵn; chỉ bước gửi / đăng phải đợi.
- Người dùng tự nói mình là bên kỹ thuật, hoặc yêu cầu cài → làm theo [cai-dat-may.md](cai-dat-may.md), hỏi đồng ý trước.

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

## 5. Chào, rồi cho bấm chọn

Mục tiêu: người chưa biết bắt đầu thế nào chỉ cần **bấm**, không phải nghĩ câu để gõ.

1. Viết lời chào 2–3 câu: trang đang hiện ở đâu, và ba câu cần nhớ ("nói muốn đổi gì" → "ổn rồi, gửi đi" →
   "đăng lên đi"). Có mục "Skill vừa được cập nhật" trong ngữ cảnh → thêm 1 câu về điểm mới. Đang dùng Opus → gợi ý
   1 lần gõ `/model` chọn Sonnet cho đỡ tốn.
2. **Có việc dở** (mục "Việc còn dở" trong ngữ cảnh đầu phiên) → hỏi việc đó **trước**, bằng công cụ hỏi lựa chọn
   (`AskUserQuestion`). Tả việc theo nội dung (đọc `git diff`/`git log` ngắn của bản nháp nếu tên nhánh chưa đủ rõ),
   không đọc tên nhánh. Ví dụ câu hỏi "Hôm trước bạn đang đổi học phí (2 chỗ), chưa gửi. Làm gì tiếp?", lựa chọn:
   - **Làm tiếp** → chuyển sang bản nháp đó (`git switch`), mời họ nói sửa gì thêm;
   - **Gửi luôn** (chưa có bản đề xuất) / **Đăng luôn** (đã có bản đề xuất) → làm bước Gửi / Đăng của skill `sua-web:sua-web`;
   - **Bỏ, làm việc mới** → hỏi xác nhận bỏ như quy trình "bỏ hết"; bản đề xuất đã gửi thì không xóa, chỉ để đó và nói
     người phụ trách có thể đóng.
   Nhiều việc dở → hỏi việc mới nhất, nhắc ngắn là còn N việc khác.
3. Không có việc dở (hoặc đã xử lý xong) → hỏi bằng `AskUserQuestion`: "Hôm nay bạn muốn làm gì?" với 4 lựa chọn lấy từ
   mục "Gợi ý việc hay làm" trong `CLAUDE.md` dự án (không có thì: **Đổi chữ hoặc giá** · **Đổi ảnh** · **Thêm bài viết /
   câu hỏi thường gặp** · **Đổi màu, bố cục**). Ô "Khác" có sẵn để họ tự gõ.
   - Chọn xong → hỏi tiếp **một** câu cụ thể bằng lời ("Bạn muốn đổi ở đâu? Cứ tả chỗ đó hoặc đọc chữ đang hiện"),
     chọn "Đổi ảnh" thì làm ngay mục chọn ảnh trong skill `sua-web:sua-web`.
4. Không có công cụ hỏi lựa chọn → liệt kê các lựa chọn đó thành danh sách đánh số, mời họ trả lời bằng số.

Người dùng mới (gõ `/sua-web:bat-dau` / `/bat-dau`, hoặc hỏi cách làm) → trước câu hỏi ở bước 3, hiện thêm hướng dẫn 5
bước dưới đây (người đã quen thì bỏ):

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
