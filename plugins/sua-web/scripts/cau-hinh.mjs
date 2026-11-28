// Đọc cấu hình riêng của từng website: <dự án>/.claude/sua-web.json (mẫu ở mau/sua-web.json).
// Thiếu trường nào thì lấy giá trị mặc định bên dưới, nên file cấu hình chỉ cần ghi phần khác mặc định.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const MAC_DINH = {
  ten: '',
  trangThat: '',
  nhanhChinh: 'main',
  linkXemThu: '',
  nguoiDungTuDang: true,
  nguoiPhuTrach: 'bên kỹ thuật',
  lenhKiemTra: 'npm run build',
  lenhChayThu: 'npm run dev',
  preview: { cauHinh: 'landing', cong: 4321 },
  thuMucAnh: 'public',
  fileKichThuocAnh: '',
};

export const thuMucDuAn = () => process.env.CLAUDE_PROJECT_DIR || process.cwd();
export const duongDanCauHinh = (dir = thuMucDuAn()) => join(dir, '.claude', 'sua-web.json');

export function docCauHinh(dir = thuMucDuAn()) {
  const file = duongDanCauHinh(dir);
  if (!existsSync(file)) return null;
  const rieng = JSON.parse(readFileSync(file, 'utf8'));
  return { ...MAC_DINH, ...rieng, preview: { ...MAC_DINH.preview, ...(rieng.preview ?? {}) } };
}
