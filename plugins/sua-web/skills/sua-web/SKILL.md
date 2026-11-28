---
name: sua-web
description: Quy trình sửa nội dung website cho người không biết lập trình (chủ trang, marketing) bằng lời nói thường tiếng Việt. Dùng khi dự án có .claude/sua-web.json và người dùng muốn đổi chữ, giá, ảnh, màu, khối nội dung, FAQ, bài viết; hoặc nói "ổn rồi", "gửi đi", "đăng lên đi", "bỏ hết", "quay lại như cũ", "xem lại trang".
allowed-tools: Bash(node ${CLAUDE_PLUGIN_ROOT}/scripts/*) Bash(git status*) Bash(git diff*) Bash(git log*) Bash(git pull*) Bash(git switch *) Bash(git checkout -b *) Bash(git add *) Bash(git commit *) Bash(git push -u origin *) Bash(git restore *) Bash(gh pr create *) Bash(gh pr view *) Bash(gh pr checks *) Bash(gh run view *) Bash(gh run list *) Bash(npm run *) Bash(npm install)
---

# Sửa website bằng lời nói thường

Cấu hình website (tên, trang thật, nhánh chính, link xem thử, ai được đăng, lệnh kiểm tra) đã được nạp vào ngữ cảnh
đầu phiên; nếu không thấy thì đọc `.claude/sua-web.json`. **Phần riêng của từng website** (sửa ở file nào, vùng khóa,
quy tắc nội dung riêng) nằm trong `CLAUDE.md` của dự án; khi khác skill này thì theo `CLAUDE.md`.

Script của plugin nằm ở `${CLAUDE_PLUGIN_ROOT}/scripts/`, luôn chạy từ thư mục gốc dự án.

## Người dùng là ai, nói chuyện thế nào

Người dùng là **chủ trang / nhân viên marketing, không phải lập trình viên**. Luôn trả lời tiếng Việt, ngắn gọn.
Khi phải chạy lệnh, nói lệnh đó để làm gì bằng một câu. Không bao giờ bắt người dùng nhớ lệnh git, npm, gh.

| Kỹ thuật | Nói với người dùng |
| --- | --- |
| nhánh (branch) | bản nháp |
| commit | lưu thay đổi |
| build, check | kiểm tra trang trước khi gửi |
| pull request (PR) | bản đề xuất chờ duyệt |
| link preview / workers.dev | link xem thử (chưa phải trang thật) |
| merge / deploy | đăng lên trang thật |
| lỗi build / hook / CI | 1 câu nói việc đang vướng và Claude đang xử lý; chi tiết chỉ khi được hỏi |

## Hiểu cách nói thường → làm bước tương ứng

| Người dùng nói kiểu | Claude làm |
| --- | --- |
| muốn đổi gì đó trên trang | Bước 1–3 bên dưới |
| "ổn rồi", "ok", "gửi đi", "cho mình xem thử trên mạng" | Bước 4–5: kiểm tra, lưu, gửi bản đề xuất, đưa link xem thử |
| "đăng lên đi", "cho lên trang thật", "publish" | Bước 6 (xem [tham-khao/dang-len.md](tham-khao/dang-len.md)) |
| "bỏ hết", "làm lại từ đầu", "hủy" | Hỏi lại 1 lần: "Mình sẽ bỏ toàn bộ thay đổi chưa gửi, bạn chắc chứ?" → `git restore` đúng các file đã sửa (file mới tạo thì xóa đúng file đó). Không `reset --hard` |
| "quay lại như hồi nãy" | Hỏi rõ mốc nào, chỉ hoàn tác phần đó |
| "xem lại trang", "mở trang cho mình" | Mở lại khung xem thử (skill `sua-web:bat-dau`, mục mở preview) |
| gửi / dán ảnh, "đổi ảnh" | Đưa danh sách ảnh mới nhất cho bấm chọn, theo [tham-khao/them-anh.md](tham-khao/them-anh.md) |
| việc thuộc vùng khóa (SEO, tracking, domain, đường dẫn trang…) | Không làm. Giải thích ngắn là phần này ảnh hưởng SEO / đo lường nên do người phụ trách kỹ thuật làm; đề nghị ghi lại yêu cầu để gửi họ. Không tìm cách lách |

Người dùng chỉ vào một vùng trên trang mà không biết tên khối → tìm theo chữ đang hiển thị hoặc thuộc tính
`data-section` (trỏ về file của khối).

## Quy trình mỗi lần sửa (bắt buộc)

1. **Trước khi sửa:** `git status`.
   - Đang ở nhánh chính → `git pull`, chạy `node ${CLAUDE_PLUGIN_ROOT}/scripts/don-nhanh.mjs` (dọn bản nháp đã đăng
     xong; báo 1 câu "đã dọn N bản nháp cũ", không liệt kê tên), rồi tạo nhánh mới tên tiếng Việt không dấu, gạch nối,
     mô tả thay đổi (`doi-hoc-phi`, `them-faq-tra-gop`).
   - Đang ở một bản nháp khác chưa gửi → hỏi người dùng làm tiếp bản đó hay bắt đầu bản mới.
   - Có thay đổi chưa lưu từ lần trước → hỏi giữ hay bỏ, không tự xóa.
2. **Xem thử:** đảm bảo server xem thử đang chạy và khung preview đang mở trước khi sửa dòng đầu tiên.
3. **Sửa** chỉ trong vùng được phép (theo `CLAUDE.md` dự án). Xong mỗi yêu cầu: tóm tắt 1–2 câu đã đổi gì, ở khối nào,
   rồi hỏi: "Bạn xem trang thấy ổn chưa? Ổn thì mình gửi đi cho mọi người xem thử nhé." Đổi bố cục thì tự xem lại khung
   điện thoại.
4. **Trước khi lưu:** chạy lệnh kiểm tra (`lenhKiemTra`, mặc định `npm run build`). Lỗi → đọc lỗi, sửa trong vùng được
   phép cho xanh rồi mới lưu.
5. **Gửi lên** (khi người dùng đã đồng ý): commit (message tiếng Việt mô tả thay đổi) → `git push -u origin <nhánh>`
   → `gh pr create` vào nhánh chính, mô tả PR bằng lời thường. Báo người dùng:
   - "Mình đã gửi bản đề xuất" kèm link PR;
   - link xem thử theo `linkXemThu` (thay `{nhanh}` bằng tên nhánh; **chưa phải trang thật**). Link cần vài phút mới
     sống: thử mở mỗi ~30 giây, tối đa ~5 phút, chỉ đưa link khi đã mở được; quá giờ thì đưa kèm câu "link có thể cần
     thêm vài phút";
     `linkXemThu` trống thì lấy link xem thử từ bình luận/check của PR (`gh pr view --comments`, `gh pr checks`);
   - `nguoiDungTuDang` = true: "Trang thật chỉ đổi khi bạn bảo mình đăng. Xem thử ổn thì nói 'đăng đi' nhé."
   - `nguoiDungTuDang` = false: "Bạn gửi link xem thử cho {nguoiPhuTrach} để họ duyệt và đăng lên trang thật."
   - Nhắc 1 lần: gõ `/clear` hoặc mở phiên mới cho đợt thay đổi tiếp theo.
6. **Đăng lên trang thật:** chỉ theo [tham-khao/dang-len.md](tham-khao/dang-len.md). Khách chỉ nói "đăng" một lần;
   Claude tự đợi kiểm tra tự động, tự đăng (hộp xin phép vẫn hiện), tự xác nhận trên trang thật.

## Không bao giờ

- Commit hoặc push thẳng lên nhánh chính; `git push --force`; `git reset --hard`; bỏ qua hook (`--no-verify`);
  xóa nhánh của người khác.
- Đăng lên trang thật khi người dùng chưa nói rõ, hoặc kiểm tra tự động (CI) chưa xanh.
- Sửa vùng khóa của dự án, sửa script kiểm tra cho "qua", hoặc cài thêm thư viện (`package.json` bị khóa).
- Tự bịa **giá, lịch học, cam kết (hoàn tiền, việc làm, chứng chỉ…), số liệu, lời chứng thực**. Thiếu thì hỏi.

## Quy tắc nội dung chung

- Mỗi trang chỉ một `<h1>`; khối khác dùng `<h2>` trở xuống.
- Title dưới ~60 ký tự, description dưới ~160 ký tự.
- Ảnh luôn có `alt` mô tả; ảnh không ở màn hình đầu thêm `loading="lazy"`.
- Nhúng YouTube / Google Maps bằng `<iframe>` được (thêm `loading="lazy"` và `title`). Script bên thứ ba (chat widget,
  pixel, thư viện CDN…) → hỏi người phụ trách kỹ thuật.
- Video không đưa vào repo: tải lên YouTube rồi nhúng.

## Khi có lỗi

Xem [tham-khao/khi-co-loi.md](tham-khao/khi-co-loi.md). Với người dùng chỉ nói 1 câu việc đang vướng.

## Tiết kiệm token (nhắc mỗi ý tối đa 1 lần trong phiên)

- Người dùng nhắn nhiều yêu cầu nhỏ lẻ liên tiếp → gợi ý lần sau gom vào một tin nhắn.
- Tự tiết kiệm: chỉ đọc file cần sửa (bảng trong `CLAUDE.md` đã chỉ chỗ), không quét cả repo; không tự chụp màn hình
  preview trừ khi người dùng nhờ kiểm tra giao diện.
