# Cài máy Windows để khách sửa website bằng Claude. Được gọi từ file "Cài đặt sửa website - <tên>.cmd" của từng khách.
#   cai-dat-windows.ps1 -Repo <chủ/repo> -Ten "<Tên website>" [-Thu]
# -Thu: chỉ in ra sẽ làm gì. Chạy lại nhiều lần vẫn an toàn. winget có thể hiện hộp xin quyền admin (UAC): bấm Yes.
param(
  [Parameter(Mandatory = $true)][string]$Repo,
  [Parameter(Mandatory = $true)][string]$Ten,
  [switch]$Thu
)
$ErrorActionPreference = 'Continue'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$Marketplace = 'satashi0123/pine-web-skills'
$Plugin = 'sua-web@pine-web'
$ThuMuc = Join-Path $HOME ("Website\" + ($Repo.Split('/')[-1]))
$Log = Join-Path $env:LOCALAPPDATA 'sua-web-cai-dat.log'
"---- $(Get-Date) $Repo" | Add-Content $Log

function Buoc($t) { Write-Host ""; Write-Host "> $t" -ForegroundColor White; "== $t" | Add-Content $Log }
function Xong($t) { Write-Host "  OK  $t" -ForegroundColor Green }
function CanhBao($t) { Write-Host "  !   $t" -ForegroundColor Yellow }
function Dung($t) {
  Write-Host ""; Write-Host "LOI: $t" -ForegroundColor Red
  Write-Host "  Chup man hinh cua so nay gui ben ky thuat. Nhat ky: $Log"
  Read-Host "Bam Enter de dong" | Out-Null; exit 1
}
function Lam([string]$mota, [scriptblock]$viec) {
  "  > $mota" | Add-Content $Log
  if ($Thu) { Write-Host "  (thu) $mota"; return $true }
  & $viec *>> $Log
  return ($LASTEXITCODE -eq 0 -or $null -eq $LASTEXITCODE)
}
function NapLaiPath {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
              [Environment]::GetEnvironmentVariable('Path', 'User') + ';' + (Join-Path $HOME '.local\bin')
}
function Co($lenh) { [bool](Get-Command $lenh -ErrorAction SilentlyContinue) }
function CaiWinget($id, $ten) {
  if (-not (Co 'winget')) { Dung "May chua co winget (App Installer). Cai 'App Installer' tu Microsoft Store roi chay lai." }
  $ok = Lam "winget install $id" { winget install --id $id -e --silent --accept-package-agreements --accept-source-agreements }
  NapLaiPath
  if (-not $ok) { CanhBao "winget bao loi khi cai $ten (co the da co san)" }
}

Clear-Host
Write-Host "Cai dat may de sua website $Ten" -ForegroundColor White
Write-Host "Mat khoang 5-15 phut. Neu Windows hoi 'cho phep thay doi may' thi bam Yes."
if ($Thu) { Write-Host "(Che do thu: chi in ra, khong cai gi)" -ForegroundColor Yellow }
NapLaiPath

Buoc '1/7 Git'
if (Co 'git') { Xong 'Da co' } else { CaiWinget 'Git.Git' 'Git'; Xong 'Da cai' }

Buoc '2/7 Node.js'
$nodeMajor = 0
if (Co 'node') { $nodeMajor = [int]((node -v) -replace '^v(\d+).*', '$1') }
if ($nodeMajor -ge 22) { Xong "Da co Node $(node -v)" } else { CaiWinget 'OpenJS.NodeJS.LTS' 'Node.js'; Xong 'Da cai' }

Buoc '3/7 Cong cu GitHub'
if (Co 'gh') { Xong 'Da co' } else { CaiWinget 'GitHub.cli' 'GitHub CLI'; Xong 'Da cai' }

Buoc '4/7 Dang nhap GitHub'
if (-not $Thu) { gh auth status *> $null }
if (-not $Thu -and $LASTEXITCODE -eq 0) { Xong "Da dang nhap: $(gh api user --jq .login)" } else {
  Write-Host "  Sap hien mot MA 8 KY TU. Bam Enter de mo trinh duyet, dang nhap GitHub, dan ma vao roi bam Authorize."
  if ($Thu) { Write-Host '  (thu) gh auth login --web' } else {
    gh auth login --hostname github.com --git-protocol https --web
    if ($LASTEXITCODE -ne 0) { Dung 'Dang nhap GitHub khong thanh cong. Chay lai file cai dat de thu lai.' }
  }
}
Lam 'gh auth setup-git' { gh auth setup-git } | Out-Null
if (-not $Thu) {
  gh repo view $Repo *> $null
  if ($LASTEXITCODE -ne 0) { Dung "Tai khoan GitHub '$(gh api user --jq .login)' chua co quyen vao website. Gui ten tai khoan nay cho ben ky thuat de duoc moi, nhan loi moi trong email, roi chay lai." }
}
Xong 'Co quyen vao website'

Buoc '5/7 Lay website ve may'
if (Test-Path (Join-Path $ThuMuc '.git')) {
  if (-not (Lam 'git pull' { git -C $ThuMuc pull --ff-only })) { CanhBao 'Khong cap nhat duoc ban moi nhat - khong sao, Claude se xu ly.' }
  Xong "Da co o $ThuMuc"
} else {
  New-Item -ItemType Directory -Force -Path (Split-Path $ThuMuc) | Out-Null
  if (-not (Lam "gh repo clone $Repo" { gh repo clone $Repo $ThuMuc })) { Dung 'Khong lay duoc website ve may.' }
  Xong "Da luu o $ThuMuc"
}
if (-not (Lam 'npm install' { Push-Location $ThuMuc; npm install; Pop-Location })) { Dung 'Cai thu vien cua website khong thanh cong.' }
Xong 'Da cai thu vien'

Buoc '6/7 Claude Code va bo huong dan sua website'
if (Co 'claude') { Xong 'Da co Claude Code' } else {
  if (-not (Lam 'cai Claude Code' { Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression })) { Dung 'Cai Claude Code khong thanh cong.' }
  NapLaiPath; Xong 'Da cai Claude Code'
}
Lam "claude plugin marketplace add $Marketplace" { claude plugin marketplace add $Marketplace } | Out-Null
if (-not (Lam "claude plugin install $Plugin" { claude plugin install $Plugin --scope user })) { Dung 'Cai bo huong dan sua website khong thanh cong.' }
Xong 'Da cai bo huong dan (tu cap nhat ve sau)'

Buoc '7/7 App Claude va loi tat tren man hinh'
$coApp = (Test-Path "$env:LOCALAPPDATA\AnthropicClaude") -or (Test-Path "$env:LOCALAPPDATA\Programs\Claude") -or
         [bool](Get-StartApps -ErrorAction SilentlyContinue | Where-Object { $_.Name -eq 'Claude' })
if ($coApp) { Xong 'Da co app Claude' } else {
  Write-Host '  Chua co app Claude. Minh mo trang tai ve: tai ban cho Windows, cai dat, mo app va dang nhap.'
  if (-not $Thu) { Start-Process 'https://claude.ai/download'; Read-Host '  Cai va dang nhap xong thi bam Enter de tiep tuc' | Out-Null }
}
$claudeExe = (Get-Command claude -ErrorAction SilentlyContinue).Source
if (-not $claudeExe) { $claudeExe = Join-Path $HOME '.local\bin\claude.exe' }
$loiTat = Join-Path ([Environment]::GetFolderPath('Desktop')) "Sua website $Ten.lnk"
if ($Thu) { Write-Host "  (thu) tao loi tat: $loiTat" } else {
  $s = (New-Object -ComObject WScript.Shell).CreateShortcut($loiTat)
  $s.TargetPath = $claudeExe; $s.Arguments = '--desktop'; $s.WorkingDirectory = $ThuMuc; $s.WindowStyle = 7
  $s.Description = "Mo Claude de sua website $Ten"; $s.Save()
}
Xong "Da tao loi tat 'Sua website $Ten' tren man hinh"

Write-Host ""
Write-Host 'Xong! May da san sang.' -ForegroundColor Green
Write-Host "Moi lan muon sua website: bam dup 'Sua website $Ten' tren man hinh, lan dau bam Trust, roi go 'chao'."
if (-not $Thu) { Read-Host 'Bam Enter de mo luon bay gio' | Out-Null; Start-Process $loiTat }
