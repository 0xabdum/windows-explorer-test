import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.folderItem.deleteMany();

  const root = await prisma.folderItem.create({
    data: {
      name: 'Projects',
      type: 'folder',
    },
  });

  const reactDashboard = await prisma.folderItem.create({
    data: {
      name: 'React Dashboard',
      type: 'folder',
      parentId: root.id,
    },
  });

  const proj1Src = await prisma.folderItem.create({
    data: {
      name: 'src',
      type: 'folder',
      parentId: reactDashboard.id,
    },
  });

  const proj1Components = await prisma.folderItem.create({
    data: {
      name: 'components',
      type: 'folder',
      parentId: proj1Src.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'Button.tsx',
        type: 'file',
        size: '2.4 KB',
        parentId: proj1Components.id,
      },
      {
        name: 'Header.tsx',
        type: 'file',
        size: '3.1 KB',
        parentId: proj1Components.id,
      },
      {
        name: 'Sidebar.tsx',
        type: 'file',
        size: '4.8 KB',
        parentId: proj1Components.id,
      },
    ],
  });

  const proj1Pages = await prisma.folderItem.create({
    data: {
      name: 'pages',
      type: 'folder',
      parentId: proj1Src.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'Home.tsx',
        type: 'file',
        size: '5.2 KB',
        parentId: proj1Pages.id,
      },
      {
        name: 'Dashboard.tsx',
        type: 'file',
        size: '7.9 KB',
        parentId: proj1Pages.id,
      },
    ],
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'App.tsx',
        type: 'file',
        size: '1.8 KB',
        parentId: proj1Src.id,
      },
      {
        name: 'index.ts',
        type: 'file',
        size: '0.5 KB',
        parentId: proj1Src.id,
      },
    ],
  });

  const proj1Public = await prisma.folderItem.create({
    data: {
      name: 'public',
      type: 'folder',
      parentId: reactDashboard.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'favicon.ico',
        type: 'file',
        size: '4.2 KB',
        parentId: proj1Public.id,
      },
      {
        name: 'index.html',
        type: 'file',
        size: '1.9 KB',
        parentId: proj1Public.id,
      },
    ],
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'package.json',
        type: 'file',
        size: '2.1 KB',
        parentId: reactDashboard.id,
      },
      {
        name: 'README.md',
        type: 'file',
        size: '3.5 KB',
        parentId: reactDashboard.id,
      },
    ],
  });

  const vueApp = await prisma.folderItem.create({
    data: {
      name: 'Vue App',
      type: 'folder',
      parentId: root.id,
    },
  });

  const proj2Src = await prisma.folderItem.create({
    data: {
      name: 'src',
      type: 'folder',
      parentId: vueApp.id,
    },
  });

  const proj2Components = await prisma.folderItem.create({
    data: {
      name: 'components',
      type: 'folder',
      parentId: proj2Src.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'Navigation.vue',
        type: 'file',
        size: '2.8 KB',
        parentId: proj2Components.id,
      },
      {
        name: 'Card.vue',
        type: 'file',
        size: '1.5 KB',
        parentId: proj2Components.id,
      },
    ],
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'App.vue',
        type: 'file',
        size: '2.3 KB',
        parentId: proj2Src.id,
      },
      {
        name: 'main.ts',
        type: 'file',
        size: '0.8 KB',
        parentId: proj2Src.id,
      },
    ],
  });

  await prisma.folderItem.create({
    data: {
      name: 'package.json',
      type: 'file',
      size: '1.8 KB',
      parentId: vueApp.id,
    },
  });

  const nodeServer = await prisma.folderItem.create({
    data: {
      name: 'Node Server',
      type: 'folder',
      parentId: root.id,
    },
  });

  const proj3Src = await prisma.folderItem.create({
    data: {
      name: 'src',
      type: 'folder',
      parentId: nodeServer.id,
    },
  });

  const proj3Routes = await prisma.folderItem.create({
    data: {
      name: 'routes',
      type: 'folder',
      parentId: proj3Src.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'users.js',
        type: 'file',
        size: '3.2 KB',
        parentId: proj3Routes.id,
      },
      {
        name: 'posts.js',
        type: 'file',
        size: '4.1 KB',
        parentId: proj3Routes.id,
      },
    ],
  });

  const proj3Controllers = await prisma.folderItem.create({
    data: {
      name: 'controllers',
      type: 'folder',
      parentId: proj3Src.id,
    },
  });

  await prisma.folderItem.create({
    data: {
      name: 'userController.js',
      type: 'file',
      size: '5.6 KB',
      parentId: proj3Controllers.id,
    },
  });

  await prisma.folderItem.create({
    data: {
      name: 'server.js',
      type: 'file',
      size: '2.9 KB',
      parentId: proj3Src.id,
    },
  });

  await prisma.folderItem.create({
    data: {
      name: 'package.json',
      type: 'file',
      size: '1.5 KB',
      parentId: nodeServer.id,
    },
  });

  await prisma.folderItem.createMany({
    data: [
      {
        name: 'TODO.txt',
        type: 'file',
        size: '1.2 KB',
        parentId: root.id,
      },
      {
        name: '.env.example',
        type: 'file',
        size: '0.6 KB',
        parentId: root.id,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    await prisma.$disconnect();
    process.exit(1);
  });
