#!/usr/bin/env node
// Tạo bộ file cài đặt bấm đúp cho một website khách (gửi cho khách qua Zalo / email / Drive).
// Dùng: node tao-file-cai-dat.mjs --repo <chủ/repo> --ten "<Tên website>" [--ra <thư mục>] [--nhanh main]
// Mặc định đọc repo từ `git remote` và tên từ .claude/sua-web.json của thư mục hiện tại.
//
// File của khách chỉ là "vỏ mỏng": tải phần cài đặt chính (cai-dat/cai-dat-mac.sh, cai-dat-windows.ps1) từ kho plugin
// mỗi lần chạy, nên sửa cách cài trong kho plugin là mọi khách đều dùng bản mới, không phải gửi lại file.
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { docCauHinh } from './cau-hinh.mjs';

const KHO = 'satashi0123/pine-web-skills';
const args = process.argv.slice(2);
const lay = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined; };

const tuRemote = () => {
  try {
    const url = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8' }).trim();
    return url.match(/github\.com[:/](.+?)(\.git)?$/)?.[1];
  } catch { return undefined; }
};
const repo = lay('repo') ?? tuRemote();
const ten = lay('ten') ?? docCauHinh()?.ten;
const nhanh = lay('nhanh') ?? 'main';
if (!repo || !/^[\w.-]+\/[\w.-]+$/.test(repo) || !ten) {
  console.error('Dùng: node tao-file-cai-dat.mjs --repo <chủ/repo> --ten "<Tên website>" [--ra <thư mục>]');
  process.exit(1);
}
if (/['"`$\\]/.test(ten)) { console.error('Tên website không được chứa dấu nháy, $, \\ hoặc `'); process.exit(1); }

const slug = repo.split('/')[1];
const ra = resolve(lay('ra') ?? `bo-cai-dat-${slug}`);
mkdirSync(ra, { recursive: true });
const goc = `https://raw.githubusercontent.com/${KHO}/${nhanh}/plugins/sua-web/cai-dat`;

const tenMac = `Cài đặt sửa website - ${ten}.command`;
const mac = `#!/bin/bash
# Bấm đúp để cài máy Mac sửa website ${ten}. Chạy lại nhiều lần vẫn an toàn.
F=$(mktemp -t sua-web-cai-dat)
if ! curl -fsSL "${goc}/cai-dat-mac.sh" -o "$F"; then
  echo "Không tải được bộ cài. Kiểm tra mạng rồi bấm đúp lại file này."; read -r -p "Bấm Enter để đóng." _; exit 1
fi
bash "$F" --repo '${repo}' --ten '${ten}' "$@"
rm -f "$F"
`;
writeFileSync(join(ra, tenMac), mac);
chmodSync(join(ra, tenMac), 0o755);

const tenWin = `Cai dat sua website - ${ten.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')}.cmd`;
const win = [
  '@echo off',
  'chcp 65001 >nul',
  `rem Bam dup de cai may Windows sua website. Chay lai nhieu lan van an toan.`,
  `powershell -NoProfile -ExecutionPolicy Bypass -Command "$f = Join-Path $env:TEMP 'sua-web-cai-dat.ps1'; try { Invoke-WebRequest -UseBasicParsing '${goc}/cai-dat-windows.ps1' -OutFile $f } catch { Write-Host 'Khong tai duoc bo cai. Kiem tra mang roi bam dup lai.'; exit 1 }; & $f -Repo '${repo}' -Ten '${ten.replace(/'/g, "''")}'"`,
  'pause',
  '',
].join('\r\n');
writeFileSync(join(ra, tenWin), win);

writeFileSync(join(ra, 'Đọc trước.txt'), `Cài máy để sửa website ${ten}

Máy Mac: bấm đúp "${tenMac}".
  Nếu máy báo "không mở được vì đến từ nhà phát triển không xác định":
  bấm chuột phải vào file → Mở → Mở. (Chỉ lần đầu.)

Máy Windows: bấm đúp "${tenWin}".
  Nếu hiện "Windows protected your PC": bấm More info → Run anyway.
  Nếu Windows hỏi cho phép thay đổi máy: bấm Yes.

Cửa sổ cài đặt sẽ hướng dẫn từng bước (khoảng 5–15 phút). Bạn cần:
  - tài khoản GitHub đã được bên kỹ thuật mời vào website,
  - tài khoản Claude (gói Pro trở lên).

Xong sẽ có biểu tượng "Sửa website ${ten}" trên màn hình. Bấm đúp, gõ "chào", rồi nói muốn đổi gì.
`);

// File .zip cho Mac giữ được quyền chạy của file .command khi gửi qua Zalo / email.
const zip = join(resolve(ra, '..'), `${slug}-cai-dat.zip`);
if (process.platform === 'darwin') {
  rmSync(zip, { force: true });
  try { execFileSync('ditto', ['-c', '-k', '--keepParent', ra, zip]); } catch {}
}

console.log(`Đã tạo bộ cài đặt cho "${ten}" (${repo}) ở: ${ra}`);
console.log(`  - ${tenMac}\n  - ${tenWin}\n  - Đọc trước.txt`);
if (existsSync(zip)) console.log(`Gửi khách file nén: ${zip}`);
