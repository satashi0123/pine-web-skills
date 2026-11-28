#!/usr/bin/env node
/**
 * Thu nhỏ + nén ảnh rồi lưu vào public/ ở định dạng nhẹ nhất cho web. Không đụng file gốc.
 *
 * Dùng:
 *   node toi-uu-anh.mjs ~/Downloads/banner.png --loai hero --ten anh-hero-hoc-vien   (chạy ở thư mục gốc dự án)
 *
 *   --loai  hero (rộng ≤1600px, mặc định) | noidung (≤1000px) | logo (≤600px) | chia-se (đúng 1200×630, JPG)
 *   --ten   tên file đích không đuôi, tiếng Việt không dấu (mặc định: lấy từ tên file gốc)
 *
 * Định dạng: ảnh thường → WebP (nhẹ hơn JPG ~30%, mọi trình duyệt hiện đại đều mở được);
 * logo/ảnh có nền trong suốt → WebP hoặc PNG (bản nào nhẹ hơn), giữ trong suốt; chia-se → JPG vì Facebook/Zalo không đọc WebP.
 * Ảnh xoay theo EXIF, bỏ metadata (vị trí chụp...), nén lại tới khi dưới ngưỡng dung lượng.
 * Dùng `sharp` có sẵn trong node_modules của dự án (đi kèm Astro), không cần cài thêm.
 * Lưu vào thư mục ảnh của dự án (`thuMucAnh` trong .claude/sua-web.json, mặc định public/); nếu dự án khai báo
 * `fileKichThuocAnh` (ví dụ landing/data/anh.json) thì tự ghi thêm { src, width, height } của ảnh mới vào đó.
 */
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, extname, join, resolve } from 'node:path';
import { docCauHinh, thuMucDuAn } from './cau-hinh.mjs';

const DU_AN = thuMucDuAn();
const CAU_HINH = docCauHinh(DU_AN);
let sharp;
try {
  sharp = createRequire(join(DU_AN, 'package.json'))('sharp');
} catch {
  console.error('Không tìm thấy thư viện sharp trong dự án. Chạy npm install ở thư mục dự án rồi thử lại.');
  process.exit(1);
}

const LOAI = {
  hero: { width: 1600, maxKB: 300 },
  noidung: { width: 1000, maxKB: 150 },
  logo: { width: 600, maxKB: 60 },
  'chia-se': { width: 1200, height: 630, maxKB: 300, jpg: true },
};

const [input, ...rest] = process.argv.slice(2);
const opt = Object.fromEntries(
  rest.join(' ').split(/\s*--/).filter(Boolean).map((p) => {
    const [k, ...v] = p.trim().split(/\s+/);
    return [k, v.join(' ')];
  }),
);
const loai = LOAI[opt.loai ?? 'hero'];
if (!input || !loai) {
  console.error('Dùng: node toi-uu-anh.mjs <file ảnh> [--loai hero|noidung|logo|chia-se] [--ten ten-file]');
  process.exit(1);
}

const src = resolve(input.replace(/^~/, process.env.HOME ?? '~'));
const slug = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ten = slug(opt.ten ?? basename(src, extname(src)));

const base = sharp(src, { failOn: 'none' }).rotate();
const resized = base.resize({
  width: loai.width,
  height: loai.height,
  fit: loai.height ? 'cover' : 'inside',
  withoutEnlargement: !loai.height,
});

let quality = 82;
let buf;
for (;;) {
  const img = resized.clone();
  buf = await (loai.jpg ? img.jpeg({ quality, mozjpeg: true }) : img.webp({ quality, effort: 6 })).toBuffer();
  if (buf.length <= loai.maxKB * 1024 || quality <= 50) break;
  quality -= 6;
}
let ext = loai.jpg ? 'jpg' : 'webp';
if (opt.loai === 'logo') {
  // Logo nhỏ nhiều khi PNG bảng màu nhẹ hơn WebP: thử cả hai, giữ bản nhẹ hơn.
  const png = await resized.clone().png({ palette: true, compressionLevel: 9 }).toBuffer();
  if (png.length < buf.length) [buf, ext] = [png, 'png'];
}
const thuMuc = CAU_HINH?.thuMucAnh ?? 'public';
await sharp(buf).toFile(resolve(DU_AN, thuMuc, `${ten}.${ext}`));

const kb = (n) => `${Math.round(n / 1024)} KB`;
const meta = await sharp(buf).metadata();
console.log(`Gốc: ${kb(statSync(src).size)} → Mới: ${kb(buf.length)} (${meta.width}×${meta.height}, ${ext}, chất lượng ${quality})`);
console.log(`Đã lưu: ${thuMuc}/${ten}.${ext}  → dùng trong trang: /${ten}.${ext}`);

const fileJson = CAU_HINH?.fileKichThuocAnh && resolve(DU_AN, CAU_HINH.fileKichThuocAnh);
if (fileJson && existsSync(fileJson)) {
  const ds = JSON.parse(readFileSync(fileJson, 'utf8'));
  ds[ten] = { src: `/${ten}.${ext}`, width: meta.width, height: meta.height };
  writeFileSync(fileJson, JSON.stringify(ds, null, 2) + '\n');
  console.log(`Đã ghi kích thước vào ${CAU_HINH.fileKichThuocAnh} với tên "${ten}"`);
}
if (buf.length > loai.maxKB * 1024) console.warn(`Cảnh báo: vẫn trên ${loai.maxKB} KB, nên thu nhỏ ảnh hoặc chọn ảnh khác.`);
