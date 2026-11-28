# pine-web-skills

Kho plugin Claude Code giúp khách (chủ trang, marketing) **tự sửa website bằng lời nói thường**. Quy trình chung nằm ở
đây và được cập nhật độc lập; mỗi repo website chỉ giữ cấu hình và phần riêng của nó.

```
pine-web-skills/                      ← repo này (marketplace "pine-web")
└── plugins/sua-web/                  ← plugin "sua-web"
    ├── skills/bat-dau/               /sua-web:bat-dau   đầu phiên: kiểm tra máy, mở xem thử, chào + gợi ý
    ├── skills/sua-web/               (tự kích hoạt)     quy trình sửa → gửi bản đề xuất → đăng, ảnh, lỗi
    ├── skills/khoi-tao/              /sua-web:khoi-tao  cho kỹ thuật: thiết lập repo khách mới
    ├── hooks/hooks.json              SessionStart: nạp cấu hình dự án, báo "có gì mới" khi lên bản mới
    ├── scripts/                      kiem-tra-may, don-nhanh, toi-uu-anh (dùng sharp của dự án), khoi-dong
    ├── cai-dat/                      bộ cài bấm đúp (Mac .sh, Windows .ps1), tải về khi khách chạy file vỏ
    ├── mau/                          mẫu sua-web.json, settings.json, CLAUDE.md, HUONG-DAN.md, bat-dau.md
    └── CHANGELOG.md

repo-website-khach/
├── .claude/sua-web.json              cấu hình riêng (tên, trang thật, link xem thử, ai được đăng…)
├── .claude/settings.json             bật marketplace + plugin (autoUpdate) + quyền an toàn deny/ask
├── .claude/commands/bat-dau.md       lối tắt /bat-dau → skill sua-web:bat-dau
└── CLAUDE.md                         CHỈ phần riêng: sửa ở file nào, vùng khóa, nhắc phần thiếu, gợi ý
```

**Chia trách nhiệm:** plugin = *cách làm* (giống nhau cho mọi khách). `CLAUDE.md` dự án = *làm ở đâu* (khác nhau từng
website). `.claude/sua-web.json` = vài thông số. Khi mâu thuẫn, `CLAUDE.md` dự án thắng.

## Gắn vào một website khách

1. Trong repo khách, mở Claude Code (đã cài plugin trên máy mình), gõ `/sua-web:khoi-tao`. Skill tự tạo
   `.claude/sua-web.json`, gộp `settings.json`, rút gọn `CLAUDE.md`, thêm `HUONG-DAN.md`, rồi tạo PR.
2. Merge PR. Mời tài khoản GitHub của khách vào repo website.
3. Tạo bộ cài bấm đúp: `/sua-web:khoi-tao` đã làm ở bước 4 của nó; hoặc đứng trong repo khách chạy
   `node <đường dẫn kho này>/plugins/sua-web/scripts/tao-file-cai-dat.mjs --ra ~/Desktop/bo-cai-dat-x`
   → gửi khách file `.zip`. Khách bấm đúp: tự cài Git, Node, GitHub CLI, Claude Code, plugin; đăng nhập GitHub qua trình
   duyệt; lấy website về `~/Website/<repo>`; tạo lối tắt **"Sửa website <tên>"** mở thẳng app Claude ở đúng thư mục.

### Bộ cài bấm đúp

File gửi khách chỉ là vỏ mỏng: mỗi lần chạy, nó tải `plugins/sua-web/cai-dat/cai-dat-mac.sh` / `cai-dat-windows.ps1`
từ nhánh `main` của repo này. Sửa cách cài ở đây là mọi khách dùng bản mới, không cần gửi lại file.
Thử không cài gì: `bash plugins/sua-web/cai-dat/cai-dat-mac.sh --repo <chủ/repo> --ten "<Tên>" --thu`.
Bộ cài Mac không cần mật khẩu admin (Node qua nvm, GitHub CLI giải nén vào `~/.local`); Windows dùng winget (có thể hỏi UAC).

Cài tay trên máy mình để phát triển:

```bash
claude plugin marketplace add satashi0123/pine-web-skills     # hoặc đường dẫn thư mục local khi đang sửa
claude plugin install sua-web@pine-web
```

Thử nhanh bản đang sửa mà không cần push: `claude --plugin-dir ./plugins/sua-web` trong một repo khách.

## Phát hành bản cập nhật cho mọi khách

1. Sửa skill/script trong `plugins/sua-web/`.
2. **Tăng `version`** trong `plugins/sua-web/.claude-plugin/plugin.json` (không tăng = máy khách không nhận bản mới).
3. Thêm mục đầu `CHANGELOG.md`; dòng đầu viết lời thường cho khách — Claude sẽ đọc dòng đó để báo "có gì mới" 1 lần.
4. `claude plugin validate .` rồi commit, push `main`.

Máy khách có `autoUpdate: true` (trong `settings.json` mẫu) nên tự kéo bản mới khi mở Claude Code; muốn ngay thì
`/plugin` → Marketplaces → pine-web → Update.

**Thay đổi phá vỡ** (đổi tên trường trong `sua-web.json`, đổi tên skill): giữ tương thích ngược trong `scripts/cau-hinh.mjs`
(giá trị mặc định / đọc tên cũ) vì không phải khách nào cũng cập nhật repo website cùng lúc.

## Repo public hay private

Plugin không chứa bí mật nên **public là đơn giản nhất** (khách không cần cấu hình gì). Nếu private: mỗi máy khách cần
quyền đọc repo này và chạy `gh auth login` + `gh auth setup-git` để cập nhật nền chạy được.
