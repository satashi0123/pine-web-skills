#!/usr/bin/env node
// Kiểm tra một lượt máy đã sẵn sàng sửa website chưa, in kết quả ngắn để Claude đọc (đỡ chạy từng lệnh).
// Dùng: node kiem-tra-may.mjs   (chạy ở thư mục gốc dự án)
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { docCauHinh, thuMucDuAn } from './cau-hinh.mjs';

const duAn = thuMucDuAn();
const chay = (cmd, args) => {
  try {
    return execFileSync(cmd, args, { cwd: duAn, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 10000 }).trim();
  } catch (e) {
    return e.code === 'ENOENT' ? null : `${e.stdout ?? ''}${e.stderr ?? ''}`.trim() || 'lỗi';
  }
};
const ok = (dieuKien, ten, chiTiet) => console.log(`${dieuKien ? '✅' : '❌'} ${ten}: ${chiTiet}`);

const cauHinh = docCauHinh(duAn);
ok(!!cauHinh, 'cấu hình sua-web', cauHinh ? `.claude/sua-web.json (${cauHinh.ten})` : 'chưa có .claude/sua-web.json');

const git = chay('git', ['--version']);
ok(!!git, 'git', git ?? 'chưa cài');

const node = process.version;
const canNode = existsSync(join(duAn, '.nvmrc')) ? readFileSync(join(duAn, '.nvmrc'), 'utf8').trim() : '';
const major = Number(node.slice(1).split('.')[0]);
ok(!canNode || major >= Number(canNode.replace(/^v/, '').split('.')[0]), 'node', `${node}${canNode ? ` (dự án cần ${canNode})` : ''}`);

const gh = chay('gh', ['--version']);
ok(!!gh, 'gh', gh ? gh.split('\n')[0] : 'chưa cài');
if (gh) {
  const auth = chay('gh', ['auth', 'status']);
  ok(/Logged in|Đã đăng nhập/i.test(auth ?? ''), 'gh đăng nhập', (auth ?? '').split('\n').find((l) => /account|Logged/i.test(l))?.trim() ?? 'chưa đăng nhập');
}

const nm = join(duAn, 'node_modules');
const lock = join(duAn, 'package-lock.json');
const daCai = existsSync(nm);
const cu = daCai && existsSync(lock) && existsSync(join(nm, '.package-lock.json'))
  && statSync(lock).mtimeMs > statSync(join(nm, '.package-lock.json')).mtimeMs + 1000;
ok(daCai && !cu, 'thư viện dự án', !daCai ? 'chưa cài → npm install' : cu ? 'package-lock.json mới đổi → npm install' : 'đã cài');

const cong = cauHinh?.preview?.cong ?? 4321;
let chayRoi = false;
try {
  const r = await fetch(`http://localhost:${cong}/`, { signal: AbortSignal.timeout(2000) });
  chayRoi = r.status < 500;
} catch {}
ok(chayRoi, 'server xem thử', chayRoi ? `đang chạy ở http://localhost:${cong}/` : `chưa chạy ở cổng ${cong}`);

const nhanh = chay('git', ['branch', '--show-current']);
const doi = (chay('git', ['status', '--porcelain']) ?? '').split('\n').filter(Boolean).length;
console.log(`ℹ️  nhánh: ${nhanh} · ${doi} file thay đổi chưa lưu`);
