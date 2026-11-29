# pine-web-skills

Kho plugin Claude Code giúp khách (chủ trang, marketing) **tự sửa website bằng lời nói thường**. Quy trình chung nằm ở
đây và được cập nhật độc lập; mỗi repo website chỉ giữ cấu hình và phần riêng của nó.

```
pine-web-skills/                      ← repo này (marketplace "pine-web")
└── plugins/sua-web/                  ← plugin "sua-web"
    ├── skills/bat-dau/               /sua-web:bat-dau   đầu phiên: kiểm tra máy, mở xem thử, chào + gợi ý
    ├── skills/sua-web/               (tự kích hoạt)     quy trình sửa → gửi bản đề xuất → đăng, ảnh, lỗi
    ├── skills/huong-dan/             (tự kích hoạt)     khách hỏi cách dùng → hướng dẫn ngay trong khung chat
    ├── skills/khoi-tao/              /sua-web:khoi-tao  cho kỹ thuật: thiết lập repo khách mới
    ├── hooks/hooks.json              SessionStart: nạp cấu hình dự án, báo "có gì mới" khi lên bản mới
    ├── scripts/                      kiem-tra-may, don-nhanh, toi-uu-anh (dùng sharp của dự án), khoi-dong
    ├── mau/                          mẫu sua-web.json, settings.json, CLAUDE.md, bat-dau.md
    └── CHANGELOG.md

repo-website-khach/
├── .claude/sua-web.json              cấu hình riêng (tên, trang thật, link xem thử, ai được đăng…)
├── .claude/settings.json             bật marketplace + plugin (autoUpdate) + quyền an toàn deny/ask
├── .claude/commands/bat-dau.md       lối tắt /bat-dau → skill sua-web:bat-dau
└── CLAUDE.md                         CHỈ phần riêng: sửa ở file nào, vùng khóa, nhắc phần thiếu, gợi ý + câu mẫu
```

**Chia trách nhiệm:** plugin = *cách làm* (giống nhau cho mọi khách). `CLAUDE.md` dự án = *làm ở đâu* (khác nhau từng
website). `.claude/sua-web.json` = vài thông số. Khi mâu thuẫn, `CLAUDE.md` dự án thắng.

Khách không cần file hướng dẫn: chỉ cần nhớ **mở Claude ở thư mục website và gõ "hi"** (dặn lúc bàn giao). Mọi hướng dẫn
khác Claude trình bày ngay trong khung chat (skill `huong-dan`, lời chào của `bat-dau`).

## Gắn vào một website khách

1. Trong repo khách, mở Claude Code (đã cài plugin trên máy mình), gõ `/sua-web:khoi-tao`. Skill tự tạo
   `.claude/sua-web.json`, gộp `settings.json`, rút gọn `CLAUDE.md` (kèm câu mẫu riêng của website), rồi tạo PR.
2. Merge PR. Trên máy khách: mở Claude Code trong thư mục repo → bấm **Trust** → đồng ý cài `sua-web@pine-web`
   (hoặc `/plugin` → Install). Mở lại Claude Code.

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
