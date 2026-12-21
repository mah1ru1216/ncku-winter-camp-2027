/**
 * 將相對於 public/ 的靜態圖片路徑安全解析為支援本地開發 (/) 與 GitHub Pages 子路徑 (./) 的網址
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.replace(/^\.?\//, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
