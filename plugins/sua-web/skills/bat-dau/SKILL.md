---
name: bat-dau
description: Bắt đầu phiên sửa website - chuẩn bị máy, mở trang xem thử, nhắc phần còn thiếu, chào và cho bấm chọn việc muốn làm. Dùng khi khách gõ "hi" (câu bắt đầu được hướng dẫn) hoặc bất kỳ tin nhắn đầu tiên nào của phiên trong dự án có .claude/sua-web.json, khi gõ /sua-web:bat-dau hoặc /bat-dau, hỏi "bắt đầu thế nào", "mở trang cho mình".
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
  ("Máy đang thiếu một công cụ nhỏ nên mình chưa làm được bản xem thử trên mạng. Bạn đừng lo, bên kỹ thuật sẽ xử lý giúp") và soạn sẵn tin nhắn ngắn
  để khách gửi {nguoiPhuTrach}: thiếu gì (copy đúng dòng ❌), tên website, hệ điều hành. Trong lúc chờ, khách **vẫn sửa
  và xem ở khung bên cạnh được** nếu Node + thư viện có sẵn; chỉ bước xem thử trên mạng / đưa lên website phải đợi.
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

Mục tiêu: khách chỉ cần gõ **"hi"** khi mở Claude, sau đó chỉ việc **bấm**, không phải nghĩ câu để gõ. Tin nhắn đầu
đã nói rõ muốn đổi gì → bỏ menu ở bước 3, làm luôn việc đó. Giọng nói theo mục "Giọng nói với
người dùng" trong skill `sua-web:sua-web`: thân thiện, câu đầy đủ, **không bảo họ phải nói đúng câu nào**.

1. Lời chào 2–3 câu, ấm áp, ví dụ: "Chào bạn! Trang {ten} đang mở ở khung bên cạnh, mình sửa tới đâu trang cập nhật
   tới đó. Bạn cứ nhắn cho mình như nhắn cho đồng nghiệp, mỗi bước mình sẽ hỏi và bạn chỉ cần bấm chọn." Có mục "Skill
   vừa được cập nhật" trong ngữ cảnh → thêm 1 câu về điểm mới. Đang dùng Opus → gợi ý nhẹ 1 lần: gõ `/model` chọn
   Sonnet cho nhanh và đỡ tốn.
2. **Có việc dở** (mục "Việc còn dở" trong ngữ cảnh đầu phiên) → hỏi việc đó **trước**, bằng `AskUserQuestion`. Tả việc
   theo nội dung (đọc `git diff`/`git log` ngắn nếu tên nhánh chưa đủ rõ), không đọc tên nhánh. Ví dụ: "Lần trước bạn
   đang đổi học phí ở 2 chỗ, chưa xong. Bạn muốn làm gì với phần đó?", lựa chọn:
   - **Sửa tiếp phần đó** → chuyển sang bản đó (`git switch`), mời họ nói muốn sửa thêm gì;
   - **Cho mình xem thử trên mạng** (chưa có bản xem thử) → bước 5 của skill `sua-web:sua-web`;
   - **Đưa lên website luôn** (đã có bản xem thử; mô tả: "Khoảng vài phút sau, ai vào website cũng thấy") → theo
     `dang-len.md`, nút này đã là lời xác nhận;
   - **Bỏ phần đó, làm việc mới** → hỏi lại 1 lần theo câu mẫu "bỏ" trong skill `sua-web:sua-web`; bản xem thử đã tạo
     thì không xóa, để đó và báo người phụ trách có thể đóng.
   Nhiều việc dở → hỏi việc gần nhất, nhắc nhẹ là còn N việc khác.
3. Không có việc dở (hoặc đã xử lý xong) → hỏi bằng `AskUserQuestion`: "Hôm nay bạn muốn thay đổi gì trên website?"
   với 4 lựa chọn lấy từ mục "Gợi ý việc hay làm" trong `CLAUDE.md` dự án (không có thì: **Đổi chữ hoặc giá** ·
   **Đổi ảnh** · **Thêm bài viết hoặc câu hỏi thường gặp** · **Đổi màu, bố cục**). Ô "Khác" để họ tự nhắn.
   - Chọn xong → hỏi tiếp **một** câu cụ thể, thân thiện ("Bạn muốn đổi ở chỗ nào? Cứ tả chỗ đó hoặc chép lại dòng chữ
     đang hiện trên trang là mình tìm ra."); chọn "Đổi ảnh" thì làm ngay mục chọn ảnh trong skill `sua-web:sua-web`.
4. Không có công cụ hỏi lựa chọn → liệt kê các lựa chọn thành danh sách đánh số, mời họ trả lời bằng số.

Người dùng mới (gõ `/sua-web:bat-dau` / `/bat-dau`, hoặc hỏi "làm thế nào") → trước câu hỏi ở bước 3, giới thiệu ngắn
cách làm việc cùng nhau (người đã quen thì bỏ):

> Sửa website cùng mình rất đơn giản:
> - **Bạn kể muốn đổi gì**, bằng lời bình thường, ví dụ "đổi học phí khoá giao tiếp thành 3.990.000đ". Không biết chỗ
>   đó tên gì cũng không sao, cứ tả hoặc chép lại dòng chữ trên trang.
> - **Mình sửa, bạn xem ngay ở khung bên cạnh.** Chưa ưng thì cứ nói tiếp, mình chỉnh tới khi vừa ý. Nhớ xem cả
>   khung điện thoại nhé.
> - **Khi bạn ưng**, mình làm một bản xem thử trên mạng để bạn xem kỹ hoặc gửi đồng nghiệp góp ý. Lúc này khách hàng
>   vẫn chưa thấy gì.
> - **Khi bạn thấy ổn**, mình đưa lên website chính thức, vài phút sau mọi người đều thấy.
>   *(Nếu `nguoiDungTuDang` = false, thay ý này bằng: "Khi bạn thấy ổn, bạn gửi link xem thử cho {nguoiPhuTrach}, họ
>   sẽ đưa lên website chính thức.")*
>
> Ở mỗi bước mình sẽ hỏi, bạn chỉ cần bấm chọn. Đổi ý giữa chừng cũng không sao, mình đưa trang về như cũ được.
> Cần ảnh thì bạn chọn file trên máy, mình tự thu nhỏ cho nhẹ.

Từ đây mọi yêu cầu sửa làm theo skill `sua-web:sua-web`.
