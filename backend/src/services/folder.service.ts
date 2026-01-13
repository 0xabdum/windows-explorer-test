import { prisma } from '../config/prisma';

export type FolderNode = {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: string;
  children?: FolderNode[];
};

export async function buildTree(
  parentId: string | null
): Promise<FolderNode[]> {
  const items = await prisma.folderItem.findMany({
    where: { parentId },
    orderBy: [{ type: 'asc' }, { name: 'asc' }],
  });

  return Promise.all(
    items.map(async (item) => {
      if (item.type === 'file') {
        return {
          id: item.id,
          name: item.name,
          type: 'file',
          size: item.size ?? undefined,
        };
      }

      return {
        id: item.id,
        name: item.name,
        type: 'folder',
        children: await buildTree(item.id),
      };
    })
  );
}

export async function getFolderTree(): Promise<FolderNode> {
  const rootItems = await buildTree(null);

  return {
    id: 'root',
    name: 'Root',
    type: 'folder',
    children: rootItems,
  };
}
