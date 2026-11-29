#!/usr/bin/env node
// Hook SessionStart. Dự án không có .claude/sua-web.json → im lặng (plugin có thể bật ở phạm vi người dùng).
// 1. Nạp cấu hình website + việc còn dở (bản nháp chưa gửi, bản đề xuất chưa đăng) vào ngữ cảnh của Claude.
// 2. Plugin vừa lên phiên bản mới so với lần trước ở dự án này → đưa ghi chú thay đổi để Claude báo người dùng 1 lần.
// Không bao giờ làm hỏng phiên: mọi lỗi đều bỏ qua.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { docCauHinh, thuMucDuAn } from './cau-hinh.mjs';

const goc = process.env.CLAUDE_PLUGIN_ROOT ?? join(import.meta.dirname, '..');
const duAn = thuMucDuAn();
const thu = (fn, md) => { try { return fn(); } catch { return md; } };
const chay = (cmd, ...a) => thu(
  () => execFileSync(cmd, a, { cwd: duAn, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 8000 }).trim(),
  '',
);

const cauHinh = thu(() => docCauHinh(duAn), null);
if (!cauHinh) process.exit(0);

const phienBan = thu(() => JSON.parse(readFileSync(join(goc, '.claude-plugin', 'plugin.json'), 'utf8')).version, '?');
const MAIN = cauHinh.nhanhChinh;
const dong = [
  `# Website "${cauHinh.ten}" dùng plugin sua-web v${phienBan}`,
  '- Khách được hướng dẫn gõ "hi" để bắt đầu. Tin nhắn đầu tiên của phiên ("hi" hay bất cứ câu nào) → làm theo skill `sua-web:bat-dau`; nếu tin nhắn đầu đã nói rõ muốn đổi gì thì vẫn chuẩn bị máy + mở xem thử, rồi làm luôn việc đó thay vì hỏi menu.',
  '- Mọi yêu cầu sửa nội dung / gửi / đăng / bỏ thay đổi → làm theo skill `sua-web:sua-web` (quy trình, cách nói chuyện, an toàn).',
  '- Phần riêng của website này (sửa ở file nào, vùng khóa, quy tắc nội dung riêng) nằm trong CLAUDE.md của dự án; CLAUDE.md thắng nếu khác skill.',
  `- Cấu hình: ${JSON.stringify(cauHinh)}`,
];

// ---- Việc còn dở ----
const hienTai = chay('git', 'branch', '--show-current');
const fileDo = chay('git', 'status', '--porcelain').split('\n').filter(Boolean).map((l) => l.slice(3));
const prMo = thu(() => JSON.parse(chay('gh', 'pr', 'list', '--state', 'open', '--author', '@me',
  '--json', 'number,headRefName,title,url') || '[]'), []);
const nhanh = chay('git', 'for-each-ref', '--format=%(refname:short)', 'refs/heads').split('\n')
  .filter((n) => n && n !== MAIN);

const viecDo = [];
for (const n of nhanh) {
  const truoc = Number(chay('git', 'rev-list', '--count', `origin/${MAIN}..${n}`) || 0);
  const pr = prMo.find((p) => p.headRefName === n);
  const chuaDay = Number(chay('git', 'rev-list', '--count', `origin/${n}..${n}`) || (pr ? 0 : truoc));
  const laHienTai = n === hienTai;
  if (!truoc && !(laHienTai && fileDo.length)) continue; // nhánh rỗng hoặc đã đăng xong
  const lanCuoi = chay('git', 'log', '-1', '--format=%cr', n);
  const trangThai = pr
    ? `đã có bản xem thử (PR #${pr.number} "${pr.title}") nhưng chưa đưa lên website${chuaDay ? `; còn ${chuaDay} lần lưu chưa đưa vào bản xem thử` : ''}`
    : truoc ? `${truoc} lần lưu, chưa làm bản xem thử` : 'chưa lưu lần nào';
  viecDo.push(`  - bản nháp \`${n}\`${laHienTai ? ' (đang mở)' : ''}: ${trangThai}; sửa lần cuối ${lanCuoi || '?'}`
    + (laHienTai && fileDo.length ? `; ${fileDo.length} file sửa chưa lưu: ${fileDo.slice(0, 5).join(', ')}` : ''));
}
if (hienTai === MAIN && fileDo.length) {
  viecDo.push(`  - đang ở nhánh chính với ${fileDo.length} file sửa chưa lưu: ${fileDo.slice(0, 5).join(', ')} (phải chuyển sang bản nháp mới trước khi lưu)`);
}
dong.push(`- Đang ở nhánh \`${hienTai || '?'}\`.`);
if (viecDo.length) {
  dong.push(
    '- **Việc còn dở** (trong lời chào, hỏi người dùng muốn làm gì với phần đó bằng nút bấm, tả theo nội dung thay đổi chứ không đọc tên nhánh hay số PR):',
    ...viecDo,
  );
} else {
  dong.push('- Không có việc dở.');
}

// ---- Báo cập nhật plugin ----
const dataDir = process.env.CLAUDE_PLUGIN_DATA;
if (dataDir) {
  const fileNho = join(dataDir, 'da-bao-phien-ban.json');
  const nho = thu(() => JSON.parse(readFileSync(fileNho, 'utf8')), {});
  const truoc = nho[duAn];
  if (truoc && truoc !== phienBan) {
    const log = thu(() => readFileSync(join(goc, 'CHANGELOG.md'), 'utf8'), '');
    const muc = log.split(/^## /m).find((m) => m.startsWith(phienBan));
    dong.push(
      '',
      `## Skill vừa được cập nhật: v${truoc} → v${phienBan}`,
      'Trong lời chào đầu phiên, báo người dùng 1 câu bằng lời thường về điểm mới có ích cho họ (bỏ chi tiết kỹ thuật). Chỉ báo lần này.',
      muc ? `## ${muc.trim()}` : '',
    );
  }
  if (truoc !== phienBan) {
    nho[duAn] = phienBan;
    thu(() => { mkdirSync(dataDir, { recursive: true }); writeFileSync(fileNho, JSON.stringify(nho, null, 2)); });
  }
}

process.stdout.write(
  JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: dong.join('\n') } }),
);
