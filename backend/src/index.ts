import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { folderRoutes } from './routes/folder.routes.js';

const app = new Elysia()
  .use(cors())
  .use(
    swagger({
      documentation: {
        info: {
          title: 'Windows Explorer API',
          version: '1.0.0',
        },
        servers: [
          {
            url: '/api',
            description: 'API Base Path',
          },
        ],
      },
    })
  )
  .use(folderRoutes)
  .listen(process.env.PORT || 3000);
