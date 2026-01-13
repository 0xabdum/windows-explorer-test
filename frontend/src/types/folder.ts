export interface FolderItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: string;
  children?: FolderItem[];
}
