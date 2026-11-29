---
name: khoi-tao
description: Dành cho người phụ trách kỹ thuật - thiết lập một repo website khách để dùng plugin sua-web (tạo .claude/sua-web.json, bật plugin trong .claude/settings.json, thêm quyền an toàn, chuyển CLAUDE.md sang dạng chỉ còn phần riêng của dự án).
disable-model-invocation: true
argument-hint: "[tên website]"
---

# Thiết lập website khách dùng plugin sua-web

Người chạy lệnh này là **người phụ trách kỹ thuật**, nói chuyện kỹ thuật bình thường được. Làm trên một nhánh mới
(không sửa thẳng nhánh chính), cuối cùng tạo PR, không tự merge.

## 1. Thu thập thông tin

Đọc nhanh: `package.json`, `.claude/settings.json`, `.claude/launch.json`, `CLAUDE.md`, `wrangler.jsonc` (nếu có),
`git remote -v`. Tự điền được gì thì điền, chỉ hỏi phần còn thiếu (gộp vào một lần hỏi):

- `ten`, `trangThat` (URL trang thật), `nhanhChinh`
- `linkXemThu`: mẫu link xem thử theo nhánh, dùng `{nhanh}` (Cloudflare Workers: `https://{nhanh}-<worker>.<tai-khoan>.workers.dev/`)
- `nguoiDungTuDang`: khách được tự đăng lên trang thật không (true/false); `nguoiPhuTrach`: ai duyệt/đăng
- `lenhKiemTra`, `lenhChayThu`, `preview.cauHinh`, `preview.cong`, `thuMucAnh`, `fileKichThuocAnh`

## 2. Tạo / cập nhật file trong repo khách

1. `.claude/sua-web.json` theo mẫu `${CLAUDE_PLUGIN_ROOT}/mau/sua-web.json` (chỉ ghi trường khác mặc định cũng được).
2. Gộp `${CLAUDE_PLUGIN_ROOT}/mau/settings.json` vào `.claude/settings.json` của dự án (giữ quyền sẵn có, thêm
   `extraKnownMarketplaces`, `enabledPlugins`, các luật `deny`/`ask`). Luật `deny`/`ask` là hàng rào an toàn cuối,
   không được bỏ.
3. `.claude/launch.json` có cấu hình xem thử khớp `preview.cauHinh` (thiếu thì tạo theo `lenhChayThu` + `preview.cong`).
4. `CLAUDE.md`: chuyển sang dạng mẫu `${CLAUDE_PLUGIN_ROOT}/mau/CLAUDE.md` — **chỉ giữ phần riêng của dự án**: giới
   thiệu website, bảng "sửa ở đâu", vùng khóa, quy tắc nội dung riêng, "Nhắc phần còn thiếu", "Gợi ý việc hay làm".
   Phần quy trình chung (đổi từ ngữ, quy trình git, đăng, ảnh, lỗi, tiết kiệm token) đã nằm trong plugin → xóa khỏi
   CLAUDE.md để không lệch phiên bản. Cho người phụ trách xem diff trước khi ghi đè.
5. Lệnh cũ trong repo trùng chức năng plugin (`.claude/commands/bat-dau.md`, `scripts/don-nhanh.mjs`,
   `scripts/toi-uu-anh.mjs`): thay `bat-dau.md` bằng bản rút gọn trong `${CLAUDE_PLUGIN_ROOT}/mau/bat-dau.md` (để khách
   vẫn gõ `/bat-dau` được); script cũ hỏi người phụ trách giữ hay xóa (CI/README có thể đang dùng — `grep` trước).
6. Không cần file hướng dẫn riêng cho khách: skill `sua-web:huong-dan` trình bày ngay trong khung chat. Thay vào đó,
   điền mục "Gợi ý việc hay làm" trong `CLAUDE.md` (gợi ý ngắn + vài câu mẫu có tên khoá học / khối thật của website).
   Repo cũ còn `HUONG-DAN.md` → hỏi người phụ trách rồi xóa, chuyển câu mẫu riêng vào `CLAUDE.md`.

## 3. Kiểm tra

- `node ${CLAUDE_PLUGIN_ROOT}/scripts/kiem-tra-may.mjs` → dòng cấu hình phải ✅.
- `node ${CLAUDE_PLUGIN_ROOT}/scripts/khoi-dong.mjs` → in JSON có tên website.
- Chạy `lenhKiemTra` cho chắc không phá build.

## 4. Báo lại

Liệt kê file đã đổi, nhắc: khách cần **mở lại Claude Code trong thư mục dự án và bấm tin cậy thư mục (trust)**, rồi
đồng ý cài plugin `sua-web@pine-web` khi được hỏi (hoặc `/plugin` → cài). Kho skill private thì máy khách cần
`gh auth login` + `gh auth setup-git` để nhận bản cập nhật tự động.
