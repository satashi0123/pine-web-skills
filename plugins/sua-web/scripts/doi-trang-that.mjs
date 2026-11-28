#!/usr/bin/env node
// Sau khi đăng: đợi tới khi trang thật hiện đúng nội dung mới, để Claude chỉ báo "Xong" khi khách thấy được thật.
// Dùng: node doi-trang-that.mjs <url trang> "<đoạn chữ mới phải xuất hiện>" [--phut 10]
// Thoát 0 khi thấy chữ; thoát 1 khi hết giờ (in trạng thái cuối để Claude báo lại).
const [url, chu, ...rest] = process.argv.slice(2);
if (!url || !chu) {
  console.error('Dùng: node doi-trang-that.mjs <url> "<đoạn chữ mới>" [--phut 10]');
  process.exit(2);
}
const iPhut = rest.indexOf('--phut');
const phut = iPhut >= 0 ? Number(rest[iPhut + 1]) : 10;
const hetGio = Date.now() + phut * 60_000;

// So khớp không phân biệt khoảng trắng / thực thể HTML đơn giản, vì chữ trong HTML hay bị xuống dòng hoặc mã hoá.
const chuan = (s) => s
  .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, ' ').toLowerCase();
const can = chuan(chu);

let lan = 0;
let cuoi = '';
while (Date.now() < hetGio) {
  lan++;
  try {
    const r = await fetch(`${url}${url.includes('?') ? '&' : '?'}_kt=${Date.now()}`, {
      headers: { 'cache-control': 'no-cache' },
      signal: AbortSignal.timeout(15000),
    });
    const html = await r.text();
    if (r.ok && chuan(html).includes(can)) {
      console.log(`✅ Trang thật đã cập nhật (lần thử ${lan}): ${url}`);
      process.exit(0);
    }
    cuoi = `HTTP ${r.status}, chưa thấy nội dung mới`;
  } catch (e) {
    cuoi = `không mở được trang (${e.name})`;
  }
  await new Promise((ok) => setTimeout(ok, 20_000));
}
console.log(`⏳ Sau ${phut} phút vẫn ${cuoi}: ${url}`);
process.exit(1);
