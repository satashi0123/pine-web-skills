#!/usr/bin/env node
// Hook SessionStart: chỉ chạy ở dự án đã bật plugin sua-web.
// 1. Nạp cấu hình website (.claude/sua-web.json) + tình trạng bản nháp vào ngữ cảnh của Claude.
// 2. Plugin vừa lên phiên bản mới so với lần trước ở dự án này → đưa phần ghi chú thay đổi để Claude báo người dùng 1 lần.
// Không bao giờ làm hỏng phiên: mọi lỗi đều bỏ qua.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { docCauHinh, thuMucDuAn } from './cau-hinh.mjs';

const goc = process.env.CLAUDE_PLUGIN_ROOT ?? join(import.meta.dirname, '..');
const duAn = thuMucDuAn();
const thu = (fn, md) => { try { return fn(); } catch { return md; } };
const git = (...a) => thu(() => execFileSync('git', a, { cwd: duAn, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(), '');

const phienBan = thu(() => JSON.parse(readFileSync(join(goc, '.claude-plugin', 'plugin.json'), 'utf8')).version, '?');
const cauHinh = thu(() => docCauHinh(duAn), null);
const dong = [];

if (!cauHinh) {
  dong.push(
    `Plugin sua-web v${phienBan} đang bật nhưng dự án chưa có .claude/sua-web.json.`,
    'Nếu đây là website khách cần sửa bằng lời nói thường: người phụ trách kỹ thuật chạy /sua-web:khoi-tao để thiết lập. Không tự tạo khi chưa được yêu cầu.',
  );
} else {
  const nhanh = git('branch', '--show-current');
  const soFileDo = git('status', '--porcelain').split('\n').filter(Boolean).length;
  dong.push(
    `# Website "${cauHinh.ten}" dùng plugin sua-web v${phienBan}`,
    '- Tin nhắn đầu tiên của phiên (kể cả "hi", "chào") → làm theo skill `sua-web:bat-dau`.',
    '- Mọi yêu cầu sửa nội dung / gửi / đăng / bỏ thay đổi → làm theo skill `sua-web:sua-web` (quy trình, cách nói chuyện, an toàn).',
    '- Phần riêng của website này (sửa ở file nào, vùng khóa, quy tắc nội dung riêng) nằm trong CLAUDE.md của dự án; CLAUDE.md thắng nếu khác skill.',
    `- Cấu hình: ${JSON.stringify(cauHinh)}`,
    `- Hiện đang ở nhánh \`${nhanh || '?'}\`, ${soFileDo ? `${soFileDo} file có thay đổi chưa lưu` : 'không có thay đổi chưa lưu'}.`,
  );
}

// Báo cập nhật: nhớ phiên bản đã báo theo từng dự án, trong thư mục dữ liệu bền của plugin.
const dataDir = process.env.CLAUDE_PLUGIN_DATA;
if (dataDir && cauHinh) {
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
