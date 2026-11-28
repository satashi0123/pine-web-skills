#!/usr/bin/env node
// Liệt kê ảnh mới nhất trên máy (Tải về, Màn hình nền, Ảnh) để khách bấm chọn thay vì phải tự tìm đường dẫn.
// Dùng: node anh-moi-nhat.mjs [số lượng, mặc định 5] [--thu-muc <đường dẫn>]
import { readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { extname, join } from 'node:path';

const args = process.argv.slice(2);
const soLuong = Number(args.find((a) => /^\d+$/.test(a)) ?? 5);
const iThuMuc = args.indexOf('--thu-muc');
const home = homedir();
const thuMuc = iThuMuc >= 0
  ? [args[iThuMuc + 1].replace(/^~/, home)]
  : ['Downloads', 'Desktop', 'Pictures'].map((d) => join(home, d));

const DUOI = new Set(['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.gif', '.avif', '.tif', '.tiff']);
const anh = [];
for (const dir of thuMuc) {
  let ten;
  try { ten = readdirSync(dir); } catch { continue; }
  for (const f of ten) {
    if (f.startsWith('.') || !DUOI.has(extname(f).toLowerCase())) continue;
    try {
      const s = statSync(join(dir, f));
      if (s.isFile()) anh.push({ path: join(dir, f), mtime: s.mtimeMs, kb: Math.round(s.size / 1024) });
    } catch {}
  }
}

anh.sort((a, b) => b.mtime - a.mtime);
if (!anh.length) {
  console.log('Không thấy ảnh nào trong ' + thuMuc.join(', '));
  process.exit(0);
}
const ngay = (ms) => new Date(ms).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
for (const a of anh.slice(0, soLuong)) {
  const canDoi = /\.(heic|heif|tiff?)$/i.test(a.path) ? ' (định dạng iPhone/máy ảnh, có thể cần đổi sang JPG trước)' : '';
  console.log(`${a.path} | ${a.kb >= 1024 ? (a.kb / 1024).toFixed(1) + ' MB' : a.kb + ' KB'} | ${ngay(a.mtime)}${canDoi}`);
}
