import { Elysia } from 'elysia';
import { getFolderTree } from '../services/folder.service';

export const folderRoutes = new Elysia({ prefix: '/v1/folders' }).get(
  '/',
  async () => {
    return await getFolderTree();
  }
);
