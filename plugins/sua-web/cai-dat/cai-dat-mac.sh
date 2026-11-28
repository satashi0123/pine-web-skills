#!/bin/bash
# Cài máy Mac để khách sửa website bằng Claude. Được gọi từ file "Cài đặt sửa website - <tên>.command" của từng khách:
#   bash cai-dat-mac.sh --repo <chủ/repo> --ten "<Tên website>" [--thu]
# --thu: chỉ in ra sẽ làm gì, không cài / không đổi gì (để kiểm tra).
# Không cần mật khẩu admin (trừ hộp thoại cài công cụ dòng lệnh của Apple, do macOS tự hiện).
# Chạy lại nhiều lần vẫn an toàn: bước nào đã xong thì bỏ qua.

set -u
REPO=""; TEN=""; THU=0
while [ $# -gt 0 ]; do
  case "$1" in
    --repo) REPO="$2"; shift 2 ;;
    --ten) TEN="$2"; shift 2 ;;
    --thu) THU=1; shift ;;
    *) shift ;;
  esac
done
if [ -z "$REPO" ] || [ -z "$TEN" ]; then
  echo "Thiếu --repo hoặc --ten. Liên hệ bên kỹ thuật để lấy đúng file cài đặt."; exit 1
fi

MARKETPLACE="satashi0123/pine-web-skills"
PLUGIN="sua-web@pine-web"
NODE_CAN=22
THU_MUC="$HOME/Website/$(basename "$REPO")"
LOI_TAT="$HOME/Desktop/Sửa website $TEN.app"
LOG="$HOME/Library/Logs/sua-web-cai-dat.log"
mkdir -p "$(dirname "$LOG")" "$HOME/.local/bin"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"

B=$'\033[1m'; X=$'\033[32m'; D=$'\033[31m'; V=$'\033[33m'; R=$'\033[0m'
buoc() { echo; echo "${B}▶ $1${R}"; echo "== $1" >> "$LOG"; }
xong() { echo "  ${X}✓${R} $1"; }
canh_bao() { echo "  ${V}!${R} $1"; }
dung() {
  echo; echo "${D}✗ $1${R}"
  echo "  Chụp màn hình cửa sổ này gửi bên kỹ thuật giúp mình. Nhật ký: $LOG"
  echo; read -r -p "Bấm Enter để đóng." _; exit 1
}
lam() {  # chạy lệnh (hoặc chỉ in ra khi --thu), ghi nhật ký
  echo "  \$ $*" >> "$LOG"
  if [ $THU -eq 1 ]; then echo "  (thử) $*"; return 0; fi
  "$@" >> "$LOG" 2>&1
}
them_vao_zprofile() {  # thêm 1 dòng vào ~/.zprofile nếu chưa có (để app Claude cũng thấy công cụ)
  grep -qsF "$1" "$HOME/.zprofile" || { [ $THU -eq 1 ] && echo "  (thử) thêm vào ~/.zprofile: $1" || echo "$1" >> "$HOME/.zprofile"; }
}

clear 2>/dev/null
echo "${B}Cài đặt máy để sửa website $TEN${R}"
echo "Mất khoảng 5–15 phút. Cứ để cửa sổ này mở; khi cần bạn bấm gì, mình sẽ nói rõ."
[ $THU -eq 1 ] && echo "${V}(Chế độ thử: chỉ in ra, không cài gì)${R}"
echo "---- $(date) $REPO" >> "$LOG"

# 1. Công cụ dòng lệnh của Apple (có git)
buoc "1/7 Công cụ cơ bản của Apple (git)"
if xcode-select -p >/dev/null 2>&1 && git --version >/dev/null 2>&1; then
  xong "Đã có"
else
  echo "  Máy sẽ hiện hộp thoại ${B}Cài đặt công cụ dòng lệnh${R}: bấm ${B}Cài đặt${R} rồi ${B}Đồng ý${R}, đợi tải xong."
  lam xcode-select --install
  if [ $THU -eq 0 ]; then
    until xcode-select -p >/dev/null 2>&1 && git --version >/dev/null 2>&1; do sleep 10; printf "."; done; echo
  fi
  xong "Đã cài"
fi

# 2. Node.js (qua nvm, không cần mật khẩu admin)
buoc "2/7 Node.js $NODE_CAN"
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
NODE_HIEN=$(node -v 2>/dev/null | sed 's/v\([0-9]*\).*/\1/')
if [ -n "$NODE_HIEN" ] && [ "$NODE_HIEN" -ge $NODE_CAN ]; then
  xong "Đã có Node $(node -v)"
else
  if [ ! -s "$NVM_DIR/nvm.sh" ]; then
    lam bash -c "curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | PROFILE=/dev/null bash" \
      || dung "Không tải được bộ cài Node. Kiểm tra mạng rồi chạy lại file cài đặt."
    [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
  fi
  lam bash -c ". '$NVM_DIR/nvm.sh' && nvm install $NODE_CAN && nvm alias default $NODE_CAN" || dung "Cài Node không thành công."
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh" && nvm use --silent default >/dev/null 2>&1
  xong "Đã cài Node $NODE_CAN"
fi
them_vao_zprofile 'export NVM_DIR="$HOME/.nvm"; [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"'
them_vao_zprofile 'export PATH="$HOME/.local/bin:$PATH"'

# 3. GitHub CLI
buoc "3/7 Công cụ GitHub"
if command -v gh >/dev/null 2>&1; then
  xong "Đã có $(gh --version | head -1)"
elif command -v brew >/dev/null 2>&1; then
  lam brew install gh || dung "Cài công cụ GitHub không thành công."
  xong "Đã cài qua Homebrew"
else
  ARCH=$(uname -m); [ "$ARCH" = "x86_64" ] && ARCH=amd64
  if [ $THU -eq 1 ]; then
    echo "  (thử) tải gh bản mới nhất cho macOS_$ARCH vào ~/.local/share/gh"
  else
    URL=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest \
      | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const a=JSON.parse(s).assets.map(x=>x.browser_download_url);console.log(a.find(u=>/macOS_$ARCH\.zip$/.test(u))||a.find(u=>/macOS_universal\.zip$/.test(u))||'')})")
    [ -n "$URL" ] || dung "Không tìm được bản công cụ GitHub phù hợp."
    TMP=$(mktemp -d)
    curl -fsSL "$URL" -o "$TMP/gh.zip" && unzip -q "$TMP/gh.zip" -d "$TMP" || dung "Tải công cụ GitHub không thành công."
    rm -rf "$HOME/.local/share/gh" && mkdir -p "$HOME/.local/share" && mv "$TMP"/gh_*/ "$HOME/.local/share/gh"
    ln -sf "$HOME/.local/share/gh/bin/gh" "$HOME/.local/bin/gh"
  fi
  xong "Đã cài"
fi

# 4. Đăng nhập GitHub
buoc "4/7 Đăng nhập GitHub"
if [ $THU -eq 0 ] && gh auth status >/dev/null 2>&1; then
  xong "Đã đăng nhập: $(gh api user --jq .login 2>/dev/null)"
else
  echo "  Sắp hiện một ${B}mã 8 ký tự${R}. Bấm ${B}Enter${R} để mở trình duyệt, đăng nhập GitHub,"
  echo "  dán mã đó vào rồi bấm ${B}Authorize${R}. Xong quay lại cửa sổ này."
  if [ $THU -eq 1 ]; then echo "  (thử) gh auth login --web"; else
    gh auth login --hostname github.com --git-protocol https --web || dung "Đăng nhập GitHub không thành công. Chạy lại file cài đặt để thử lại."
  fi
fi
lam gh auth setup-git
if [ $THU -eq 0 ] && ! gh repo view "$REPO" >/dev/null 2>&1; then
  dung "Tài khoản GitHub \"$(gh api user --jq .login 2>/dev/null)\" chưa có quyền vào website. Gửi tên tài khoản này cho bên kỹ thuật để được mời, nhận lời mời trong email, rồi chạy lại file cài đặt."
fi
xong "Có quyền vào website"

# 5. Lấy website về máy
buoc "5/7 Lấy website về máy"
if [ -d "$THU_MUC/.git" ]; then
  lam git -C "$THU_MUC" pull --ff-only || canh_bao "Không cập nhật được bản mới nhất (có thể đang có việc dở) — không sao, Claude sẽ xử lý."
  xong "Đã có ở $THU_MUC"
else
  mkdir -p "$(dirname "$THU_MUC")"
  lam gh repo clone "$REPO" "$THU_MUC" || dung "Không lấy được website về máy."
  xong "Đã lưu ở $THU_MUC"
fi
if [ $THU -eq 1 ]; then echo "  (thử) npm install trong $THU_MUC"; else
  (cd "$THU_MUC" && npm install >> "$LOG" 2>&1) || dung "Cài thư viện của website không thành công."
fi
xong "Đã cài thư viện"

# 6. Claude Code + bộ hướng dẫn sua-web
buoc "6/7 Claude Code và bộ hướng dẫn sửa website"
if command -v claude >/dev/null 2>&1; then
  xong "Đã có Claude Code $(claude --version 2>/dev/null | head -1)"
else
  lam bash -c "curl -fsSL https://claude.ai/install.sh | bash" || dung "Cài Claude Code không thành công."
  xong "Đã cài Claude Code"
fi
lam claude plugin marketplace add "$MARKETPLACE" || canh_bao "Kho hướng dẫn đã có sẵn"
lam claude plugin install "$PLUGIN" --scope user || dung "Cài bộ hướng dẫn sửa website không thành công."
xong "Đã cài bộ hướng dẫn (tự cập nhật về sau)"

# 7. App Claude + lối tắt
buoc "7/7 App Claude và lối tắt trên màn hình"
if [ -d "/Applications/Claude.app" ] || [ -d "$HOME/Applications/Claude.app" ]; then
  xong "Đã có app Claude"
else
  echo "  Chưa có app Claude. Mình mở trang tải về: tải bản cho Mac, mở file vừa tải,"
  echo "  kéo biểu tượng Claude vào thư mục Applications, mở app và đăng nhập tài khoản Claude."
  lam open "https://claude.ai/download"
  if [ $THU -eq 0 ]; then
    read -r -p "  Cài và đăng nhập xong thì bấm Enter để tiếp tục. " _
    [ -d "/Applications/Claude.app" ] || [ -d "$HOME/Applications/Claude.app" ] || canh_bao "Chưa thấy app Claude trong Applications; lối tắt vẫn được tạo."
  fi
fi
CLAUDE_BIN=$(command -v claude || echo "$HOME/.local/bin/claude")
if [ $THU -eq 1 ]; then echo "  (thử) tạo lối tắt: $LOI_TAT"; else
  rm -rf "$LOI_TAT"
  osacompile -o "$LOI_TAT" -e "do shell script \"cd \" & quoted form of \"$THU_MUC\" & \" && \" & quoted form of \"$CLAUDE_BIN\" & \" --desktop > /dev/null 2>&1 &\"" \
    >> "$LOG" 2>&1 || dung "Không tạo được lối tắt."
fi
xong "Đã tạo lối tắt \"Sửa website $TEN\" trên màn hình"

echo
echo "${X}${B}Xong! Máy đã sẵn sàng.${R}"
echo "Từ giờ mỗi lần muốn sửa website:"
echo "  1. Bấm đúp ${B}Sửa website $TEN${R} trên màn hình."
echo "  2. Lần đầu app hỏi có tin cậy thư mục không → bấm ${B}Trust${R}."
echo "  3. Gõ ${B}chào${R}. Claude sẽ hỏi bạn muốn đổi gì."
echo
if [ $THU -eq 0 ]; then
  read -r -p "Bấm Enter để mở luôn bây giờ (hoặc đóng cửa sổ này). " _
  open "$LOI_TAT"
fi
