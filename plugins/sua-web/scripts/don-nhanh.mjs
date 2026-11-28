#!/usr/bin/env node
// Dọn bản nháp (nhánh) đã đăng xong. Chỉ xóa nhánh chắc chắn an toàn:
//   - có bản đề xuất (PR) đã đăng, và đầu nhánh trên máy trùng đúng bản đã đăng (không mất việc chưa gửi), hoặc
//   - nhánh trên GitHub đã bị xóa và toàn bộ nội dung đã nằm trong main.
// Không bao giờ đụng nhánh chính, nhánh có việc chưa gửi, hay nhánh chưa có PR.
// Dùng: node don-nhanh.mjs [--xem]   (--xem: chỉ liệt kê, không xóa). Nhánh chính lấy từ .claude/sua-web.json (mặc định main).
import { execFileSync } from 'node:child_process';
import { docCauHinh } from './cau-hinh.mjs';

const MAIN = docCauHinh()?.nhanhChinh ?? 'main';

const dryRun = process.argv.includes('--xem');
const run = (cmd, args) =>
  execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const tryRun = (cmd, args) => {
  try { return run(cmd, args); } catch { return null; }
};

const hasGh = tryRun('gh', ['auth', 'status']) !== null;
tryRun('git', ['fetch', '--prune', 'origin']);

const current = run('git', ['branch', '--show-current']);
const dirty = run('git', ['status', '--porcelain']) !== '';
const branches = run('git', ['for-each-ref', '--format=%(refname:short)|%(upstream:track)', 'refs/heads'])
  .split('\n').filter(Boolean).map((l) => l.split('|'))
  .filter(([name]) => name !== MAIN);

const remove = [];
const keep = [];

for (const [name, track] of branches) {
  const tip = run('git', ['rev-parse', name]);
  const mergedPr = hasGh
    ? JSON.parse(tryRun('gh', ['pr', 'list', '--head', name, '--state', 'merged', '--json', 'number,headRefOid']) || '[]')
    : [];
  const prDone = mergedPr.some((p) => p.headRefOid === tip);
  const remoteGone = track.includes('gone');
  const inMain = tryRun('git', ['merge-base', '--is-ancestor', tip, `origin/${MAIN}`]) !== null;

  if (prDone || (remoteGone && inMain)) remove.push(name);
  else if (mergedPr.length) keep.push([name, 'đã đăng nhưng trên máy còn thay đổi mới chưa gửi']);
  else keep.push([name, 'chưa đăng lên trang thật']);
}

if (remove.includes(current)) {
  if (dryRun) {
    console.log(`(Sẽ chuyển từ "${current}" về ${MAIN} để xóa)`);
  } else if (dirty) {
    keep.push([current, 'đã đăng nhưng đang có thay đổi dở, chưa chuyển được']);
    remove.splice(remove.indexOf(current), 1);
  } else {
    run('git', ['switch', MAIN]);
    tryRun('git', ['pull', '--ff-only']);
  }
}

for (const name of remove) {
  if (!dryRun) run('git', ['branch', '-D', name]);
  console.log(`${dryRun ? '🧹 sẽ xóa' : '🧹 đã xóa'}: ${name}`);
}
for (const [name, why] of keep) console.log(`⏭  giữ lại: ${name} (${why})`);
if (!remove.length && !keep.length) console.log('Không có bản nháp nào cần dọn.');
if (!hasGh) console.log('⚠️  Chưa đăng nhập GitHub CLI nên chỉ nhận ra được nhánh đã xóa trên GitHub.');
