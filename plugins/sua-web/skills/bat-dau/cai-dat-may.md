# Cài công cụ còn thiếu

Luôn nói thiếu gì, cài để làm gì, **hỏi đồng ý trước**. Lệnh cần mật khẩu admin (`sudo`, bộ cài `.pkg`/`.msi`) → không
tự nhập mật khẩu; nhờ người dùng tự chạy hoặc bấm cài, rồi kiểm tra lại bằng `kiem-tra-may.mjs`.

| Công cụ | Yêu cầu |
| --- | --- |
| Git | bản bất kỳ |
| Node.js | theo `.nvmrc` của dự án (CI dùng bản này); LTS mới hơn cũng chạy |
| GitHub CLI (`gh`) | đã đăng nhập đúng tài khoản có quyền repo |

## macOS

- Git: `xcode-select --install` (máy hiện hộp thoại, người dùng bấm Cài đặt, đợi xong rồi kiểm tra lại).
- Node: có `nvm`/`fnm` → `nvm install && nvm use` (đọc `.nvmrc`). Có Homebrew → `brew install node@22`. Không có gì →
  cài `nvm` (không cần mật khẩu admin) theo hướng dẫn chính thức ở github.com/nvm-sh/nvm, mở lại shell rồi `nvm install`.
- GitHub CLI: có Homebrew → `brew install gh`; không có → hướng dẫn tải bộ cài ở cli.github.com.

## Windows

`winget install --id Git.Git`, `winget install --id OpenJS.NodeJS.LTS`, `winget install --id GitHub.cli`, rồi mở lại
cửa sổ Claude/terminal để nhận PATH mới.

## Đăng nhập GitHub

`gh auth login` là lệnh tương tác → nhờ người dùng tự chạy trong Terminal (GitHub.com → HTTPS → Login with a web
browser), sau đó chạy thêm `gh auth setup-git` (để máy tự nhận bản cập nhật skill nếu kho skill là private), rồi kiểm
tra `gh auth status`.
