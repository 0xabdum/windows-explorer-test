import type { FolderItem } from '@/types/folder';

const BASE_URL = 'http://localhost:8080';

export async function fetchFolderTree(): Promise<FolderItem> {
  const res = await fetch(`${BASE_URL}/api/v1/folders`);
  return res.json();
}
